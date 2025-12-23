import OpenAI from 'openai';
import { buildIndividualPrompt, buildPairwisePrompt } from '../prompts.js';
import type { Scores, JudgeResult } from '../types.js';

const MODEL_ID = 'allenai/olmo-3.1-32b-think:free';

// Get all available API keys (reuse from openrouter)
function getApiKeys(): string[] {
    const keys: string[] = [];
    if (process.env.OPENROUTER_API_KEY) keys.push(process.env.OPENROUTER_API_KEY);
    if (process.env.OPENROUTER_API_KEY_2) keys.push(process.env.OPENROUTER_API_KEY_2);
    if (process.env.OPENROUTER_API_KEY_3) keys.push(process.env.OPENROUTER_API_KEY_3);
    return keys;
}

const apiKeys = getApiKeys();
// Start from a different key than MiMo to avoid parallel API conflicts
let currentKeyIndex = apiKeys.length > 1 ? 1 : 0;

function getClient(): OpenAI {
    const key = apiKeys[currentKeyIndex] || '';
    return new OpenAI({
        baseURL: 'https://openrouter.ai/api/v1',
        apiKey: key
    });
}

function rotateKey(): boolean {
    if (apiKeys.length <= 1) return false;
    currentKeyIndex = (currentKeyIndex + 1) % apiKeys.length;
    console.log(`🔄 Rotating to backup API key ${currentKeyIndex + 1}/${apiKeys.length}`);
    return true;
}

// Retry configuration
const MAX_RETRIES = 5;
const INITIAL_DELAY_MS = 10000; // 10 seconds
const MAX_DELAY_MS = 60000; // 1 minute max

async function sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function isRateLimitError(error: any): boolean {
    return error.status === 429 ||
        error.message?.includes('429') ||
        error.message?.includes('rate') ||
        error.message?.includes('quota') ||
        error.message?.includes('Resource exhausted') ||
        error.message?.includes('Too Many Requests');
}

async function callWithRetry<T>(fn: (client: OpenAI) => Promise<T>): Promise<T> {
    let lastError: any;
    let attempt = 0;
    const triedKeys = new Set<number>();

    while (attempt < MAX_RETRIES) {
        // Try all keys before waiting
        triedKeys.clear();

        while (triedKeys.size < apiKeys.length) {
            try {
                return await fn(getClient());
            } catch (error: any) {
                lastError = error;

                if (isRateLimitError(error)) {
                    triedKeys.add(currentKeyIndex);
                    if (rotateKey() && !triedKeys.has(currentKeyIndex)) {
                        continue; // Try with new key immediately
                    }
                    // All keys exhausted for this attempt, break to retry with delay
                    break;
                }

                // Non-rate-limit error, throw immediately
                throw error;
            }
        }

        // All keys hit rate limit, wait with exponential backoff
        attempt++;
        if (attempt < MAX_RETRIES) {
            const delay = Math.min(INITIAL_DELAY_MS * Math.pow(2, attempt - 1), MAX_DELAY_MS);
            console.log(`⏳ Rate limit on all keys. Waiting ${delay / 1000}s before retry ${attempt + 1}/${MAX_RETRIES}...`);
            await sleep(delay);
            // Reset to first key after waiting
            currentKeyIndex = 0;
        }
    }

    throw lastError;
}

// Try to extract and parse JSON from response, with fallback extraction
function extractScoresFromResponse(rawResponse: string): { scores: any; reasoning: string } | null {
    // Strip markdown code fences if present
    let cleanedResponse = rawResponse
        .replace(/```json\s*/gi, '')
        .replace(/```\s*/g, '')
        .trim();

    // First try: standard JSON extraction
    const jsonMatch = cleanedResponse.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
        try {
            const parsed = JSON.parse(jsonMatch[0]);
            if (parsed.scores) {
                // Handle reasoning being an object (convert to string)
                let reasoning = parsed.reasoning;
                if (typeof reasoning === 'object' && reasoning !== null) {
                    reasoning = Object.entries(reasoning)
                        .map(([key, val]) => `${key}: ${val}`)
                        .join('\n\n');
                }
                return { scores: parsed.scores, reasoning: reasoning || '' };
            }
        } catch {
            // Continue to fallback
        }
    }

    // Fallback: extract individual scores using regex
    const extractNumber = (key: string): number => {
        const patterns = [
            new RegExp(`"${key}"\\s*:\\s*(\\d+)`, 'i'),
            new RegExp(`${key}['"]?\\s*:\\s*(\\d+)`, 'i'),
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

    // Check if we got any real scores (not all defaults)
    const hasScores = Object.values(scores).some(v => v !== 50);
    if (hasScores) {
        // Try to extract reasoning
        const reasoningMatch = rawResponse.match(/reasoning['"]?\s*:\s*['"]([^"']+)['"]|reasoning['"]?\s*:\s*`([^`]+)`/i);
        return {
            scores,
            reasoning: reasoningMatch ? (reasoningMatch[1] || reasoningMatch[2] || '') : 'Scores extracted from malformed response'
        };
    }

    return null;
}

// Extract pairwise result with fallback
function extractPairwiseFromResponse(rawResponse: string): { winner: 'A' | 'B'; confidence: number; reasoning: string } | null {
    // Strip markdown code fences if present
    let cleanedResponse = rawResponse
        .replace(/```json\s*/gi, '')
        .replace(/```\s*/g, '')
        .trim();

    // First try: standard JSON extraction
    const jsonMatch = cleanedResponse.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
        try {
            const parsed = JSON.parse(jsonMatch[0]);
            if (parsed.winner) {
                // Handle reasoning being an object
                let reasoning = parsed.reasoning;
                if (typeof reasoning === 'object' && reasoning !== null) {
                    reasoning = Object.entries(reasoning)
                        .map(([key, val]) => `${key}: ${val}`)
                        .join('\n\n');
                }
                return {
                    winner: parsed.winner === 'A' ? 'A' : 'B',
                    confidence: parsed.confidence || 5,
                    reasoning: reasoning || ''
                };
            }
        } catch {
            // Continue to fallback
        }
    }

    // Fallback: extract using regex
    const winnerMatch = rawResponse.match(/winner['"]?\s*:\s*['"]?([AB])['"]?/i);
    const confidenceMatch = rawResponse.match(/confidence['"]?\s*:\s*(\d+)/i);
    const reasoningMatch = rawResponse.match(/reasoning['"]?\s*:\s*['"]([^"']{10,})['"]|reasoning['"]?\s*:\s*`([^`]+)`/i);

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

    if (mentionsA > 0 || mentionsB > 0) {
        return {
            winner: mentionsA >= mentionsB ? 'A' : 'B',
            confidence: 1,
            reasoning: 'Extracted from response analysis'
        };
    }

    return null;
}

export async function judgeSecond(noteContent: string, tokenCount: number): Promise<JudgeResult> {
    const prompt = buildIndividualPrompt(noteContent, tokenCount);

    const response = await callWithRetry(client =>
        client.chat.completions.create({
            model: MODEL_ID,
            messages: [
                { role: 'user', content: prompt }
            ],
            temperature: 0.3
        })
    );

    const rawResponse = response.choices[0]?.message?.content || '';

    const extracted = extractScoresFromResponse(rawResponse);

    if (extracted) {
        return {
            scores: normalizeScores(extracted.scores),
            reasoning: extracted.reasoning,
            rawResponse
        };
    }

    console.error('Failed to extract scores from second judge response');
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

export async function pairwiseSecond(
    modelA: string,
    contentA: string,
    modelB: string,
    contentB: string
): Promise<PairwiseResult> {
    const prompt = buildPairwisePrompt(modelA, contentA, modelB, contentB);

    const response = await callWithRetry(client =>
        client.chat.completions.create({
            model: MODEL_ID,
            messages: [
                { role: 'user', content: prompt }
            ],
            temperature: 0.3
        })
    );

    const rawResponse = response.choices[0]?.message?.content || '';

    const extracted = extractPairwiseFromResponse(rawResponse);

    if (extracted) {
        return extracted;
    }

    return {
        winner: 'A',
        confidence: 1,
        reasoning: `Parse error: ${rawResponse.substring(0, 200)}`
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
