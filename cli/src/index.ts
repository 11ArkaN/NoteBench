#!/usr/bin/env node

import 'dotenv/config';
import inquirer from 'inquirer';
import chalk from 'chalk';
import ora from 'ora';
import { encode } from 'gpt-tokenizer';
import {
    ensureBenchmarksDir,
    createBenchmark,
    listBenchmarks,
    loadBenchmark,
    addModelRun,
    exportForWebsite
} from './storage.js';
import { runJudges } from './judges/runner.js';

const RUNS_PER_MODEL = 5;

async function main() {
    console.log(chalk.bold.magenta('\n╔════════════════════════════════════════╗'));
    console.log(chalk.bold.magenta('║         📚 NoteBench CLI v1.0          ║'));
    console.log(chalk.bold.magenta('║   AI Lecture Notes Benchmarking Tool   ║'));
    console.log(chalk.bold.magenta('╚════════════════════════════════════════╝\n'));

    await ensureBenchmarksDir();

    while (true) {
        const { action } = await inquirer.prompt([
            {
                type: 'list',
                name: 'action',
                message: 'What would you like to do?',
                choices: [
                    { name: '📁 Create new benchmark', value: 'create' },
                    { name: '➕ Add model output', value: 'add' },
                    { name: '⚖️  Run judges', value: 'judge' },
                    { name: '📤 Export for website', value: 'export' },
                    { name: '📊 View benchmark status', value: 'status' },
                    { name: '🚪 Exit', value: 'exit' }
                ]
            }
        ]);

        try {
            switch (action) {
                case 'create':
                    await handleCreate();
                    break;
                case 'add':
                    await handleAddModel();
                    break;
                case 'judge':
                    await handleJudge();
                    break;
                case 'export':
                    await handleExport();
                    break;
                case 'status':
                    await handleStatus();
                    break;
                case 'exit':
                    console.log(chalk.gray('\nGoodbye! 👋\n'));
                    process.exit(0);
            }
        } catch (error: any) {
            console.log(chalk.red(`\n❌ Error: ${error.message}\n`));
        }
    }
}

async function handleCreate() {
    const { name } = await inquirer.prompt([
        {
            type: 'input',
            name: 'name',
            message: 'Enter benchmark name:',
            validate: (input: string) => input.trim().length > 0 || 'Name is required'
        }
    ]);

    const spinner = ora('Creating benchmark...').start();
    const benchmarkId = await createBenchmark(name.trim());
    spinner.succeed(`Benchmark created: ${chalk.cyan(benchmarkId)}`);
}

async function handleAddModel() {
    const benchmarks = await listBenchmarks();

    if (benchmarks.length === 0) {
        console.log(chalk.yellow('\n⚠️  No benchmarks found. Create one first.\n'));
        return;
    }

    const { benchmarkId } = await inquirer.prompt([
        {
            type: 'list',
            name: 'benchmarkId',
            message: 'Select benchmark:',
            choices: benchmarks
        }
    ]);

    const { modelName } = await inquirer.prompt([
        {
            type: 'input',
            name: 'modelName',
            message: 'Enter model name (e.g., GPT-4, Claude-3, Gemini):',
            validate: (input: string) => input.trim().length > 0 || 'Model name is required'
        }
    ]);

    console.log(chalk.cyan(`\n📝 You will now enter ${RUNS_PER_MODEL} outputs for ${modelName}.`));
    console.log(chalk.gray('Paste each output, then press Enter twice to finish.\n'));

    for (let run = 1; run <= RUNS_PER_MODEL; run++) {
        console.log(chalk.bold(`\n── Run ${run}/${RUNS_PER_MODEL} ──`));

        const { output } = await inquirer.prompt([
            {
                type: 'editor',
                name: 'output',
                message: `Paste output for Run ${run} (opens editor):`,
                waitUserInput: true
            }
        ]);

        if (!output || output.trim().length === 0) {
            console.log(chalk.yellow(`⚠️  Empty output for run ${run}, skipping...`));
            continue;
        }

        // Count tokens and words
        const tokens = encode(output);
        const tokenCount = tokens.length;
        const wordCount = output.split(/\s+/).filter((w: string) => w.length > 0).length;
        const characterCount = output.length;

        const spinner = ora(`Saving run ${run}...`).start();
        await addModelRun(benchmarkId, modelName.trim(), run, output, tokenCount, wordCount, characterCount);
        spinner.succeed(`Run ${run} saved: ${chalk.green(tokenCount.toLocaleString())} tokens, ${chalk.green(wordCount.toLocaleString())} words`);
    }

    console.log(chalk.green(`\n✓ All ${RUNS_PER_MODEL} runs added for ${modelName}\n`));
}

async function handleJudge() {
    const benchmarks = await listBenchmarks();

    if (benchmarks.length === 0) {
        console.log(chalk.yellow('\n⚠️  No benchmarks found. Create one first.\n'));
        return;
    }

    const { benchmarkId } = await inquirer.prompt([
        {
            type: 'list',
            name: 'benchmarkId',
            message: 'Select benchmark to judge:',
            choices: benchmarks
        }
    ]);

    // Check API keys
    if (!process.env.OPENROUTER_API_KEY) {
        console.log(chalk.yellow('\n⚠️  OPENROUTER_API_KEY not set. MiMo judge will fail.'));
    }
    if (!process.env.MISTRAL_API_KEY) {
        console.log(chalk.yellow('⚠️  MISTRAL_API_KEY not set. Mistral judge will fail.\n'));
    }

    // Judge options
    const { judgeMode } = await inquirer.prompt([
        {
            type: 'list',
            name: 'judgeMode',
            message: 'Select judging mode:',
            choices: [
                { name: 'Judge pending only (default)', value: 'pending' },
                { name: 'Rerun specific model', value: 'model' },
                { name: 'Rerun EVERYTHING (clear full cache)', value: 'all' }
            ]
        }
    ]);

    let skipCache = false;
    let targetModel: string | undefined;

    if (judgeMode === 'all') {
        const { confirm } = await inquirer.prompt([
            {
                type: 'confirm',
                name: 'confirm',
                message: 'This will re-run ALL judgments for ALL models. Continue?',
                default: false
            }
        ]);
        if (!confirm) return;
        skipCache = true;
    } else if (judgeMode === 'model') {
        const benchmark = await loadBenchmark(benchmarkId);
        const { model } = await inquirer.prompt([
            {
                type: 'list',
                name: 'model',
                message: 'Select model to re-run:',
                choices: benchmark.models.map(m => m.modelName)
            }
        ]);
        targetModel = model;
    }

    await runJudges(benchmarkId, skipCache, targetModel);
}

async function handleExport() {
    const benchmarks = await listBenchmarks();

    if (benchmarks.length === 0) {
        console.log(chalk.yellow('\n⚠️  No benchmarks found.\n'));
        return;
    }

    const { benchmarkId } = await inquirer.prompt([
        {
            type: 'list',
            name: 'benchmarkId',
            message: 'Select benchmark to export:',
            choices: benchmarks
        }
    ]);

    const spinner = ora('Exporting...').start();
    const exportPath = await exportForWebsite(benchmarkId);
    spinner.succeed(`Exported to: ${chalk.cyan(exportPath)}`);
    console.log(chalk.gray(`Copy this file to web/public/data/ to display on website.\n`));
}

async function handleStatus() {
    const benchmarks = await listBenchmarks();

    if (benchmarks.length === 0) {
        console.log(chalk.yellow('\n⚠️  No benchmarks found.\n'));
        return;
    }

    const { benchmarkId } = await inquirer.prompt([
        {
            type: 'list',
            name: 'benchmarkId',
            message: 'Select benchmark:',
            choices: benchmarks
        }
    ]);

    const benchmark = await loadBenchmark(benchmarkId);

    console.log(chalk.cyan(`\n📊 Benchmark: ${benchmark.benchmarkName}`));
    console.log(chalk.gray(`Created: ${benchmark.createdAt}`));
    console.log(chalk.gray(`Models: ${benchmark.models.length}`));

    if (benchmark.models.length > 0) {
        console.log('\n' + '─'.repeat(50));
        for (const model of benchmark.models) {
            const runsJudged = model.runs.filter(r => r.judges?.mimo && r.judges?.mistral).length;
            const status = runsJudged === model.runs.length ? chalk.green('✓') : chalk.yellow('⏳');
            console.log(
                status,
                chalk.white(model.modelName.padEnd(20)),
                chalk.gray(`Runs: ${model.runs.length}/${RUNS_PER_MODEL}`),
                chalk.gray(`Judged: ${runsJudged}/${model.runs.length}`)
            );
        }
        console.log('─'.repeat(50));
    }

    console.log('');
}

main().catch((error) => {
    console.error(chalk.red('Fatal error:'), error);
    process.exit(1);
});
