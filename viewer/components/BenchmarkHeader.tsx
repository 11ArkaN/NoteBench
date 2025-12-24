'use client';

import { useState } from 'react';
import type { BenchmarkResult } from '@/lib/types';

interface BenchmarkHeaderProps {
    benchmark: BenchmarkResult;
}

export function BenchmarkHeader({ benchmark }: BenchmarkHeaderProps) {
    const [showPrompt, setShowPrompt] = useState(false);

    const totalRuns = benchmark.models.reduce((sum, m) => sum + m.runs.length, 0);
    const totalComparisons = benchmark.pairwiseComparisons?.length || 0;

    return (
        <div className="glass-panel border border-border p-8">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                {/* Title & Meta */}
                <div className="space-y-4">
                    <div className="flex items-center gap-3">
                        <div className="h-1 w-12 bg-primary" />
                        <p className="font-mono text-sm uppercase tracking-[0.2em] text-muted-foreground">Benchmark Results</p>
                    </div>
                    <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tighter text-foreground">
                        {benchmark.benchmarkName}
                    </h1>
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <span>ID: <code className="text-foreground font-mono text-xs">{benchmark.benchmarkId}</code></span>
                        <span>•</span>
                        <span>Created: <strong className="text-foreground">{new Date(benchmark.createdAt).toISOString().split('T')[0]}</strong></span>
                    </div>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-3 gap-4">
                    <StatBox label="Models" value={benchmark.models.length} />
                    <StatBox label="Total Runs" value={totalRuns} />
                    <StatBox label="Comparisons" value={totalComparisons} />
                </div>
            </div>

            {/* Generation Prompt */}
            <div className="mt-8 pt-6 border-t border-border">
                <button
                    onClick={() => setShowPrompt(!showPrompt)}
                    className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                    <span className={`transition-transform text-xs ${showPrompt ? 'rotate-90' : ''}`}>[+]</span>
                    Generation Prompt
                </button>
                {showPrompt && (
                    <div className="mt-4 p-4 bg-secondary border border-border">
                        <pre className="text-sm text-muted-foreground whitespace-pre-wrap font-mono leading-relaxed">
                            {benchmark.generationPrompt}
                        </pre>
                    </div>
                )}
            </div>
        </div>
    );
}

function StatBox({ label, value }: { label: string; value: number }) {
    return (
        <div className="p-4 bg-secondary border border-border text-center">
            <div className="text-3xl font-bold text-foreground">{value}</div>
            <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground mt-1">{label}</div>
        </div>
    );
}
