export interface Scores {
    length: number;        // 0-100 (40% weight) - PRIMARY
    quality: number;       // 0-100 (25% weight)
    formatting: number;    // 0-100 (15% weight)
    latex: number;         // 0-100 (10% weight)
    listPenalty: number;   // 0-100 (10% weight) - higher = fewer lists = better
    overall: number;       // Weighted average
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
    mimoWinner: string;
    secondJudgeMWinner: string;
    mimoReasoning?: string;
    secondJudgeMReasoning?: string;
}

export interface BenchmarkResult {
    benchmarkId: string;
    benchmarkName: string;
    createdAt: string;
    generationPrompt?: string;
    models: ModelResult[];
    comparativeAnalysis?: string;
    pairwiseComparisons?: PairwiseComparison[];
}

export type JudgeType = 'mimo' | 'secondJudgeM';

export interface JudgeConfig {
    type: JudgeType;
    name: string;
    apiKeyEnv: string;
}

export const JUDGE_CONFIGS: JudgeConfig[] = [
    { type: 'mimo', name: 'Xiaomi MiMo-V2-Flash', apiKeyEnv: 'OPENROUTER_API_KEY' },
    { type: 'secondJudgeM', name: 'Nvidia Nemotron 3 Nano 30B', apiKeyEnv: 'OPENROUTER_API_KEY' }
];

export const SCORE_WEIGHTS = {
    length: 0.60,
    quality: 0.15,
    formatting: 0.10,
    latex: 0.05,
    listPenalty: 0.10
} as const;
