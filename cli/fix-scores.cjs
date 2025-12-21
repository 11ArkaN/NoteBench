const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'benchmarks', 'Signle Message-1766313187912', 'results.json');
const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

// Helper to calculate average of two scores
function averageScores(a, b) {
    return {
        length: (a.length + b.length) / 2,
        quality: (a.quality + b.quality) / 2,
        formatting: (a.formatting + b.formatting) / 2,
        latex: (a.latex + b.latex) / 2,
        listPenalty: (a.listPenalty + b.listPenalty) / 2,
        overall: ((a.overall || 0) + (b.overall || 0)) / 2
    };
}

// Helper to calculate overall score
function calculateOverall(scores) {
    const weights = { length: 0.5, quality: 0.2, formatting: 0.15, latex: 0.1, listPenalty: 0.05 };
    return (
        scores.length * weights.length +
        scores.quality * weights.quality +
        scores.formatting * weights.formatting +
        scores.latex * weights.latex +
        scores.listPenalty * weights.listPenalty
    );
}

let fixed = 0;

// Fix missing averageScores in runs
data.models.forEach(model => {
    model.runs.forEach(run => {
        if (!run.averageScores && run.judges) {
            if (run.judges.mimo && run.judges.mistral) {
                run.averageScores = averageScores(run.judges.mimo.scores, run.judges.mistral.scores);
                fixed++;
                console.log(`Fixed ${model.modelName} run ${run.runNumber} - both judges`);
            } else if (run.judges.mimo) {
                run.averageScores = { ...run.judges.mimo.scores };
                fixed++;
                console.log(`Fixed ${model.modelName} run ${run.runNumber} - MiMo only`);
            } else if (run.judges.mistral) {
                run.averageScores = { ...run.judges.mistral.scores };
                fixed++;
                console.log(`Fixed ${model.modelName} run ${run.runNumber} - Mistral only`);
            }
        }
    });
});

// Calculate finalScores for models that don't have them
data.models.forEach(model => {
    const runsWithScores = model.runs.filter(r => r.averageScores);

    if (runsWithScores.length > 0 && !model.finalScores) {
        const sumScores = {
            length: 0, quality: 0, formatting: 0, latex: 0, listPenalty: 0, overall: 0
        };

        let totalTokens = 0, totalWords = 0, totalChars = 0;

        model.runs.forEach(run => {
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
        });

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

        console.log(`Calculated finalScores for ${model.modelName}: ${model.finalScores.overall.toFixed(1)}`);
    }
});

// Save fixed data
fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
console.log(`\n✅ Fixed ${fixed} runs and saved to ${filePath}`);
