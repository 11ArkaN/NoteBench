import OpenAI from 'openai';
import { buildIndividualPrompt, buildPairwisePrompt } from '../prompts.js';
import type { Scores, JudgeResult } from '../types.js';

const client = new OpenAI({
    baseURL: 'https://openrouter.ai/api/v1',
    apiKey: process.env.OPENROUTER_API_KEY || ''
});

export async function judgeMiMo(noteContent: string): Promise<JudgeResult> {
    const prompt = buildIndividualPrompt(noteContent);

    const response = await client.chat.completions.create({
        model: 'xiaomi/mimo-v2-flash:free',
        messages: [
            { role: 'user', content: prompt }
        ],
        temperature: 0.3
    });

    const rawResponse = response.choices[0]?.message?.content || '';

    try {
        const jsonMatch = rawResponse.match(/\{[\s\S]*\}/);
        if (!jsonMatch) throw new Error('No JSON found in response');

        const parsed = JSON.parse(jsonMatch[0]);

        return {
            scores: normalizeScores(parsed.scores),
            reasoning: parsed.reasoning || '',
            rawResponse
        };
    } catch (error) {
        console.error('Failed to parse MiMo response:', error);
        return {
            scores: getDefaultScores(),
            reasoning: `Parse error: ${rawResponse.substring(0, 500)}`,
            rawResponse
        };
    }
}

export interface PairwiseResult {
    winner: 'A' | 'B';
    confidence: number;
    reasoning: string;
}

export async function pairwiseMiMo(
    modelA: string,
    contentA: string,
    modelB: string,
    contentB: string
): Promise<PairwiseResult> {
    const prompt = buildPairwisePrompt(modelA, contentA, modelB, contentB);

    const response = await client.chat.completions.create({
        model: 'xiaomi/mimo-v2-flash:free',
        messages: [
            { role: 'user', content: prompt }
        ],
        temperature: 0.3
    });

    const rawResponse = response.choices[0]?.message?.content || '';

    try {
        const jsonMatch = rawResponse.match(/\{[\s\S]*\}/);
        if (!jsonMatch) throw new Error('No JSON found');

        const parsed = JSON.parse(jsonMatch[0]);
        return {
            winner: parsed.winner === 'A' ? 'A' : 'B',
            confidence: parsed.confidence || 5,
            reasoning: parsed.reasoning || ''
        };
    } catch {
        // Default to A if parse fails
        return {
            winner: 'A',
            confidence: 1,
            reasoning: `Parse error: ${rawResponse.substring(0, 200)}`
        };
    }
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
