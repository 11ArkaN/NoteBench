'use client';

import { useState } from 'react';
import type { RunResult } from '@/lib/types';
import { MarkdownRenderer } from './MarkdownRenderer';
import { JudgeScores } from './JudgeScores';

interface RunOutputProps {
    run: RunResult;
    defaultExpanded?: boolean;
}

export function RunOutput({ run, defaultExpanded = false }: RunOutputProps) {
    const [isExpanded, setIsExpanded] = useState(defaultExpanded);
    const [showRaw, setShowRaw] = useState(false);

    return (
        <div className="glass-panel border border-border">
            {/* Header */}
            <div
                className="p-4 flex items-center justify-between cursor-pointer hover:bg-card/50 transition-colors"
                onClick={() => setIsExpanded(!isExpanded)}
            >
                <div className="flex items-center gap-4">
                    <span className="inline-flex items-center justify-center w-8 h-8 bg-primary text-primary-foreground text-sm font-bold">
                        {run.runNumber}
                    </span>
                    <span className="text-sm font-medium text-foreground">Run {run.runNumber}</span>
                </div>

                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-4 text-xs font-mono text-muted-foreground">
                        <span><strong className="text-foreground">{run.tokenCount}</strong> tokens</span>
                        <span><strong className="text-foreground">{run.wordCount}</strong> words</span>
                        <span><strong className="text-foreground">{run.characterCount}</strong> chars</span>
                    </div>

                    <span className={`text-xl font-mono transition-transform ${isExpanded ? 'rotate-180' : ''}`}>
                        v
                    </span>
                </div>
            </div>

            {/* Expanded Content */}
            {isExpanded && (
                <div className="border-t border-border">
                    {/* Scores Section */}
                    {run.judges && Object.keys(run.judges).length > 0 && (
                        <div className="p-4 border-b border-border bg-card/30">
                            <JudgeScores judges={run.judges} averageScores={run.averageScores} />
                        </div>
                    )}

                    {/* Output Toggle */}
                    <div className="p-4 border-b border-border flex items-center gap-4">
                        <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Output View:</span>
                        <button
                            onClick={(e) => { e.stopPropagation(); setShowRaw(false); }}
                            className={`px-3 py-1 text-xs font-medium transition-colors ${!showRaw ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground hover:text-foreground'}`}
                        >
                            Rendered
                        </button>
                        <button
                            onClick={(e) => { e.stopPropagation(); setShowRaw(true); }}
                            className={`px-3 py-1 text-xs font-medium transition-colors ${showRaw ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground hover:text-foreground'}`}
                        >
                            Raw
                        </button>
                    </div>

                    {/* Output Content */}
                    <div className="p-6 max-h-[800px] overflow-y-auto">
                        {showRaw ? (
                            <pre className="text-sm font-mono text-muted-foreground whitespace-pre-wrap break-words">
                                {run.output}
                            </pre>
                        ) : (
                            <MarkdownRenderer content={run.output} />
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
