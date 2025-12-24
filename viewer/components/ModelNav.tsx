'use client';

import type { ModelResult } from '@/lib/types';

interface ModelNavProps {
    models: ModelResult[];
    activeModel: string | null;
    onModelSelect: (modelName: string | null) => void;
}

export function ModelNav({ models, activeModel, onModelSelect }: ModelNavProps) {
    // Sort by overall score
    const sortedModels = [...models].sort((a, b) =>
        (b.finalScores?.overall || 0) - (a.finalScores?.overall || 0)
    );

    return (
        <div className="glass-panel border border-border p-4 sticky top-20">
            <div className="mb-4">
                <h3 className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Models</h3>
                <p className="text-[10px] text-muted-foreground mt-1">Sorted by overall score</p>
            </div>

            <div className="relative">
                <div className="space-y-1 max-h-[60vh] overflow-y-auto scrollbar-hidden">
                    <button
                        onClick={() => onModelSelect(null)}
                        className={`w-full text-left px-3 py-2 text-sm transition-colors ${activeModel === null
                            ? 'bg-primary text-primary-foreground'
                            : 'text-muted-foreground hover:text-foreground hover:bg-card/50'
                            }`}
                    >
                        All Models
                    </button>

                    {sortedModels.map((model, index) => (
                        <button
                            key={model.modelName}
                            onClick={() => onModelSelect(model.modelName)}
                            className={`w-full text-left px-3 py-2 transition-colors ${activeModel === model.modelName
                                ? 'bg-primary text-primary-foreground'
                                : 'text-muted-foreground hover:text-foreground hover:bg-card/50'
                                }`}
                        >
                            <div className="flex items-center gap-2">
                                <span className={`w-5 h-5 flex items-center justify-center text-[10px] font-bold ${index === 0 ? 'bg-neon-green text-background' : 'bg-secondary text-foreground'
                                    }`}>
                                    {index + 1}
                                </span>
                                <span className="text-sm truncate flex-1" title={model.modelName}>
                                    {model.modelName}
                                </span>
                            </div>
                            <div className="flex items-center justify-between mt-1 ml-7">
                                <span className="text-[10px] font-mono text-muted-foreground">
                                    {Math.round(model.averageTokenCount || 0)} tokens
                                </span>
                                <span className={`text-xs font-bold ${activeModel === model.modelName ? 'text-primary-foreground' : 'text-neon-green'
                                    }`}>
                                    {(model.finalScores?.overall || 0).toFixed(1)}
                                </span>
                            </div>
                        </button>
                    ))}
                </div>
                {/* Fade gradient at bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-card to-transparent pointer-events-none"></div>
            </div>
        </div>
    );
}
