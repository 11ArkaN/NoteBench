'use client';

import { MarkdownRenderer } from './MarkdownRenderer';

interface ComparativeAnalysisProps {
    analysis: string;
}

export function ComparativeAnalysis({ analysis }: ComparativeAnalysisProps) {
    return (
        <div className="glass-panel border border-border p-6">
            <h3 className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-4">
                Comparative Analysis Summary
            </h3>
            <div className="max-h-[600px] overflow-y-auto">
                <MarkdownRenderer content={analysis} />
            </div>
        </div>
    );
}
