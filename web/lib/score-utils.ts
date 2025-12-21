import type { ModelResult } from './types';
import { SCORE_WEIGHTS } from './types';

// Target token count for 100% length score
const TARGET_TOKENS = 25000;

/**
 * Recalculates overall scores with token-based length score.
 * Length score = (actual tokens / target tokens) * 100, capped at 100
 */
export function recalculateWithTokenMultiplier(models: ModelResult[]): ModelResult[] {
    return models.map(model => {
        const tokenCount = model.averageTokenCount || 0;

        if (!model.finalScores) return model;

        // Calculate length score as percentage of target (capped at 100)
        const tokenBasedLength = Math.min(100, (tokenCount / TARGET_TOKENS) * 100);

        // Recalculate overall with token-based length
        const newOverall = (
            tokenBasedLength * SCORE_WEIGHTS.length +
            model.finalScores.quality * SCORE_WEIGHTS.quality +
            model.finalScores.formatting * SCORE_WEIGHTS.formatting +
            model.finalScores.latex * SCORE_WEIGHTS.latex +
            model.finalScores.listPenalty * SCORE_WEIGHTS.listPenalty
        );

        return {
            ...model,
            finalScores: {
                ...model.finalScores,
                length: Math.round(tokenBasedLength * 10) / 10,
                overall: Math.round(newOverall * 10) / 10
            }
        };
    });
}
