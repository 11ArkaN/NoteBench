#!/usr/bin/env node
/**
 * Test script to verify judge models work correctly before running full benchmark
 * Usage: npx ts-node src/test-judge.ts
 */

import 'dotenv/config';
import chalk from 'chalk';
import { judgeSecond, pairwiseSecond } from './judges/second-judge.js';
import { judgeMiMo, pairwiseMiMo } from './judges/openrouter.js';

const TEST_NOTE = `# Wprowadzenie do Algorytmów

## 1. Czym jest algorytm?

Algorytm to skończony ciąg jasno zdefiniowanych czynności koniecznych do wykonania pewnego rodzaju zadań. 
Jest to przepis na rozwiązanie problemu, który można zastosować wielokrotnie dla różnych danych wejściowych.

### Cechy algorytmu:
- **Określoność** - każdy krok musi być jednoznacznie zdefiniowany
- **Skończoność** - algorytm musi kończyć się po skończonej liczbie kroków
- **Dane wejściowe** - algorytm przyjmuje zero lub więcej danych wejściowych
- **Dane wyjściowe** - algorytm produkuje co najmniej jeden wynik

## 2. Złożoność obliczeniowa

Złożoność obliczeniowa to miara ilości zasobów (czasu, pamięci) potrzebnych do wykonania algorytmu.

### Notacja Big O

Notacja asymptotyczna $O(n)$ opisuje górne ograniczenie złożoności czasowej.

Przykłady:
- $O(1)$ - stała złożoność
- $O(\\log n)$ - logarytmiczna
- $O(n)$ - liniowa
- $O(n^2)$ - kwadratowa

## 3. Sortowanie

### Sortowanie bąbelkowe

Najprostszy algorytm sortowania, porównuje sąsiednie elementy i zamienia je miejscami jeśli są w złej kolejności.

Złożoność: $O(n^2)$

### Sortowanie szybkie (Quicksort)

Algorytm typu "dziel i zwyciężaj", wybiera element pivot i dzieli tablicę na dwie części.

Średnia złożoność: $O(n \\log n)$
`;

async function testJudge(name: string, judgeFn: () => Promise<any>): Promise<boolean> {
    console.log(chalk.cyan(`\n🧪 Testing ${name}...`));

    const startTime = Date.now();
    try {
        const result = await judgeFn();
        const elapsed = ((Date.now() - startTime) / 1000).toFixed(2);

        console.log(chalk.green(`✓ ${name} succeeded in ${elapsed}s`));

        if (result.scores) {
            console.log(chalk.gray('  Scores:'), JSON.stringify(result.scores, null, 2).split('\n').map(l => '    ' + l).join('\n'));
        }
        if (result.winner) {
            console.log(chalk.gray('  Winner:'), result.winner, chalk.gray(`(confidence: ${result.confidence})`));
        }
        if (result.reasoning) {
            const reasoningStr = typeof result.reasoning === 'string'
                ? result.reasoning
                : JSON.stringify(result.reasoning);
            const shortReasoning = reasoningStr.substring(0, 150) + (reasoningStr.length > 150 ? '...' : '');
            console.log(chalk.gray('  Reasoning:'), shortReasoning);
        }

        return true;
    } catch (error: any) {
        const elapsed = ((Date.now() - startTime) / 1000).toFixed(2);
        console.log(chalk.red(`✗ ${name} failed after ${elapsed}s`));
        console.log(chalk.red('  Error:'), error.message);
        return false;
    }
}

async function main() {
    console.log(chalk.bold.cyan('\n═══════════════════════════════════════════'));
    console.log(chalk.bold.cyan('  NoteBench Judge Test Suite'));
    console.log(chalk.bold.cyan('═══════════════════════════════════════════'));

    console.log(chalk.gray('\nTest note length:'), TEST_NOTE.length, 'characters');

    const results: Record<string, boolean> = {};

    // Estimate token count for test (roughly chars / 4)
    const testTokenCount = Math.round(TEST_NOTE.length / 4);

    // Test individual judging
    results['MiMo Individual'] = await testJudge('MiMo Individual', () => judgeMiMo(TEST_NOTE, testTokenCount));
    results['Second Judge Individual'] = await testJudge('Second Judge Individual', () => judgeSecond(TEST_NOTE, testTokenCount));

    // Test pairwise comparison (using same note for simplicity)
    results['MiMo Pairwise'] = await testJudge('MiMo Pairwise', () =>
        pairwiseMiMo('ModelA', TEST_NOTE, 'ModelB', TEST_NOTE + '\n\nDodatkowy materiał testowy.')
    );
    results['Second Judge Pairwise'] = await testJudge('Second Judge Pairwise', () =>
        pairwiseSecond('ModelA', TEST_NOTE, 'ModelB', TEST_NOTE + '\n\nDodatkowy materiał testowy.')
    );

    // Summary
    console.log(chalk.bold.cyan('\n═══════════════════════════════════════════'));
    console.log(chalk.bold.cyan('  Test Results Summary'));
    console.log(chalk.bold.cyan('═══════════════════════════════════════════\n'));

    let passed = 0;
    let failed = 0;

    for (const [name, success] of Object.entries(results)) {
        if (success) {
            console.log(chalk.green(`  ✓ ${name}`));
            passed++;
        } else {
            console.log(chalk.red(`  ✗ ${name}`));
            failed++;
        }
    }

    console.log(chalk.gray('\n───────────────────────────────────────────'));
    console.log(chalk.bold(`  Passed: ${passed}/${passed + failed}`));

    if (failed > 0) {
        console.log(chalk.yellow('\n⚠️  Some tests failed. Check your API keys and rate limits.'));
        process.exit(1);
    } else {
        console.log(chalk.green('\n🎉 All tests passed! Ready to run full benchmark.'));
    }
}

main().catch((error) => {
    console.error(chalk.red('Fatal error:'), error);
    process.exit(1);
});
