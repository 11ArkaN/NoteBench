import { GoogleGenerativeAI } from '@google/generative-ai';
import { buildIndividualPrompt, buildPairwisePrompt } from '../prompts.js';
import type { Scores, JudgeResult } from '../types.js';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function judgeGemini(noteContent: string, tokenCount: number): Promise<JudgeResult> {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
    const prompt = buildIndividualPrompt(noteContent, tokenCount);

    const result = await model.generateContent(prompt);
    const rawResponse = result.response.text();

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
        console.error('Failed to parse Gemini response:', error);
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

export async function pairwiseGemini(
    modelA: string,
    contentA: string,
    modelB: string,
    contentB: string
): Promise<PairwiseResult> {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
    const prompt = buildPairwisePrompt(modelA, contentA, modelB, contentB);

    const result = await model.generateContent(prompt);
    const rawResponse = result.response.text();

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
