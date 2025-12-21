'use client';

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

// HSL to Hex approximate conversion for ChartJS internal usage where CSS variables might be tricky
// But we can mostly use the hex codes we defined in CSS for consistency
const COLORS = {
    primary: '#8b5cf6', // Vibrant Purple
    secondary: '#f97316', // Neon Orange
    tertiary: '#10b981', // Neon Green
    quaternary: '#06b6d4', // Neon Cyan
    quinary: '#eab308', // Neon Yellow
    senary: '#ec4899', // Neon Pink
};

const MODEL_COLORS = Object.values(COLORS);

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

    const data = {
        labels: sortedModels.map((m) => m.modelName),
        datasets: [
            {
                label: 'Average Token Count',
                data: sortedModels.map((m) => m.averageTokenCount || 0),
                backgroundColor: sortedModels.map((_, i) => MODEL_COLORS[i % MODEL_COLORS.length]),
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

    const data = {
        labels: sortedModels.map((m) => m.modelName),
        datasets: [
            {
                label: 'Overall Score',
                data: sortedModels.map((m) => m.finalScores?.overall || 0),
                backgroundColor: sortedModels.map((_, i) => MODEL_COLORS[i % MODEL_COLORS.length]),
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
                min: 0,
                max: 100,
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

export function RadarComparisonChart({ models }: ChartProps) {
    const data = {
        labels: ['Length', 'Quality', 'Format', 'LaTeX', 'No Lists'],
        datasets: models.map((model, i) => ({
            label: model.modelName,
            data: [
                model.finalScores?.length || 0,
                model.finalScores?.quality || 0,
                model.finalScores?.formatting || 0,
                model.finalScores?.latex || 0,
                model.finalScores?.listPenalty || 0,
            ],
            backgroundColor: `${MODEL_COLORS[i % MODEL_COLORS.length]}20`, // Transparent fill
            borderColor: MODEL_COLORS[i % MODEL_COLORS.length],
            borderWidth: 2,
            pointBackgroundColor: MODEL_COLORS[i % MODEL_COLORS.length],
            pointBorderColor: '#18181b', // Match surface color
            pointBorderWidth: 2,
            pointRadius: 4,
            pointHoverRadius: 6,
            pointStyle: 'rect', // STRICT SQUARE POINTS
        })),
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
                    pointStyle: 'rect', // SQUARE LEGEND ITEMS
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
                    font: { family: 'var(--font-geist-mono)', size: 11, weight: 600 }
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
        <div style={{ height: 400 }}>
            <Radar data={data} options={options} />
        </div>
    );
}
