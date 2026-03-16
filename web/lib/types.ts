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
        gemini?: JudgeResult;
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

export interface BenchmarkResult {
    benchmarkId: string;
    benchmarkName: string;
    createdAt: string;
    generationPrompt?: string;
    models: ModelResult[];
    comparativeAnalysis?: string;
}

export const SCORE_WEIGHTS = {
    length: 0.60,
    quality: 0.15,
    formatting: 0.10,
    latex: 0.05,
    listPenalty: 0.10
} as const;
