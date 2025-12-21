'use client';

import { useState } from 'react';
import type { ModelResult } from '@/lib/types';

interface LeaderboardProps {
    models: ModelResult[];
}

type SortKey = 'overall' | 'tokens' | 'length' | 'quality' | 'formatting' | 'latex' | 'listPenalty';

export function Leaderboard({ models }: LeaderboardProps) {
    const [sortBy, setSortBy] = useState<SortKey>('overall');
    const [sortDesc, setSortDesc] = useState(true);

    const handleSort = (key: SortKey) => {
        if (sortBy === key) {
            setSortDesc(!sortDesc);
        } else {
            setSortBy(key);
            setSortDesc(true);
        }
    };

    const sortedModels = [...models].sort((a, b) => {
        let aVal = 0, bVal = 0;

        switch (sortBy) {
            case 'overall':
                aVal = a.finalScores?.overall || 0;
                bVal = b.finalScores?.overall || 0;
                break;
            case 'tokens':
                aVal = a.averageTokenCount || 0;
                bVal = b.averageTokenCount || 0;
                break;
            case 'length':
                aVal = a.finalScores?.length || 0;
                bVal = b.finalScores?.length || 0;
                break;
            case 'quality':
                aVal = a.finalScores?.quality || 0;
                bVal = b.finalScores?.quality || 0;
                break;
            case 'formatting':
                aVal = a.finalScores?.formatting || 0;
                bVal = b.finalScores?.formatting || 0;
                break;
            case 'latex':
                aVal = a.finalScores?.latex || 0;
                bVal = b.finalScores?.latex || 0;
                break;
            case 'listPenalty':
                aVal = a.finalScores?.listPenalty || 0;
                bVal = b.finalScores?.listPenalty || 0;
                break;
        }

        return sortDesc ? bVal - aVal : aVal - bVal;
    });

    const SortHeader = ({ label, sortKey, width }: { label: string; sortKey: SortKey; width?: string }) => (
        <th
            onClick={() => handleSort(sortKey)}
            className="cursor-pointer select-none bg-card hover:bg-card/80 transition-colors py-3 px-4 text-left text-xs font-bold uppercase tracking-wider text-muted-foreground border-b border-border"
            style={{ width }}
        >
            <span className="flex items-center gap-2">
                {label}
                <span className={`transition-opacity ${sortBy === sortKey ? 'opacity-100 text-primary' : 'opacity-30'}`}>
                    {sortBy === sortKey ? (sortDesc ? '↓' : '↑') : '↓'}
                </span>
            </span>
        </th>
    );

    return (
        <div className="glass-panel border border-border overflow-x-auto">
            <table className="w-full border-collapse">
                <thead>
                    <tr>
                        <th className="w-16 bg-card border-b border-border py-3 px-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">Rank</th>
                        <th className="bg-card border-b border-border py-3 px-4 text-left text-xs font-bold uppercase tracking-wider text-muted-foreground">Model</th>
                        <SortHeader label="Tokens" sortKey="tokens" width="120px" />
                        <SortHeader label="Length" sortKey="length" width="100px" />
                        <SortHeader label="Quality" sortKey="quality" width="100px" />
                        <SortHeader label="Format" sortKey="formatting" width="100px" />
                        <SortHeader label="LaTeX" sortKey="latex" width="100px" />
                        <SortHeader label="Lists" sortKey="listPenalty" width="100px" />
                        <SortHeader label="Overall" sortKey="overall" width="100px" />
                    </tr>
                </thead>
                <tbody>
                    {sortedModels.map((model, index) => (
                        <tr key={model.modelName} className="border-b border-border/50 hover:bg-card/30 transition-colors group">
                            <td className="py-4 px-4 text-center">
                                <span className={`
                                    inline-flex items-center justify-center w-8 h-8 text-sm font-bold
                                    ${index === 0 ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'}
                                `}>
                                    {index + 1}
                                </span>
                            </td>
                            <td className="py-4 px-4 font-medium text-foreground group-hover:text-primary transition-colors">
                                {model.modelName}
                            </td>
                            <td className="py-4 px-4">
                                <span className="font-bold font-mono text-neon-orange">
                                    {Math.round(model.averageTokenCount || 0).toLocaleString('en-US')}
                                </span>
                            </td>
                            <td className="py-4 px-4"><ScoreCell value={model.finalScores?.length || 0} /></td>
                            <td className="py-4 px-4"><ScoreCell value={model.finalScores?.quality || 0} /></td>
                            <td className="py-4 px-4"><ScoreCell value={model.finalScores?.formatting || 0} /></td>
                            <td className="py-4 px-4">
                                {(model.finalScores?.latex || 0) <= 1
                                    ? <span className="text-xs font-mono text-muted-foreground">N/A</span>
                                    : <ScoreCell value={model.finalScores?.latex || 0} />
                                }
                            </td>
                            <td className="py-4 px-4"><ScoreCell value={model.finalScores?.listPenalty || 0} /></td>
                            <td className="py-4 px-4">
                                <span className={`
                                    font-bold text-lg
                                    ${(model.finalScores?.overall || 0) >= 70 ? 'text-neon-green' : 'text-foreground'}
                                `}>
                                    {(model.finalScores?.overall || 0).toFixed(1)}
                                </span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

function ScoreCell({ value }: { value: number }) {
    const getColorClass = (v: number) => {
        if (v >= 80) return 'bg-neon-green';
        if (v >= 60) return 'bg-neon-yellow';
        if (v >= 40) return 'bg-neon-orange';
        return 'bg-destructive';
    };

    return (
        <div className="flex items-center gap-3">
            <div className="h-1.5 w-12 bg-secondary relative overflow-hidden">
                <div
                    className={`h-full ${getColorClass(value)}`}
                    style={{ width: `${value}%` }}
                />
            </div>
            <span className="text-xs font-mono text-muted-foreground min-w-[24px]">
                {value.toFixed(0)}
            </span>
        </div>
    );
}
