export interface Scores {
    length: number;
    quality: number;
    formatting: number;
    latex: number;
    listPenalty: number;
    overall: number;
}

export interface JudgeResult {
    scores: Scores;
    reasoning: string;
    rawResponse: string;
}

export interface RunResult {
    runNumber: number;
    tokenCount: number;
    wordCount: number;
    characterCount: number;
    output: string;
    judges?: {
        mimo?: JudgeResult;
        secondJudgeM?: JudgeResult;
        gemini?: JudgeResult;
        mistral?: JudgeResult;
        [key: string]: JudgeResult | undefined;
    };
    averageScores?: Scores;
}

export interface ModelResult {
    modelName: string;
    runs: RunResult[];
    averageTokenCount?: number;
    averageWordCount?: number;
    averageCharacterCount?: number;
    finalScores?: Scores;
    comparativeRanking?: number;
}

export interface PairwiseComparison {
    modelA: string;
    modelB: string;
    mimoWinner?: string;
    secondJudgeMWinner?: string;
    geminiWinner?: string;
    mistralWinner?: string;
    mimoReasoning?: string;
    secondJudgeMReasoning?: string;
    geminiReasoning?: string;
    mistralReasoning?: string;
}

export interface BenchmarkResult {
    benchmarkId: string;
    benchmarkName: string;
    createdAt: string;
    generationPrompt?: string;
    models: ModelResult[];
    pairwiseComparisons?: PairwiseComparison[];
    comparativeAnalysis?: string;
}

export const SCORE_WEIGHTS = {
    length: 0.60,
    quality: 0.15,
    formatting: 0.10,
    latex: 0.05,
    listPenalty: 0.10
} as const;

export const JUDGE_NAMES: Record<string, string> = {
    mimo: 'Judge A (Reasoning)',
    secondJudgeM: 'Judge B (Fast)',
    gemini: 'Gemini Judge',
    mistral: 'Mistral Judge',
    nemotron: 'Nemotron Judge'
};
