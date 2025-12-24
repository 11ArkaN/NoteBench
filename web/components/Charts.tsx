'use client';

import React from 'react';

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    ArcElement,
} from 'chart.js';
import { Bar, Radar } from 'react-chartjs-2';
import type { ModelResult } from '@/lib/types';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    ArcElement
);

// Dynamic color generation using HSL for unlimited distinct colors
// Uses golden ratio for optimal hue distribution
function hslToHex(h: number, s: number, l: number): string {
    s /= 100;
    l /= 100;
    const a = s * Math.min(l, 1 - l);
    const f = (n: number) => {
        const k = (n + h / 30) % 12;
        const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
        return Math.round(255 * color).toString(16).padStart(2, '0');
    };
    return `#${f(0)}${f(8)}${f(4)}`;
}

// Generate an array of visually distinct colors based on count
// Uses golden ratio (0.618...) to distribute hues evenly around the color wheel
function generateDistinctColors(count: number): string[] {
    const colors: string[] = [];
    const goldenRatioConjugate = 0.618033988749895;

    // Start with a vibrant purple hue (similar to our primary color)
    let hue = 270;

    for (let i = 0; i < count; i++) {
        // Use alternating saturation and lightness for more variety
        const saturation = 70 + (i % 3) * 10; // 70%, 80%, 90%
        const lightness = 55 + (i % 2) * 10;  // 55%, 65%

        colors.push(hslToHex(hue % 360, saturation, lightness));

        // Use golden ratio to get next hue for optimal distribution
        hue += 360 * goldenRatioConjugate;
    }

    return colors;
}

// Cache for generated colors to avoid regenerating on every render
const colorCache = new Map<number, string[]>();

function getModelColors(modelCount: number): string[] {
    if (!colorCache.has(modelCount)) {
        colorCache.set(modelCount, generateDistinctColors(modelCount));
    }
    return colorCache.get(modelCount)!;
}

// Create a color map for models - ensures same model always gets same color across all charts
function buildModelColorMap(models: { modelName: string }[]): Map<string, string> {
    const colors = getModelColors(models.length);
    const colorMap = new Map<string, string>();
    models.forEach((model, i) => {
        colorMap.set(model.modelName, colors[i]);
    });
    return colorMap;
}

// Common Chart Options ensuring square aesthetics
const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: { display: false },
        title: { display: false },
        tooltip: {
            backgroundColor: 'rgba(24, 24, 27, 0.9)', // card background (zinc-900)
            titleColor: '#fafafa', // foreground
            bodyColor: '#a1a1aa', // muted-foreground
            borderColor: '#3f3f46', // border
            borderWidth: 1,
            padding: 12,
            displayColors: false,
            cornerRadius: 0, // STRICT SQUARE
            titleFont: {
                family: 'var(--font-geist-sans)',
            },
            bodyFont: {
                family: 'var(--font-geist-sans)',
            }
        },
    },
};

interface ChartProps {
    models: ModelResult[];
}

export function TokenCountChart({ models }: ChartProps) {
    const sortedModels = [...models].sort(
        (a, b) => (b.averageTokenCount || 0) - (a.averageTokenCount || 0)
    );

    // Use original models order for consistent colors across all charts
    const colorMap = buildModelColorMap(models);

    const data = {
        labels: sortedModels.map((m) => m.modelName),
        datasets: [
            {
                label: 'Average Token Count',
                data: sortedModels.map((m) => m.averageTokenCount || 0),
                backgroundColor: sortedModels.map((m) => colorMap.get(m.modelName)!),
                borderColor: 'transparent',
                borderWidth: 0,
                barThickness: 32,
                borderRadius: 0, // STRICT SQUARE
            },
        ],
    };

    const options = {
        ...commonOptions,
        indexAxis: 'y' as const,
        scales: {
            x: {
                grid: { color: '#27272a', drawBorder: false },
                ticks: { color: '#a1a1aa', font: { family: 'var(--font-geist-mono)', size: 11 } },
                border: { display: false },
            },
            y: {
                grid: { display: false },
                ticks: { color: '#fafafa', font: { family: 'var(--font-geist-sans)', size: 12, weight: 600 } },
                border: { display: false },
            },
        },
    };

    return (
        <div style={{ height: Math.max(180, models.length * 60) }}>
            <Bar data={data} options={options} />
        </div>
    );
}

export function OverallScoreChart({ models }: ChartProps) {
    const sortedModels = [...models].sort(
        (a, b) => (b.finalScores?.overall || 0) - (a.finalScores?.overall || 0)
    );

    const scores = sortedModels.map(m => m.finalScores?.overall || 0);
    const minScore = Math.min(...scores);
    const maxScore = Math.max(...scores);

    // Dynamic range with 10% padding
    const range = maxScore - minScore;
    const padding = Math.max(5, range * 0.2);
    const yMin = Math.max(0, Math.floor(minScore - padding));
    const yMax = Math.min(100, Math.ceil(maxScore + padding));

    // Use original models order for consistent colors across all charts
    const colorMap = buildModelColorMap(models);

    const data = {
        labels: sortedModels.map((m) => m.modelName),
        datasets: [
            {
                label: 'Overall Score',
                data: scores,
                backgroundColor: sortedModels.map((m) => colorMap.get(m.modelName)!),
                borderColor: 'transparent',
                borderWidth: 0,
                borderRadius: 0,
                maxBarThickness: 80,
            },
        ],
    };

    const options = {
        ...commonOptions,
        indexAxis: 'x' as const,
        plugins: {
            ...commonOptions.plugins,
            datalabels: {
                display: true,
                color: '#fafafa',
                anchor: 'end' as const,
                align: 'top' as const,
                font: {
                    family: 'var(--font-geist-mono)',
                    size: 12,
                    weight: 'bold' as const,
                },
                formatter: (value: number) => value.toFixed(1),
            },
        },
        scales: {
            y: {
                min: yMin,
                max: yMax,
                grid: { color: '#27272a', drawBorder: false },
                ticks: {
                    color: '#a1a1aa',
                    font: { family: 'var(--font-geist-mono)', size: 21 },
                    stepSize: Math.ceil(range / 5),
                },
                border: { display: false },
            },
            x: {
                grid: { display: false },
                ticks: { color: '#fafafa', font: { family: 'var(--font-geist-sans)', size: 11, weight: 600 as const } },
                border: { display: false },
            },
        },
    };

    return (
        <div style={{ height: 550 }}>
            <Bar data={data} options={options} />
        </div>
    );
}

export function RadarComparisonChart({ models }: ChartProps) {
    const [visibleModels, setVisibleModels] = React.useState<Set<string>>(
        new Set(models.map(m => m.modelName))
    );
    const [dropdownOpen, setDropdownOpen] = React.useState(false);

    const toggleModel = (modelName: string) => {
        setVisibleModels(prev => {
            const next = new Set(prev);
            if (next.has(modelName)) {
                next.delete(modelName);
            } else {
                next.add(modelName);
            }
            return next;
        });
    };

    const filteredModels = models.filter(m => visibleModels.has(m.modelName));
    // Use original models order for consistent colors across all charts
    const colorMap = buildModelColorMap(models);

    const data = {
        labels: ['Length', 'Quality', 'Format', 'LaTeX', 'No Lists'],
        datasets: filteredModels.map((model) => {
            const color = colorMap.get(model.modelName)!;
            return {
                label: model.modelName,
                data: [
                    model.finalScores?.length || 0,
                    model.finalScores?.quality || 0,
                    model.finalScores?.formatting || 0,
                    model.finalScores?.latex || 0,
                    model.finalScores?.listPenalty || 0,
                ],
                backgroundColor: `${color}20`,
                borderColor: color,
                borderWidth: 2,
                pointBackgroundColor: color,
                pointBorderColor: '#18181b',
                pointBorderWidth: 2,
                pointRadius: 4,
                pointHoverRadius: 6,
                pointStyle: 'rect' as const,
            };
        }),
    };

    const options = {
        ...commonOptions,
        plugins: {
            ...commonOptions.plugins,
            legend: {
                display: true,
                position: 'bottom' as const,
                labels: {
                    color: '#a1a1aa',
                    font: { family: 'var(--font-geist-sans)', size: 11 },
                    padding: 20,
                    usePointStyle: true,
                    pointStyle: 'rect' as const,
                },
            },
        },
        scales: {
            r: {
                min: 0,
                max: 100,
                grid: { color: '#27272a' },
                angleLines: { color: '#27272a' },
                pointLabels: {
                    color: '#a1a1aa',
                    font: { family: 'var(--font-geist-mono)', size: 11, weight: 600 as const }
                },
                ticks: {
                    color: '#71717a',
                    backdropColor: 'transparent',
                    font: { size: 10 },
                    stepSize: 25,
                },
            },
        },
    };

    return (
        <div>
            {/* Model Toggle Dropdown */}
            <div className="relative mb-4">
                <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="flex items-center gap-2 px-4 py-2 bg-card border border-border text-sm font-medium hover:bg-card/80 transition-colors"
                >
                    <span>Toggle Models ({visibleModels.size}/{models.length})</span>
                    <svg className={`w-4 h-4 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="square" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                </button>
                {dropdownOpen && (
                    <div className="absolute z-10 mt-1 w-full max-w-sm bg-card border border-border shadow-lg">
                        {models.map((model, i) => (
                            <label
                                key={model.modelName}
                                className="flex items-center gap-3 px-4 py-2 hover:bg-card/80 cursor-pointer transition-colors"
                            >
                                <input
                                    type="checkbox"
                                    checked={visibleModels.has(model.modelName)}
                                    onChange={() => toggleModel(model.modelName)}
                                    className="w-4 h-4 accent-primary"
                                />
                                <span
                                    className="w-3 h-3"
                                    style={{ backgroundColor: colorMap.get(model.modelName) }}
                                />
                                <span className="text-sm">{model.modelName}</span>
                            </label>
                        ))}
                    </div>
                )}
            </div>
            <div style={{ height: 800 }}>
                <Radar data={data} options={options} />
            </div>
        </div>
    );
}
