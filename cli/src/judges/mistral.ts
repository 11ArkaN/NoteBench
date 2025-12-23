import { Mistral } from '@mistralai/mistralai';
import { buildIndividualPrompt, buildPairwisePrompt } from '../prompts.js';
import type { Scores, JudgeResult } from '../types.js';

const client = new Mistral({
    apiKey: process.env.MISTRAL_API_KEY || ''
});

// Try to extract and parse JSON from response, with fallback extraction
function extractScoresFromResponse(rawResponse: string): { scores: any; reasoning: string } | null {
    // First try: standard JSON extraction
    const jsonMatch = rawResponse.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
        try {
            // Clean control characters
            const cleaned = jsonMatch[0]
                .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '')
                .replace(/\n/g, '\\n')
                .replace(/\r/g, '\\r')
                .replace(/\t/g, '\\t');

            const parsed = JSON.parse(cleaned);
            if (parsed.scores) return parsed;
        } catch {
            // Continue to fallback
        }
    }

    // Fallback: extract individual scores using regex
    const extractNumber = (key: string): number => {
        const patterns = [
            new RegExp(`"${key}"\\s*:\\s*(\\d+)`, 'i'),
            new RegExp(`${key}["\']?\\s*:\\s*(\\d+)`, 'i'),
            new RegExp(`${key}\\s*=\\s*(\\d+)`, 'i'),
        ];
        for (const pattern of patterns) {
            const match = rawResponse.match(pattern);
            if (match) return parseInt(match[1], 10);
        }
        return 50; // Default
    };

    const scores = {
        length: extractNumber('length'),
        quality: extractNumber('quality'),
        formatting: extractNumber('formatting'),
        latex: extractNumber('latex'),
        listPenalty: extractNumber('listPenalty')
    };

    // Check if we got any real scores
    const hasScores = Object.values(scores).some(v => v !== 50);
    if (hasScores) {
        // Try to extract reasoning
        const reasoningMatch = rawResponse.match(/reasoning["\']?\s*:\s*["\']([^"']+)["\']|reasoning["\']?\s*:\s*`([^`]+)`/i);
        return {
            scores,
            reasoning: reasoningMatch ? (reasoningMatch[1] || reasoningMatch[2] || '') : 'Scores extracted from malformed response'
        };
    }

    return null;
}

export async function judgeMistral(noteContent: string, tokenCount: number): Promise<JudgeResult> {
    const prompt = buildIndividualPrompt(noteContent, tokenCount);

    const response = await client.chat.complete({
        model: 'mistral-large-2512',
        messages: [
            { role: 'user', content: prompt }
        ],
        temperature: 0.3
    });

    const messageContent = response.choices?.[0]?.message?.content;
    const rawResponse = typeof messageContent === 'string' ? messageContent : JSON.stringify(messageContent);

    const extracted = extractScoresFromResponse(rawResponse);

    if (extracted) {
        return {
            scores: normalizeScores(extracted.scores),
            reasoning: extracted.reasoning,
            rawResponse
        };
    }

    console.error('Failed to extract scores from Mistral response');
    return {
        scores: getDefaultScores(),
        reasoning: `Parse error: ${rawResponse.substring(0, 500)}`,
        rawResponse
    };
}

export interface PairwiseResult {
    winner: 'A' | 'B';
    confidence: number;
    reasoning: string;
}

export async function pairwiseMistral(
    modelA: string,
    contentA: string,
    modelB: string,
    contentB: string
): Promise<PairwiseResult> {
    const prompt = buildPairwisePrompt(modelA, contentA, modelB, contentB);

    const response = await client.chat.complete({
        model: 'mistral-large-2512',
        messages: [
            { role: 'user', content: prompt }
        ],
        temperature: 0.3
    });

    const messageContent = response.choices?.[0]?.message?.content;
    const rawResponse = typeof messageContent === 'string' ? messageContent : JSON.stringify(messageContent);

    // Try to extract winner
    const winnerMatch = rawResponse.match(/winner["\']?\s*:\s*["\']?([AB])["\']?/i);
    const confidenceMatch = rawResponse.match(/confidence["\']?\s*:\s*(\d+)/i);
    const reasoningMatch = rawResponse.match(/reasoning["\']?\s*:\s*["\']([^"']{10,})["\']|reasoning["\']?\s*:\s*`([^`]+)`/i);

    if (winnerMatch) {
        return {
            winner: winnerMatch[1].toUpperCase() === 'A' ? 'A' : 'B',
            confidence: confidenceMatch ? parseInt(confidenceMatch[1], 10) : 5,
            reasoning: reasoningMatch ? (reasoningMatch[1] || reasoningMatch[2] || '') : ''
        };
    }

    // Last resort: check for mentions of "A" or "B" as winner
    const mentionsA = (rawResponse.match(/notatka\s*A|model\s*A|winner.*A/gi) || []).length;
    const mentionsB = (rawResponse.match(/notatka\s*B|model\s*B|winner.*B/gi) || []).length;

    return {
        winner: mentionsA >= mentionsB ? 'A' : 'B',
        confidence: 1,
        reasoning: `Extracted from response analysis`
    };
}

function normalizeScores(scores: any): Scores {
    return {
        length: clamp(scores?.length ?? 50),
        quality: clamp(scores?.quality ?? 50),
        formatting: clamp(scores?.formatting ?? 50),
        latex: clamp(scores?.latex ?? 50),
        listPenalty: clamp(scores?.listPenalty ?? 50),
        overall: 0
    };
}

function getDefaultScores(): Scores {
    return {
        length: 50,
        quality: 50,
        formatting: 50,
        latex: 50,
        listPenalty: 50,
        overall: 50
    };
}

function clamp(value: number): number {
    return Math.max(0, Math.min(100, value));
}
