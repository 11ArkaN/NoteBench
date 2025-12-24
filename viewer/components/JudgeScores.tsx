'use client';

import { useState } from 'react';
import type { JudgeResult, Scores } from '@/lib/types';
import { JUDGE_NAMES } from '@/lib/types';
import { MarkdownRenderer } from './MarkdownRenderer';

interface JudgeScoresProps {
    judges: {
        [key: string]: JudgeResult | undefined;
    };
    averageScores?: Scores;
}

export function JudgeScores({ judges, averageScores }: JudgeScoresProps) {
    const [expandedJudge, setExpandedJudge] = useState<string | null>(null);

    const availableJudges = Object.entries(judges).filter(([, result]) => result !== undefined);

    return (
        <div className="space-y-4">
            {/* Average Scores */}
            {averageScores && (
                <div className="space-y-2">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Average Scores</h4>
                    <div className="grid grid-cols-6 gap-2">
                        <ScoreBox label="Overall" value={averageScores.overall} highlight />
                        <ScoreBox label="Length" value={averageScores.length} />
                        <ScoreBox label="Quality" value={averageScores.quality} />
                        <ScoreBox label="Format" value={averageScores.formatting} />
                        <ScoreBox label="LaTeX" value={averageScores.latex} />
                        <ScoreBox label="No Lists" value={averageScores.listPenalty} />
                    </div>
                </div>
            )}

            {/* Individual Judges */}
            <div className="space-y-2">
                <h4 className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Judge Evaluations</h4>
                <div className="space-y-2">
                    {availableJudges.map(([judgeName, result]) => (
                        <JudgePanel
                            key={judgeName}
                            judgeName={judgeName}
                            result={result!}
                            isExpanded={expandedJudge === judgeName}
                            onToggle={() => setExpandedJudge(expandedJudge === judgeName ? null : judgeName)}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}

function ScoreBox({ label, value, highlight = false }: { label: string; value: number; highlight?: boolean }) {
    return (
        <div className={`p-2 text-center ${highlight ? 'bg-primary/20 border border-primary/30' : 'bg-secondary'}`}>
            <div className={`text-lg font-bold ${highlight ? 'text-neon-green' : 'text-foreground'}`}>
                {value.toFixed(1)}
            </div>
            <div className="text-[10px] font-mono uppercase text-muted-foreground">{label}</div>
        </div>
    );
}

function JudgePanel({
    judgeName,
    result,
    isExpanded,
    onToggle
}: {
    judgeName: string;
    result: JudgeResult;
    isExpanded: boolean;
    onToggle: () => void;
}) {
    const [showRaw, setShowRaw] = useState(false);
    const displayName = JUDGE_NAMES[judgeName] || judgeName;

    return (
        <div className="border border-border bg-card/30">
            {/* Header */}
            <div
                className="p-3 flex items-center justify-between cursor-pointer hover:bg-card/50 transition-colors"
                onClick={onToggle}
            >
                <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-foreground">{displayName}</span>
                    <span className="text-xs font-mono text-muted-foreground">
                        Overall: <strong className="text-neon-green">{result.scores.overall.toFixed(1)}</strong>
                    </span>
                </div>
                <span className={`text-sm transition-transform font-mono ${isExpanded ? 'rotate-180' : ''}`}>v</span>
            </div>

            {/* Expanded Content */}
            {isExpanded && (
                <div className="border-t border-border">
                    {/* Scores Grid */}
                    <div className="p-3 grid grid-cols-5 gap-2 border-b border-border">
                        <ScoreBox label="Length" value={result.scores.length} />
                        <ScoreBox label="Quality" value={result.scores.quality} />
                        <ScoreBox label="Format" value={result.scores.formatting} />
                        <ScoreBox label="LaTeX" value={result.scores.latex} />
                        <ScoreBox label="No Lists" value={result.scores.listPenalty} />
                    </div>

                    {/* Reasoning */}
                    <div className="p-3 border-b border-border">
                        <div className="flex items-center justify-between mb-2">
                            <h5 className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Reasoning</h5>
                        </div>
                        <div className="text-sm leading-relaxed max-h-60 overflow-y-auto">
                            <MarkdownRenderer content={result.reasoning} />
                        </div>
                    </div>

                    {/* Raw Response Toggle */}
                    <div className="p-3">
                        <button
                            onClick={(e) => { e.stopPropagation(); setShowRaw(!showRaw); }}
                            className="text-xs font-mono text-muted-foreground hover:text-foreground transition-colors"
                        >
                            {showRaw ? '[-] Hide Raw Response' : '[+] Show Raw Response'}
                        </button>
                        {showRaw && (
                            <pre className="mt-2 p-3 bg-secondary text-xs font-mono text-muted-foreground overflow-x-auto max-h-40 overflow-y-auto">
                                {result.rawResponse}
                            </pre>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
