import cliProgress from 'cli-progress';
import chalk from 'chalk';
import ora from 'ora';
import { judgeMiMo, pairwiseMiMo } from './openrouter.js';
import { judgeSecond, pairwiseSecond } from './second-judge.js';
import { loadBenchmark, saveBenchmark, saveJudgeResult, getModelOutputs, savePairwiseResult } from '../storage.js';
import { SCORE_WEIGHTS, type Scores, type BenchmarkResult, type ModelResult, type PairwiseComparison } from '../types.js';

const RETRY_DELAY_MS = 60000; // 1 minute wait on rate limit
const MAX_RETRIES = 3;

async function sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function withRetry<T>(
    fn: () => Promise<T>,
    name: string,
    progressBar?: cliProgress.SingleBar
): Promise<T | null> {
    for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
        try {
            return await fn();
        } catch (error: any) {
            const isRateLimit = error.message?.includes('429') ||
                error.message?.includes('rate') ||
                error.message?.includes('quota') ||
                error.status === 429;

            if (isRateLimit && attempt < MAX_RETRIES) {
                progressBar?.stop();
                console.log(chalk.yellow(`\n⏳ Rate limit hit for ${name}. Waiting ${RETRY_DELAY_MS / 1000}s before retry ${attempt + 1}/${MAX_RETRIES}...`));
                await sleep(RETRY_DELAY_MS);
                progressBar?.start(progressBar.getTotal(), progressBar.getProgress());
            } else {
                throw error;
            }
        }
    }
    return null;
}

export async function runJudges(benchmarkId: string, skipCache: boolean = false, targetModel?: string): Promise<void> {
    const benchmark = await loadBenchmark(benchmarkId);

    console.log(chalk.cyan('\n📊 Running judges on benchmark:'), chalk.bold(benchmark.benchmarkName));

    if (targetModel) {
        console.log(chalk.yellow(`\n🔄 Re-running judgments for model: ${targetModel}`));

        const model = benchmark.models.find(m => m.modelName === targetModel);
        if (model) {
            // Clear individual judgments for this model
            for (const run of model.runs) {
                run.judges = {};
                run.averageScores = undefined;
            }
            model.finalScores = undefined;
            model.comparativeRanking = undefined;

            // Clear pairwise comparisons involving this model
            if (benchmark.pairwiseComparisons) {
                const initialCount = benchmark.pairwiseComparisons.length;
                benchmark.pairwiseComparisons = benchmark.pairwiseComparisons.filter(
                    c => c.modelA !== targetModel && c.modelB !== targetModel
                );
                const removedCount = initialCount - benchmark.pairwiseComparisons.length;
                console.log(chalk.gray(`   Cleared ${removedCount} pairwise comparisons involving ${targetModel}`));
            }
        }

        benchmark.comparativeAnalysis = undefined; // Force re-analysis
        await saveBenchmark(benchmark);

    } else if (skipCache) {
        console.log(chalk.yellow('🔄 Cache disabled - re-running all judgments'));
        // Clear existing judgments
        for (const model of benchmark.models) {
            for (const run of model.runs) {
                run.judges = {};
                run.averageScores = undefined;
            }
            model.finalScores = undefined;
            model.comparativeRanking = undefined;
        }
        benchmark.pairwiseComparisons = [];
        benchmark.comparativeAnalysis = undefined;
        // Save cleared state to disk
        await saveBenchmark(benchmark);
    }

    // Determine which models to process
    const modelsToProcess = targetModel
        ? benchmark.models.filter(m => m.modelName === targetModel)
        : benchmark.models;

    // Count runs that need judging (not already cached)
    let runsToJudge = 0;
    let cachedRuns = 0;

    for (const model of modelsToProcess) {
        for (const run of model.runs) {
            const needsMimo = !run.judges?.mimo;
            const needsGemini = !run.judges?.secondJudgeM;
            if (needsMimo) runsToJudge++;
            if (needsGemini) runsToJudge++;
            if (!needsMimo) cachedRuns++;
            if (!needsGemini) cachedRuns++;
        }
    }

    if (runsToJudge === 0 && cachedRuns > 0) {
        console.log(chalk.green(`✓ All ${cachedRuns} individual judgments already cached!`));
    } else if (runsToJudge > 0) {
        // Phase 1: Individual scoring
        console.log(chalk.cyan('\n📝 Phase 1: Individual Scoring'));
        if (cachedRuns > 0) {
            console.log(chalk.gray(`  (${cachedRuns} already cached, ${runsToJudge} remaining)`));
        }

        const progressBar = new cliProgress.SingleBar({
            format: '{bar} {percentage}% | {value}/{total} | {status}',
            barCompleteChar: '█',
            barIncompleteChar: '░',
            hideCursor: true
        }, cliProgress.Presets.shades_classic);

        progressBar.start(runsToJudge, 0, { status: 'Starting...' });
        let completed = 0;

        for (const model of modelsToProcess) {
            for (const run of model.runs) {
                const needsMimo = !run.judges?.mimo;
                const needsSecond = !run.judges?.secondJudgeM;

                // Run both judges in parallel if both needed
                const judgePromises: Promise<void>[] = [];

                // Update status once before parallel execution
                if (needsMimo && needsSecond) {
                    progressBar.update(completed, { status: `Both: ${model.modelName} run ${run.runNumber}` });
                } else if (needsMimo) {
                    progressBar.update(completed, { status: `MiMo: ${model.modelName} run ${run.runNumber}` });
                } else if (needsSecond) {
                    progressBar.update(completed, { status: `Judge2: ${model.modelName} run ${run.runNumber}` });
                }

                if (needsMimo) {
                    judgePromises.push((async () => {
                        try {
                            const mimoResult = await withRetry(
                                () => judgeMiMo(run.output, run.tokenCount),
                                'MiMo',
                                progressBar
                            );
                            if (mimoResult) {
                                await saveJudgeResult(benchmarkId, model.modelName, run.runNumber, 'mimo', mimoResult);
                                run.judges = run.judges || {};
                                run.judges.mimo = mimoResult;
                            }
                        } catch (error: any) {
                            console.log(chalk.red(`\n❌ MiMo error: ${error.message}`));
                        }
                        completed++;
                        progressBar.update(completed);
                    })());
                }

                if (needsSecond) {
                    judgePromises.push((async () => {
                        try {
                            const secondResult = await withRetry(
                                () => judgeSecond(run.output, run.tokenCount),
                                'Judge2',
                                progressBar
                            );
                            if (secondResult) {
                                await saveJudgeResult(benchmarkId, model.modelName, run.runNumber, 'secondJudgeM', secondResult);
                                run.judges = run.judges || {};
                                run.judges.secondJudgeM = secondResult;
                            }
                        } catch (error: any) {
                            console.log(chalk.red(`\n❌ Judge2 error: ${error.message}`));
                        }
                        completed++;
                        progressBar.update(completed);
                    })());
                }

                // Wait for both judges to complete for this run
                await Promise.all(judgePromises);

                // Calculate average scores for this run
                if (run.judges?.mimo && run.judges?.secondJudgeM) {
                    run.averageScores = averageScores(run.judges.mimo.scores, run.judges.secondJudgeM.scores);
                } else if (run.judges?.mimo) {
                    // Only MiMo succeeded - use its scores directly
                    run.averageScores = { ...run.judges.mimo.scores };
                } else if (run.judges?.secondJudgeM) {
                    // Only second judge succeeded - use its scores directly
                    run.averageScores = { ...run.judges.secondJudgeM.scores };
                }
            }

            // Calculate model's final scores
            calculateModelFinalScores(model);
        }

        progressBar.stop();
        console.log(chalk.green('✓ Individual scoring complete!'));
    } else {
        console.log(chalk.yellow('⚠️  No model outputs to judge. Add some models first.'));
        return;
    }

    // Ensure all model scores are calculated
    for (const model of benchmark.models) {
        calculateModelFinalScores(model);
    }

    // Phase 2: Pairwise comparisons
    if (benchmark.models.length >= 2) {
        console.log(chalk.cyan('\n📊 Phase 2: Pairwise Comparisons'));

        const outputs = await getModelOutputs(benchmarkId);
        const modelNames = Array.from(outputs.keys());

        // Initialize pairwise cache
        if (!benchmark.pairwiseComparisons) {
            benchmark.pairwiseComparisons = [];
        }

        // Generate all pairs
        const pairs: Array<[string, string]> = [];
        for (let i = 0; i < modelNames.length; i++) {
            for (let j = i + 1; j < modelNames.length; j++) {
                pairs.push([modelNames[i], modelNames[j]]);
            }
        }

        // Check which pairs are already cached
        const pairsToCompare: Array<[string, string]> = [];
        for (const [a, b] of pairs) {
            const cached = benchmark.pairwiseComparisons.find(
                c => (c.modelA === a && c.modelB === b) || (c.modelA === b && c.modelB === a)
            );
            if (!cached) {
                pairsToCompare.push([a, b]);
            }
        }

        const cachedPairs = pairs.length - pairsToCompare.length;

        if (pairsToCompare.length === 0) {
            console.log(chalk.green(`✓ All ${cachedPairs} pairwise comparisons already cached!`));
        } else {
            console.log(chalk.gray(`  Comparing ${pairsToCompare.length} new pairs (${cachedPairs} cached)`));

            const pairProgress = new cliProgress.SingleBar({
                format: '{bar} {percentage}% | {value}/{total} pairs | {status}',
                barCompleteChar: '█',
                barIncompleteChar: '░',
                hideCursor: true
            }, cliProgress.Presets.shades_classic);

            pairProgress.start(pairsToCompare.length, 0, { status: 'Starting...' });

            // Process pairs in batches for speed (2 pairs = 4 API calls at a time)
            const BATCH_SIZE = 2;

            for (let batchStart = 0; batchStart < pairsToCompare.length; batchStart += BATCH_SIZE) {
                const batchEnd = Math.min(batchStart + BATCH_SIZE, pairsToCompare.length);
                const batch = pairsToCompare.slice(batchStart, batchEnd);

                pairProgress.update(batchStart, { status: `Pairs ${batchStart + 1}-${batchEnd} of ${pairsToCompare.length}` });

                // Process all pairs in this batch in parallel
                const batchPromises = batch.map(async ([modelA, modelB]) => {
                    const contentA = outputs.get(modelA)!;
                    const contentB = outputs.get(modelB)!;

                    const comparison: PairwiseComparison = {
                        modelA,
                        modelB,
                        mimoWinner: modelA,
                        secondJudgeMWinner: modelA
                    };

                    // Run both judges for this pair in parallel
                    const pairwisePromises: Promise<void>[] = [];

                    pairwisePromises.push((async () => {
                        try {
                            const mimoResult = await withRetry(
                                () => pairwiseMiMo(modelA, contentA, modelB, contentB),
                                'MiMo pairwise',
                                pairProgress
                            );
                            if (mimoResult) {
                                comparison.mimoWinner = mimoResult.winner === 'A' ? modelA : modelB;
                                comparison.mimoReasoning = mimoResult.reasoning;
                            }
                        } catch (error: any) {
                            console.log(chalk.red(`\n❌ MiMo pairwise error: ${error.message}`));
                        }
                    })());

                    pairwisePromises.push((async () => {
                        try {
                            const secondResult = await withRetry(
                                () => pairwiseSecond(modelA, contentA, modelB, contentB),
                                'Judge2 pairwise',
                                pairProgress
                            );
                            if (secondResult) {
                                comparison.secondJudgeMWinner = secondResult.winner === 'A' ? modelA : modelB;
                                comparison.secondJudgeMReasoning = secondResult.reasoning;
                            }
                        } catch (error: any) {
                            console.log(chalk.red(`\n❌ Judge2 pairwise error: ${error.message}`));
                        }
                    })());

                    await Promise.all(pairwisePromises);
                    benchmark.pairwiseComparisons!.push(comparison);
                    await savePairwiseResult(benchmarkId, comparison);
                });

                await Promise.all(batchPromises);
                pairProgress.update(batchEnd);
            }

            pairProgress.stop();
            console.log(chalk.green('✓ Pairwise comparisons complete!'));
        }

        // Calculate wins from all cached comparisons
        const wins: Map<string, number> = new Map();
        modelNames.forEach(name => wins.set(name, 0));

        for (const comp of benchmark.pairwiseComparisons) {
            wins.set(comp.mimoWinner, (wins.get(comp.mimoWinner) || 0) + 1);
            wins.set(comp.secondJudgeMWinner, (wins.get(comp.secondJudgeMWinner) || 0) + 1);
        }

        // Calculate comparative rankings based on win count
        const sortedByWins = Array.from(wins.entries()).sort((a, b) => b[1] - a[1]);

        for (const model of benchmark.models) {
            const rank = sortedByWins.findIndex(([name]) => name === model.modelName) + 1;
            model.comparativeRanking = rank > 0 ? rank : undefined;
        }

        // Build comparative analysis
        let analysis = '## Pairwise Comparison Results\n\n';
        analysis += '| Match | MiMo Winner | Nemotron Winner |\n';
        analysis += '|-------|-------------|---------------|\n';
        for (const comp of benchmark.pairwiseComparisons) {
            analysis += `| ${comp.modelA} vs ${comp.modelB} | ${comp.mimoWinner} | ${comp.secondJudgeMWinner} |\n`;
        }
        analysis += '\n## Win Counts\n\n';
        for (const [name, count] of sortedByWins) {
            analysis += `- **${name}**: ${count} wins\n`;
        }

        benchmark.comparativeAnalysis = analysis;
    } else {
        console.log(chalk.yellow('⚠️  Need at least 2 models for pairwise comparisons'));
    }

    await saveBenchmark(benchmark);

    // Print summary
    console.log(chalk.cyan('\n📈 Results Summary:'));
    console.log('─'.repeat(60));

    const sorted = [...benchmark.models].sort((a, b) =>
        (a.comparativeRanking || 999) - (b.comparativeRanking || 999)
    );

    for (let i = 0; i < sorted.length; i++) {
        const model = sorted[i];
        const score = model.finalScores?.overall?.toFixed(1) || 'N/A';
        const tokens = model.averageTokenCount?.toFixed(0) || 'N/A';
        const rank = model.comparativeRanking || '-';
        console.log(
            chalk.bold(`${i + 1}.`),
            chalk.white(model.modelName.padEnd(20)),
            chalk.green(`Score: ${score}`),
            chalk.cyan(`Rank: ${rank}`),
            chalk.gray(`| Tokens: ${tokens}`)
        );
    }

    console.log('─'.repeat(60));
}

function averageScores(a: Scores, b: Scores): Scores {
    const avg: Scores = {
        length: (a.length + b.length) / 2,
        quality: (a.quality + b.quality) / 2,
        formatting: (a.formatting + b.formatting) / 2,
        latex: (a.latex + b.latex) / 2,
        listPenalty: (a.listPenalty + b.listPenalty) / 2,
        overall: 0
    };

    avg.overall = calculateOverall(avg);
    return avg;
}

function calculateOverall(scores: Scores): number {
    return (
        scores.length * SCORE_WEIGHTS.length +
        scores.quality * SCORE_WEIGHTS.quality +
        scores.formatting * SCORE_WEIGHTS.formatting +
        scores.latex * SCORE_WEIGHTS.latex +
        scores.listPenalty * SCORE_WEIGHTS.listPenalty
    );
}

function calculateModelFinalScores(model: ModelResult): void {
    if (model.runs.length === 0) return;

    const runsWithScores = model.runs.filter(r => r.averageScores);
    if (runsWithScores.length === 0) return;

    const sumScores: Scores = {
        length: 0, quality: 0, formatting: 0, latex: 0, listPenalty: 0, overall: 0
    };

    let totalTokens = 0, totalWords = 0, totalChars = 0;

    for (const run of model.runs) {
        totalTokens += run.tokenCount;
        totalWords += run.wordCount;
        totalChars += run.characterCount;

        if (run.averageScores) {
            sumScores.length += run.averageScores.length;
            sumScores.quality += run.averageScores.quality;
            sumScores.formatting += run.averageScores.formatting;
            sumScores.latex += run.averageScores.latex;
            sumScores.listPenalty += run.averageScores.listPenalty;
        }
    }

    const n = runsWithScores.length;
    model.finalScores = {
        length: sumScores.length / n,
        quality: sumScores.quality / n,
        formatting: sumScores.formatting / n,
        latex: sumScores.latex / n,
        listPenalty: sumScores.listPenalty / n,
        overall: 0
    };
    model.finalScores.overall = calculateOverall(model.finalScores);

    model.averageTokenCount = totalTokens / model.runs.length;
    model.averageWordCount = totalWords / model.runs.length;
    model.averageCharacterCount = totalChars / model.runs.length;
}
