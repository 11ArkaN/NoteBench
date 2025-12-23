'use client';

import React from 'react';

interface ComparativeAnalysisProps {
    analysis: string;
}

interface PairwiseResult {
    modelA: string;
    modelB: string;
    mimoWinner: string;
    mistralWinner?: string;
    secondJudgeMWinner?: string; // New field name
}

interface ModelStats {
    name: string;
    wins: number;
    draws: number;
    losses: number;
    points: number; // 2 for win, 1 for draw
}

// Helper to get the second judge winner (supports both old and new field names)
function getSecondJudgeWinner(match: PairwiseResult): string {
    return match.secondJudgeMWinner || match.mistralWinner || match.modelA;
}

function parseAnalysis(analysis: string): PairwiseResult[] {
    const results: PairwiseResult[] = [];
    // Match both old "Mistral Winner" and new "Nemotron Winner" column headers
    const tableMatch = analysis.match(/\| Match \| MiMo Winner \| (?:Mistral|Nemotron) Winner \|[\s\S]*?(?=\n\n|$)/);

    if (tableMatch) {
        const lines = tableMatch[0].split('\n').slice(2);
        for (const line of lines) {
            if (line.startsWith('|') && line.includes(' vs ')) {
                const parts = line.split('|').map(p => p.trim()).filter(Boolean);
                if (parts.length === 3) {
                    const [modelA, modelB] = parts[0].split(' vs ').map(s => s.trim());
                    // Handle "undefined" string as actual model fallback
                    const secondWinner = parts[2] === 'undefined' ? modelA : parts[2];
                    results.push({
                        modelA,
                        modelB,
                        mimoWinner: parts[1],
                        secondJudgeMWinner: secondWinner
                    });
                }
            }
        }
    }
    return results;
}

export function ComparativeAnalysis({ analysis }: ComparativeAnalysisProps) {
    const pairwise = parseAnalysis(analysis);

    // Get unique models
    const modelsSet = new Set<string>();
    pairwise.forEach(p => {
        modelsSet.add(p.modelA);
        modelsSet.add(p.modelB);
    });
    const models = Array.from(modelsSet).sort();

    // Calculate Matrix and Stats
    const matrix: Record<string, Record<string, 'win' | 'loss' | 'draw' | null>> = {};
    const stats: Record<string, ModelStats> = {};

    models.forEach(m => {
        matrix[m] = {};
        stats[m] = { name: m, wins: 0, draws: 0, losses: 0, points: 0 };
        models.forEach(opponent => {
            matrix[m][opponent] = null;
        });
    });

    pairwise.forEach(match => {
        const { modelA, modelB, mimoWinner } = match;
        const secondWinner = getSecondJudgeWinner(match);

        // Count votes for A
        let votesA = 0;
        if (mimoWinner === modelA) votesA++;
        if (secondWinner === modelA) votesA++;

        // Determine result for A
        let resultA: 'win' | 'loss' | 'draw';
        if (votesA === 2) resultA = 'win';
        else if (votesA === 1) resultA = 'draw';
        else resultA = 'loss';

        // Mirror result for B
        const resultB = resultA === 'win' ? 'loss' : (resultA === 'loss' ? 'win' : 'draw');

        // Update Matrix
        matrix[modelA][modelB] = resultA;
        matrix[modelB][modelA] = resultB;

        // Update Stats
        if (resultA === 'win') { stats[modelA].wins++; stats[modelA].points += 3; }
        else if (resultA === 'draw') { stats[modelA].draws++; stats[modelA].points += 1; }
        else { stats[modelA].losses++; }

        if (resultB === 'win') { stats[modelB].wins++; stats[modelB].points += 3; }
        else if (resultB === 'draw') { stats[modelB].draws++; stats[modelB].points += 1; }
        else { stats[modelB].losses++; }
    });

    const sortedStats = Object.values(stats).sort((a, b) => b.points - a.points);

    return (
        <div className="space-y-12">
            {/* 1. League Table */}
            <div className="space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground border-b border-border pb-2">
                    League Standings
                </h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-border text-xs uppercase tracking-wider text-muted-foreground text-left">
                                <th className="py-3 pl-4">Rank</th>
                                <th className="py-3">Model</th>
                                <th className="py-3 text-center">Points</th>
                                <th className="py-3 text-center text-emerald-500">W</th>
                                <th className="py-3 text-center text-yellow-500">D</th>
                                <th className="py-3 text-center text-red-500">L</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {sortedStats.map((stat, i) => (
                                <tr key={stat.name} className="hover:bg-card/50 transition-colors">
                                    <td className="py-3 pl-4 font-mono text-muted-foreground">#{i + 1}</td>
                                    <td className="py-3 font-medium text-foreground">{stat.name}</td>
                                    <td className="py-3 text-center font-bold font-mono">{stat.points}</td>
                                    <td className="py-3 text-center text-emerald-500 font-mono opacity-80">{stat.wins}</td>
                                    <td className="py-3 text-center text-yellow-500 font-mono opacity-80">{stat.draws}</td>
                                    <td className="py-3 text-center text-red-500 font-mono opacity-80">{stat.losses}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                    * Win = 3 pts (unanimous 2-0), Draw = 1 pt (split 1-1), Loss = 0 pts.
                </p>
            </div>

            {/* 2. Pairwise Matrix */}
            <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-border pb-2">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
                        Head-to-Head Matrix
                    </h3>
                    <div className="flex gap-4 text-xs font-mono uppercase">
                        <span className="flex items-center gap-1"><span className="w-3 h-3 bg-emerald-500/30 border border-emerald-500"></span> Win</span>
                        <span className="flex items-center gap-1"><span className="w-3 h-3 bg-yellow-500/30 border border-yellow-500"></span> Draw</span>
                        <span className="flex items-center gap-1"><span className="w-3 h-3 bg-red-500/30 border border-red-500"></span> Loss</span>
                    </div>
                </div>

                <div className="overflow-hidden pt-16 pb-2">
                    {/* Auto-fitting table - uses max-width to prevent overflow */}
                    <div className="w-full">
                        <table className="w-full text-xs border-collapse table-fixed">
                            <thead>
                                <tr>
                                    <th className="p-1 w-[12%]"></th>
                                    {sortedStats.map(col => (
                                        <th key={col.name} className="p-0.5 w-[7.3%] text-left align-bottom h-24" title={col.name}>
                                            <div
                                                className="font-mono text-[10px] text-muted-foreground whitespace-nowrap overflow-hidden text-ellipsis"
                                                style={{
                                                    transform: 'rotate(-45deg)',
                                                    transformOrigin: 'left bottom',
                                                    maxWidth: '80px'
                                                }}
                                            >
                                                {col.name}
                                            </div>
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {sortedStats.map(row => (
                                    <tr key={row.name}>
                                        <td className="p-1 font-medium text-right text-muted-foreground hover:text-foreground transition-colors text-[10px] overflow-hidden text-ellipsis whitespace-nowrap">
                                            {row.name}
                                        </td>
                                        {sortedStats.map(col => {
                                            if (row.name === col.name) {
                                                return <td key={col.name} className="p-0.5 bg-card/30 border border-border/50"></td>;
                                            }

                                            const result = matrix[row.name][col.name];
                                            let bgClass = 'bg-card';
                                            let borderClass = 'border-border';
                                            let text = '-';

                                            if (result === 'win') {
                                                bgClass = 'bg-emerald-500/30 hover:bg-emerald-500/40';
                                                borderClass = 'border-emerald-500/50';
                                                text = 'W';
                                            } else if (result === 'draw') {
                                                bgClass = 'bg-yellow-500/20 hover:bg-yellow-500/30';
                                                borderClass = 'border-yellow-500/50';
                                                text = 'D';
                                            } else if (result === 'loss') {
                                                bgClass = 'bg-red-500/20 hover:bg-red-500/30';
                                                borderClass = 'border-red-500/40';
                                                text = 'L';
                                            }

                                            return (
                                                <td key={col.name} className="p-0.5">
                                                    <div
                                                        className={`w-full aspect-square flex items-center justify-center font-bold text-[9px] ${bgClass} border ${borderClass} transition-colors cursor-help group relative`}
                                                    >
                                                        {text}
                                                        {/* Tooltip */}
                                                        <div className="absolute bottom-full right-0 mb-2 hidden group-hover:block w-48 bg-background border border-border p-2 z-[9999] shadow-xl pointer-events-none whitespace-normal">
                                                            <div className="text-left text-xs">
                                                                <div className="text-foreground font-bold mb-1">{result?.toUpperCase()} vs</div>
                                                                <div className="text-muted-foreground break-words">{col.name}</div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </td>
                                            );
                                        })}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
