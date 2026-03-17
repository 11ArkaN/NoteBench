import * as fs from 'fs/promises';
import * as path from 'path';
import type { BenchmarkResult, ModelResult, PairwiseComparison, Scores } from './types.js';
import { getGenerationPrompt } from './prompts.js';

const BENCHMARKS_DIR = path.join(process.cwd(), 'benchmarks');

export async function ensureBenchmarksDir(): Promise<void> {
    await fs.mkdir(BENCHMARKS_DIR, { recursive: true });
}

export async function createBenchmark(name: string): Promise<string> {
    const benchmarkId = `${name}-${Date.now()}`;
    const benchmarkDir = path.join(BENCHMARKS_DIR, benchmarkId);
    const generationPrompt = getGenerationPrompt();

    await fs.mkdir(benchmarkDir, { recursive: true });
    await fs.mkdir(path.join(benchmarkDir, 'models'), { recursive: true });

    await fs.writeFile(
        path.join(benchmarkDir, 'generation_prompt.md'),
        `# Prompt used to generate notes\n\n${generationPrompt}`
    );

    const benchmark: BenchmarkResult = {
        benchmarkId,
        benchmarkName: name,
        createdAt: new Date().toISOString(),
        generationPrompt,
        models: []
    };

    await saveBenchmark(benchmark);

    return benchmarkId;
}

export async function listBenchmarks(): Promise<string[]> {
    await ensureBenchmarksDir();
    const entries = await fs.readdir(BENCHMARKS_DIR, { withFileTypes: true });
    return entries.filter(e => e.isDirectory()).map(e => e.name);
}

export async function loadBenchmark(benchmarkId: string): Promise<BenchmarkResult> {
    const filePath = path.join(BENCHMARKS_DIR, benchmarkId, 'results.json');
    const content = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(content);
}

export async function saveBenchmark(benchmark: BenchmarkResult): Promise<void> {
    const benchmarkDir = path.join(BENCHMARKS_DIR, benchmark.benchmarkId);
    await fs.mkdir(benchmarkDir, { recursive: true });

    const filePath = path.join(benchmarkDir, 'results.json');
    await fs.writeFile(filePath, JSON.stringify(benchmark, null, 2));
}

export async function addModelRun(
    benchmarkId: string,
    modelName: string,
    runNumber: number,
    output: string,
    tokenCount: number,
    wordCount: number,
    characterCount: number
): Promise<void> {
    const benchmark = await loadBenchmark(benchmarkId);

    let model = benchmark.models.find(m => m.modelName === modelName);
    if (!model) {
        model = { modelName, runs: [] };
        benchmark.models.push(model);
    }

    const run: RunResult = {
        runNumber,
        tokenCount,
        wordCount,
        characterCount,
        output
    };

    const existingIndex = model.runs.findIndex(r => r.runNumber === runNumber);
    if (existingIndex >= 0) {
        model.runs[existingIndex] = run;
    } else {
        model.runs.push(run);
    }

    model.runs.sort((a, b) => a.runNumber - b.runNumber);

    const modelDir = path.join(BENCHMARKS_DIR, benchmarkId, 'models', sanitizeName(modelName));
    const runDir = path.join(modelDir, `run_${runNumber}`);
    await fs.mkdir(runDir, { recursive: true });

    await fs.writeFile(
        path.join(runDir, 'output.md'),
        `# ${modelName} - Run ${runNumber}\n\nToken count: ${tokenCount}\nWord count: ${wordCount}\nCharacter count: ${characterCount}\n\n---\n\n${output}`
    );

    await saveBenchmark(benchmark);
}

export async function saveJudgeResult(
    benchmarkId: string,
    modelName: string,
    runNumber: number,
    judgeType: 'mimo' | 'secondJudgeM',
    result: { scores: any; reasoning: string; rawResponse: string }
): Promise<void> {
    const benchmark = await loadBenchmark(benchmarkId);
    const model = benchmark.models.find(m => m.modelName === modelName);

    if (!model) throw new Error(`Model ${modelName} not found`);

    const run = model.runs.find(r => r.runNumber === runNumber);
    if (!run) throw new Error(`Run ${runNumber} not found for ${modelName}`);

    if (!run.judges) run.judges = {};
    run.judges[judgeType] = result;

    const runDir = path.join(
        BENCHMARKS_DIR,
        benchmarkId,
        'models',
        sanitizeName(modelName),
        `run_${runNumber}`
    );

    const judgeName = judgeType === 'mimo' ? 'Xiaomi MiMo-V2-Flash' : 'Nvidia Nemotron 3 Nano 30B';
    const content = `# Evaluation: ${judgeName}\n\n## Scores\n\n\`\`\`json\n${JSON.stringify(result.scores, null, 2)}\n\`\`\`\n\n## Reasoning\n\n${result.reasoning}`;

    await fs.writeFile(path.join(runDir, `judge_${judgeType}.md`), content);

    await saveBenchmark(benchmark);
}

export async function exportForWebsite(benchmarkId: string): Promise<string> {
    const benchmark = await loadBenchmark(benchmarkId);
    const exportDir = path.join(process.cwd(), 'exports');
    await fs.mkdir(exportDir, { recursive: true });

    const exportPath = path.join(exportDir, `${benchmarkId}.json`);
    await fs.writeFile(exportPath, JSON.stringify(buildWebsiteExport(benchmark), null, 2));

    return exportPath;
}

function sanitizeName(name: string): string {
    return name.replace(/[^a-zA-Z0-9-_]/g, '_').toLowerCase();
}

export async function getModelOutputs(benchmarkId: string): Promise<Map<string, string>> {
    const benchmark = await loadBenchmark(benchmarkId);
    const outputs = new Map<string, string>();

    for (const model of benchmark.models) {
        if (model.runs.length > 0) {
            const bestRun = model.runs.reduce((best, run) =>
                run.tokenCount > best.tokenCount ? run : best
            );
            outputs.set(model.modelName, bestRun.output);
        }
    }

    return outputs;
}

export async function savePairwiseResult(
    benchmarkId: string,
    comparison: PairwiseComparison
): Promise<void> {
    const benchmark = await loadBenchmark(benchmarkId);

    if (!benchmark.pairwiseComparisons) {
        benchmark.pairwiseComparisons = [];
    }

    const existingIndex = benchmark.pairwiseComparisons.findIndex(
        c => (c.modelA === comparison.modelA && c.modelB === comparison.modelB) ||
            (c.modelA === comparison.modelB && c.modelB === comparison.modelA)
    );

    if (existingIndex >= 0) {
        benchmark.pairwiseComparisons[existingIndex] = comparison;
    } else {
        benchmark.pairwiseComparisons.push(comparison);
    }

    const pairwiseDir = path.join(BENCHMARKS_DIR, benchmarkId, 'pairwise');
    await fs.mkdir(pairwiseDir, { recursive: true });

    const filename = `${sanitizeName(comparison.modelA)}_vs_${sanitizeName(comparison.modelB)}.md`;
    await fs.writeFile(
        path.join(pairwiseDir, filename),
        `# Pairwise Comparison: ${comparison.modelA} vs ${comparison.modelB}

## Results

| Judge | Winner |
|-------|--------|
| MiMo | ${comparison.mimoWinner} |
| Nemotron | ${comparison.secondJudgeMWinner} |

## MiMo Reasoning

${comparison.mimoReasoning || 'N/A'}

## Nemotron Reasoning

${comparison.secondJudgeMReasoning || 'N/A'}
`
    );

    await saveBenchmark(benchmark);
}

interface PublicRunResult {
    runNumber: number;
    tokenCount: number;
    wordCount: number;
    characterCount: number;
    averageScores?: Scores;
}

interface PublicModelResult {
    modelName: string;
    runs: PublicRunResult[];
    averageTokenCount?: number;
    averageWordCount?: number;
    averageCharacterCount?: number;
    finalScores?: Scores;
    comparativeRanking?: number;
}

interface PublicPairwiseComparison {
    modelA: string;
    modelB: string;
    mimoWinner?: string;
    secondJudgeMWinner?: string;
}

interface PublicBenchmarkExport {
    benchmarkId: string;
    benchmarkName: string;
    createdAt: string;
    models: PublicModelResult[];
    comparativeAnalysis?: string;
    pairwiseComparisons?: PublicPairwiseComparison[];
}

function buildWebsiteExport(benchmark: BenchmarkResult): PublicBenchmarkExport {
    return {
        benchmarkId: benchmark.benchmarkId,
        benchmarkName: benchmark.benchmarkName,
        createdAt: benchmark.createdAt,
        models: benchmark.models.map(model => ({
            modelName: model.modelName,
            runs: model.runs.map(run => ({
                runNumber: run.runNumber,
                tokenCount: run.tokenCount,
                wordCount: run.wordCount,
                characterCount: run.characterCount,
                averageScores: run.averageScores
            })),
            averageTokenCount: model.averageTokenCount,
            averageWordCount: model.averageWordCount,
            averageCharacterCount: model.averageCharacterCount,
            finalScores: model.finalScores,
            comparativeRanking: model.comparativeRanking
        })),
        comparativeAnalysis: benchmark.comparativeAnalysis,
        pairwiseComparisons: benchmark.pairwiseComparisons?.map(comparison => ({
            modelA: comparison.modelA,
            modelB: comparison.modelB,
            mimoWinner: comparison.mimoWinner,
            secondJudgeMWinner: comparison.secondJudgeMWinner
        }))
    };
}
