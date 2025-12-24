'use client';

import { useState, useMemo } from 'react';
import type { PairwiseComparison } from '@/lib/types';
import { JUDGE_NAMES } from '@/lib/types';
import { MarkdownRenderer } from './MarkdownRenderer';

interface PairwiseComparisonsProps {
    comparisons: PairwiseComparison[];
}

type SortKey = 'modelA' | 'modelB' | 'mimoWinner' | 'secondJudgeMWinner';

export function PairwiseComparisons({ comparisons }: PairwiseComparisonsProps) {
    const [filterModel, setFilterModel] = useState<string>('');
    const [sortBy, setSortBy] = useState<SortKey>('modelA');
    const [sortAsc, setSortAsc] = useState(true);
    const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

    // Get unique models for filter dropdown
    const allModels = useMemo(() => {
        const models = new Set<string>();
        comparisons.forEach(c => {
            models.add(c.modelA);
            models.add(c.modelB);
        });
        return Array.from(models).sort();
    }, [comparisons]);

    // Filter and sort comparisons
    const filteredComparisons = useMemo(() => {
        let result = [...comparisons];

        if (filterModel) {
            result = result.filter(c => c.modelA === filterModel || c.modelB === filterModel);
        }

        result.sort((a, b) => {
            const aVal = a[sortBy] || '';
            const bVal = b[sortBy] || '';
            const cmp = aVal.localeCompare(bVal);
            return sortAsc ? cmp : -cmp;
        });

        return result;
    }, [comparisons, filterModel, sortBy, sortAsc]);

    const handleSort = (key: SortKey) => {
        if (sortBy === key) {
            setSortAsc(!sortAsc);
        } else {
            setSortBy(key);
            setSortAsc(true);
        }
    };

    // Calculate win stats
    const winStats = useMemo(() => {
        const stats: Record<string, { mimo: number; secondJudge: number; total: number }> = {};

        comparisons.forEach(c => {
            // Initialize if needed
            if (!stats[c.modelA]) stats[c.modelA] = { mimo: 0, secondJudge: 0, total: 0 };
            if (!stats[c.modelB]) stats[c.modelB] = { mimo: 0, secondJudge: 0, total: 0 };

            // Count MiMo wins
            if (c.mimoWinner === c.modelA) {
                stats[c.modelA].mimo++;
                stats[c.modelA].total++;
            } else if (c.mimoWinner === c.modelB) {
                stats[c.modelB].mimo++;
                stats[c.modelB].total++;
            }

            // Count SecondJudge wins
            if (c.secondJudgeMWinner === c.modelA) {
                stats[c.modelA].secondJudge++;
                stats[c.modelA].total++;
            } else if (c.secondJudgeMWinner === c.modelB) {
                stats[c.modelB].secondJudge++;
                stats[c.modelB].total++;
            }
        });

        return Object.entries(stats)
            .map(([model, s]) => ({ model, ...s }))
            .sort((a, b) => b.total - a.total);
    }, [comparisons]);

    return (
        <div className="space-y-8">
            {/* Win Statistics */}
            <div className="glass-panel border border-border p-6">
                <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-4">Win Statistics</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                    {winStats.slice(0, 8).map((stat, idx) => (
                        <div key={stat.model} className={`p-3 ${idx === 0 ? 'bg-primary/20 border border-primary/30' : 'bg-secondary'}`}>
                            <div className="text-sm font-medium text-foreground truncate" title={stat.model}>{stat.model}</div>
                            <div className="flex items-center gap-2 mt-1">
                                <span className="text-xl font-bold text-neon-green">{stat.total}</span>
                                <span className="text-xs text-muted-foreground">total wins</span>
                            </div>
                            <div className="text-[10px] text-muted-foreground mt-1">
                                A: {stat.mimo} | B: {stat.secondJudge}
                            </div>
                        </div>
                    ))}
                </div>
                {winStats.length > 8 && (
                    <div className="mt-3 text-xs text-muted-foreground">
                        +{winStats.length - 8} more models
                    </div>
                )}
            </div>

            {/* Filters */}
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                    <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Filter by Model:</label>
                    <select
                        value={filterModel}
                        onChange={(e) => setFilterModel(e.target.value)}
                        className="bg-secondary border border-border px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    >
                        <option value="">All Models</option>
                        {allModels.map(model => (
                            <option key={model} value={model}>{model}</option>
                        ))}
                    </select>
                </div>
                <div className="text-xs text-muted-foreground">
                    Showing {filteredComparisons.length} of {comparisons.length} comparisons
                </div>
            </div>

            {/* Comparisons Table */}
            <div className="glass-panel border border-border overflow-x-auto">
                <table className="w-full border-collapse min-w-[800px]">
                    <thead>
                        <tr>
                            <SortHeader label="Model A" sortKey="modelA" currentSort={sortBy} asc={sortAsc} onSort={handleSort} />
                            <SortHeader label="Model B" sortKey="modelB" currentSort={sortBy} asc={sortAsc} onSort={handleSort} />
                            <SortHeader label="Judge A Winner" sortKey="mimoWinner" currentSort={sortBy} asc={sortAsc} onSort={handleSort} />
                            <SortHeader label="Judge B Winner" sortKey="secondJudgeMWinner" currentSort={sortBy} asc={sortAsc} onSort={handleSort} />
                            <th className="bg-card border-b border-border py-3 px-4 text-xs font-bold uppercase tracking-wider text-muted-foreground text-center">
                                Details
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredComparisons.map((comparison, index) => (
                            <ComparisonRow
                                key={`${comparison.modelA}-${comparison.modelB}`}
                                comparison={comparison}
                                isExpanded={expandedIndex === index}
                                onToggle={() => setExpandedIndex(expandedIndex === index ? null : index)}
                            />
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function SortHeader({
    label,
    sortKey,
    currentSort,
    asc,
    onSort
}: {
    label: string;
    sortKey: SortKey;
    currentSort: SortKey;
    asc: boolean;
    onSort: (key: SortKey) => void;
}) {
    const isActive = currentSort === sortKey;

    return (
        <th
            onClick={() => onSort(sortKey)}
            className="cursor-pointer select-none bg-card hover:bg-card/80 transition-colors py-3 px-4 text-left text-xs font-bold uppercase tracking-wider text-muted-foreground border-b border-border"
        >
            <span className="flex items-center gap-2">
                {label}
                <span className={`transition-opacity ${isActive ? 'opacity-100 text-primary' : 'opacity-30'}`}>
                    {isActive ? (asc ? '^' : 'v') : 'v'}
                </span>
            </span>
        </th>
    );
}

function ComparisonRow({
    comparison,
    isExpanded,
    onToggle
}: {
    comparison: PairwiseComparison;
    isExpanded: boolean;
    onToggle: () => void;
}) {
    const mimoAgrees = comparison.mimoWinner === comparison.secondJudgeMWinner;

    return (
        <>
            <tr className="border-b border-border/50 hover:bg-card/30 transition-colors">
                <td className="py-3 px-4 text-sm text-foreground">{comparison.modelA}</td>
                <td className="py-3 px-4 text-sm text-foreground">{comparison.modelB}</td>
                <td className="py-3 px-4">
                    <WinnerBadge
                        winner={comparison.mimoWinner}
                        modelA={comparison.modelA}
                        modelB={comparison.modelB}
                    />
                </td>
                <td className="py-3 px-4">
                    <WinnerBadge
                        winner={comparison.secondJudgeMWinner}
                        modelA={comparison.modelA}
                        modelB={comparison.modelB}
                    />
                </td>
                <td className="py-3 px-4 text-center">
                    <button
                        onClick={onToggle}
                        className="text-xs text-muted-foreground hover:text-primary transition-colors"
                    >
                        {isExpanded ? '[-] Hide' : '[+] View'}
                    </button>
                    {!mimoAgrees && (
                        <span className="ml-2 text-[10px] text-neon-orange" title="Judges disagree">!</span>
                    )}
                </td>
            </tr>
            {isExpanded && (
                <tr className="bg-card/20">
                    <td colSpan={5} className="p-4">
                        <div className="grid md:grid-cols-2 gap-4">
                            {comparison.mimoReasoning && (
                                <ReasoningBlock
                                    judge="Judge A (Reasoning)"
                                    winner={comparison.mimoWinner}
                                    reasoning={comparison.mimoReasoning}
                                />
                            )}
                            {comparison.secondJudgeMReasoning && (
                                <ReasoningBlock
                                    judge="Judge B (Fast)"
                                    winner={comparison.secondJudgeMWinner}
                                    reasoning={comparison.secondJudgeMReasoning}
                                />
                            )}
                        </div>
                    </td>
                </tr>
            )}
        </>
    );
}

function WinnerBadge({ winner, modelA, modelB }: { winner?: string; modelA: string; modelB: string }) {
    if (!winner) return <span className="text-xs text-muted-foreground">-</span>;

    const isA = winner === modelA;
    const isB = winner === modelB;

    return (
        <span className={`inline-flex px-2 py-1 text-xs font-medium ${isA ? 'bg-neon-blue/20 text-neon-blue border border-neon-blue/30' :
            isB ? 'bg-neon-purple/20 text-neon-purple border border-neon-purple/30' :
                'bg-secondary text-muted-foreground'
            }`}>
            {winner === modelA ? 'A' : winner === modelB ? 'B' : winner}
        </span>
    );
}

function ReasoningBlock({ judge, winner, reasoning }: { judge: string; winner?: string; reasoning: string }) {
    const [isExpanded, setIsExpanded] = useState(false);
    const previewLength = 300;
    const needsExpand = reasoning.length > previewLength;

    return (
        <div className="p-4 bg-secondary border border-border">
            <div className="flex items-center justify-between mb-2">
                <h5 className="text-xs font-mono uppercase tracking-wider text-muted-foreground">{judge}</h5>
                {winner && (
                    <span className="text-xs text-neon-green">Winner: {winner}</span>
                )}
            </div>
            <div className="text-sm leading-relaxed max-h-96 overflow-y-auto">
                <MarkdownRenderer
                    content={isExpanded || !needsExpand ? reasoning : `${reasoning.slice(0, previewLength)}...`}
                />
            </div>
            {needsExpand && (
                <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="mt-2 text-xs text-primary hover:underline"
                >
                    {isExpanded ? 'Show less' : 'Read more'}
                </button>
            )}
        </div>
    );
}
