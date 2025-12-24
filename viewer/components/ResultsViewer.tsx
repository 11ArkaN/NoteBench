'use client';

import { useState } from 'react';
import type { BenchmarkResult } from '@/lib/types';
import { BenchmarkHeader } from './BenchmarkHeader';
import { ModelNav } from './ModelNav';
import { ModelDetail } from './ModelDetail';
import { PairwiseComparisons } from './PairwiseComparisons';
import { ComparativeAnalysis } from './ComparativeAnalysis';

interface ResultsViewerProps {
    benchmark: BenchmarkResult;
}

type ViewSection = 'models' | 'comparisons' | 'analysis';

export function ResultsViewer({ benchmark }: ResultsViewerProps) {
    const [activeSection, setActiveSection] = useState<ViewSection>('models');
    const [activeModel, setActiveModel] = useState<string | null>(null);

    const filteredModels = activeModel
        ? benchmark.models.filter(m => m.modelName === activeModel)
        : benchmark.models;

    return (
        <div className="space-y-8">
            {/* Header */}
            <BenchmarkHeader benchmark={benchmark} />

            {/* Section Tabs */}
            <div className="flex items-center gap-2 border-b border-border">
                <TabButton
                    label="Models & Runs"
                    badge={benchmark.models.length.toString()}
                    isActive={activeSection === 'models'}
                    onClick={() => setActiveSection('models')}
                />
                {benchmark.pairwiseComparisons && benchmark.pairwiseComparisons.length > 0 && (
                    <TabButton
                        label="Pairwise Comparisons"
                        badge={benchmark.pairwiseComparisons.length.toString()}
                        isActive={activeSection === 'comparisons'}
                        onClick={() => setActiveSection('comparisons')}
                    />
                )}
                {benchmark.comparativeAnalysis && (
                    <TabButton
                        label="Analysis Summary"
                        isActive={activeSection === 'analysis'}
                        onClick={() => setActiveSection('analysis')}
                    />
                )}
            </div>

            {/* Content */}
            {activeSection === 'models' && (
                <div className="flex gap-6">
                    {/* Sidebar - narrower */}
                    <div className="w-56 shrink-0 hidden xl:block">
                        <ModelNav
                            models={benchmark.models}
                            activeModel={activeModel}
                            onModelSelect={setActiveModel}
                        />
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 min-w-0 space-y-6">
                        {/* Mobile Model Selector */}
                        <div className="xl:hidden">
                            <select
                                value={activeModel || ''}
                                onChange={(e) => setActiveModel(e.target.value || null)}
                                className="w-full bg-secondary border border-border px-4 py-3 text-foreground"
                            >
                                <option value="">All Models ({benchmark.models.length})</option>
                                {benchmark.models.map(m => (
                                    <option key={m.modelName} value={m.modelName}>
                                        {m.modelName} - Score: {(m.finalScores?.overall || 0).toFixed(1)}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Model Cards */}
                        {filteredModels.map((model, index) => (
                            <ModelDetail
                                key={model.modelName}
                                model={model}
                                defaultExpanded={filteredModels.length === 1 || index === 0}
                            />
                        ))}
                    </div>
                </div>
            )}

            {activeSection === 'comparisons' && benchmark.pairwiseComparisons && (
                <PairwiseComparisons comparisons={benchmark.pairwiseComparisons} />
            )}

            {activeSection === 'analysis' && benchmark.comparativeAnalysis && (
                <ComparativeAnalysis analysis={benchmark.comparativeAnalysis} />
            )}
        </div>
    );
}

function TabButton({
    label,
    badge,
    isActive,
    onClick
}: {
    label: string;
    badge?: string;
    isActive: boolean;
    onClick: () => void;
}) {
    return (
        <button
            onClick={onClick}
            className={`px-4 py-3 text-sm font-medium transition-colors border-b-2 -mb-px ${isActive
                ? 'border-primary text-foreground'
                : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
        >
            {label}
            {badge && (
                <span className={`ml-2 px-1.5 py-0.5 text-[10px] font-bold ${isActive ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground'
                    }`}>
                    {badge}
                </span>
            )}
        </button>
    );
}
