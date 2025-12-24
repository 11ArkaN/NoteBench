'use client';

import { useState } from 'react';
import type { ModelResult } from '@/lib/types';
import { RunOutput } from './RunOutput';

interface ModelDetailProps {
    model: ModelResult;
    defaultExpanded?: boolean;
}

export function ModelDetail({ model, defaultExpanded = false }: ModelDetailProps) {
    const [isExpanded, setIsExpanded] = useState(defaultExpanded);

    const avgTokens = model.averageTokenCount || 0;
    const avgWords = model.averageWordCount || 0;
    const avgChars = model.averageCharacterCount || 0;
    const overallScore = model.finalScores?.overall || 0;

    return (
        <div className="glass-panel border border-border">
            {/* Model Header */}
            <div
                className="p-6 flex items-center justify-between cursor-pointer hover:bg-card/50 transition-colors"
                onClick={() => setIsExpanded(!isExpanded)}
            >
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary flex items-center justify-center">
                        <span className="text-xl font-bold text-primary-foreground">
                            {model.modelName.charAt(0).toUpperCase()}
                        </span>
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-foreground">{model.modelName}</h3>
                        <div className="flex items-center gap-4 text-xs font-mono text-muted-foreground">
                            <span>{model.runs.length} runs</span>
                            <span>•</span>
                            <span>Avg: {Math.round(avgTokens)} tokens</span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    {/* Quick Stats */}
                    <div className="grid grid-cols-3 gap-4 text-center">
                        <div>
                            <div className="text-lg font-bold text-foreground">{Math.round(avgTokens)}</div>
                            <div className="text-[10px] font-mono uppercase text-muted-foreground">Tokens</div>
                        </div>
                        <div>
                            <div className="text-lg font-bold text-foreground">{Math.round(avgWords)}</div>
                            <div className="text-[10px] font-mono uppercase text-muted-foreground">Words</div>
                        </div>
                        <div>
                            <div className="text-lg font-bold text-neon-green">{overallScore.toFixed(1)}</div>
                            <div className="text-[10px] font-mono uppercase text-muted-foreground">Score</div>
                        </div>
                    </div>

                    <span className={`text-2xl font-mono transition-transform ${isExpanded ? 'rotate-180' : ''}`}>
                        v
                    </span>
                </div>
            </div>

            {/* Expanded Content */}
            {isExpanded && (
                <div className="border-t border-border">
                    {/* Final Scores */}
                    {model.finalScores && (
                        <div className="p-6 border-b border-border bg-card/30">
                            <h4 className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-4">Final Scores (Average of All Runs)</h4>
                            <div className="grid grid-cols-6 gap-4">
                                <ScoreCard label="Overall" value={model.finalScores.overall} highlight />
                                <ScoreCard label="Length" value={model.finalScores.length} weight="60%" />
                                <ScoreCard label="Quality" value={model.finalScores.quality} weight="15%" />
                                <ScoreCard label="Formatting" value={model.finalScores.formatting} weight="10%" />
                                <ScoreCard label="LaTeX" value={model.finalScores.latex} weight="5%" />
                                <ScoreCard label="No Lists" value={model.finalScores.listPenalty} weight="10%" />
                            </div>
                        </div>
                    )}

                    {/* Runs */}
                    <div className="p-6">
                        <h4 className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-4">
                            Individual Runs ({model.runs.length})
                        </h4>
                        <div className="space-y-4">
                            {model.runs.map((run, index) => (
                                <RunOutput
                                    key={run.runNumber}
                                    run={run}
                                    defaultExpanded={index === 0}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

function ScoreCard({
    label,
    value,
    weight,
    highlight = false
}: {
    label: string;
    value: number;
    weight?: string;
    highlight?: boolean;
}) {
    return (
        <div className={`p-4 text-center ${highlight ? 'bg-primary/20 border border-primary/30' : 'bg-secondary border border-border'}`}>
            <div className={`text-2xl font-bold ${highlight ? 'text-neon-green' : 'text-foreground'}`}>
                {value.toFixed(1)}
            </div>
            <div className="text-xs font-medium text-foreground mt-1">{label}</div>
            {weight && (
                <div className="text-[10px] font-mono text-muted-foreground">{weight}</div>
            )}
        </div>
    );
}
