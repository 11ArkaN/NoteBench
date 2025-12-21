import OpenAI from 'openai';
import { buildIndividualPrompt, buildPairwisePrompt } from '../prompts.js';
import type { Scores, JudgeResult } from '../types.js';

// Get all available API keys
function getApiKeys(): string[] {
    const keys: string[] = [];
    if (process.env.OPENROUTER_API_KEY) keys.push(process.env.OPENROUTER_API_KEY);
    if (process.env.OPENROUTER_API_KEY_2) keys.push(process.env.OPENROUTER_API_KEY_2);
    if (process.env.OPENROUTER_API_KEY_3) keys.push(process.env.OPENROUTER_API_KEY_3);
    return keys;
}

let currentKeyIndex = 0;
const apiKeys = getApiKeys();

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

async function callWithKeyRotation<T>(fn: (client: OpenAI) => Promise<T>): Promise<T> {
    let lastError: any;
    const triedKeys = new Set<number>();

    while (triedKeys.size < apiKeys.length) {
        try {
            return await fn(getClient());
        } catch (error: any) {
            lastError = error;
            const isRateLimit = error.status === 429 ||
                error.message?.includes('429') ||
                error.message?.includes('rate') ||
                error.message?.includes('quota');

            if (isRateLimit) {
                triedKeys.add(currentKeyIndex);
                if (rotateKey() && !triedKeys.has(currentKeyIndex)) {
                    continue; // Try with new key
                }
            }
            throw error; // Non-rate-limit error or all keys exhausted
        }
    }
    throw lastError;
}

export async function judgeMiMo(noteContent: string): Promise<JudgeResult> {
    const prompt = buildIndividualPrompt(noteContent);

    const response = await callWithKeyRotation(client =>
        client.chat.completions.create({
            model: 'xiaomi/mimo-v2-flash:free',
            messages: [
                { role: 'user', content: prompt }
            ],
            temperature: 0.3
        })
    );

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

    const response = await callWithKeyRotation(client =>
        client.chat.completions.create({
            model: 'xiaomi/mimo-v2-flash:free',
            messages: [
                { role: 'user', content: prompt }
            ],
            temperature: 0.3
        })
    );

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
