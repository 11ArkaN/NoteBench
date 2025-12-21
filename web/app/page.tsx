import fs from 'fs/promises';
import path from 'path';
import type { BenchmarkResult } from '@/lib/types';
import { recalculateWithTokenMultiplier } from '@/lib/score-utils';
import { Leaderboard } from '@/components/Leaderboard';
import { TokenCountChart, OverallScoreChart, RadarComparisonChart } from '@/components/Charts';
import { ComparativeAnalysis } from '@/components/ComparativeAnalysis';

async function getBenchmarkData(): Promise<BenchmarkResult | null> {
  try {
    const dataDir = path.join(process.cwd(), 'public', 'data');
    const files = await fs.readdir(dataDir);
    const jsonFiles = files.filter(f => f.endsWith('.json'));

    if (jsonFiles.length === 0) return null;

    const latestFile = jsonFiles.sort().reverse()[0];
    const content = await fs.readFile(path.join(dataDir, latestFile), 'utf-8');
    const data = JSON.parse(content) as BenchmarkResult;

    // Recalculate scores with token-based multiplier
    data.models = recalculateWithTokenMultiplier(data.models);

    return data;
  } catch {
    return null;
  }
}

export default async function Home() {
  const benchmark = await getBenchmarkData();

  return (
    <div className="space-y-16">
      <header className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="h-1 w-12 bg-primary" />
          <p className="font-mono text-sm uppercase tracking-[0.2em] text-muted-foreground">AI Model Evaluation</p>
        </div>
        <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tighter text-foreground uppercase">
          Lecture Notes <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Benchmark</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl border-l-2 border-border pl-6 py-2">
          Comprehensive analysis of AI models generating detailed lecture notes in Polish.
        </p>
      </header>

      {benchmark ? (
        <>
          {/* Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <MetricCard
              value={benchmark.models.length}
              label="Models Evaluated"
              borderColor="border-primary"
            />
            <MetricCard
              value={benchmark.models.reduce((sum, m) => sum + m.runs.length, 0)}
              label="Total Runs"
              borderColor="border-secondary"
              textColor="text-secondary-foreground"
            />
            {(() => {
              const bestModel = benchmark.models.reduce((best, m) =>
                (m.averageTokenCount || 0) > (best.averageTokenCount || 0) ? m : best
              );
              return (
                <MetricCard
                  value={Math.round(bestModel.averageTokenCount || 0).toLocaleString('en-US')}
                  label="Best Token Count"
                  subtitle={bestModel.modelName.replace(' (Ai Studio)', '').replace(' (Gemini App)', '').replace(' Thinking', '')}
                  borderColor="border-green-500"
                  textColor="text-green-500"
                />
              );
            })()}
            <MetricCard
              value={Math.max(...benchmark.models.map(m => m.finalScores?.overall || 0)).toFixed(1)}
              label="Top Score"
              borderColor="border-blue-500"
              textColor="text-blue-500"
            />
          </div>

          {/* Token Count Chart */}
          <section className="space-y-6">
            <SectionHeader title="Token Output Comparison" badge="Primary Metric" />
            <div className="glass-panel p-6 border border-border">
              <TokenCountChart models={benchmark.models} />
            </div>
          </section>

          {/* Overall Scores Chart - Full Width, Before Table */}
          <section className="space-y-6">
            <SectionHeader title="Overall Scores" badge="Weighted Average" />
            <div className="glass-panel p-6 border border-border">
              <OverallScoreChart models={benchmark.models} />
            </div>
          </section>

          {/* Leaderboard */}
          <section className="space-y-6">
            <SectionHeader title="Rankings" />
            <Leaderboard models={benchmark.models} />
          </section>

          {/* Multi-Criteria Radar - Full Width */}
          <section className="space-y-6">
            <SectionHeader title="Multi-Criteria Analysis" />
            <div className="glass-panel p-6 border border-border">
              <RadarComparisonChart models={benchmark.models} />
            </div>
          </section>

          {/* Comparative Analysis from Judges */}
          {benchmark.comparativeAnalysis && (
            <section className="space-y-6">
              <SectionHeader title="Pairwise Comparison Results" badge="Head-to-Head" />
              <div className="glass-panel p-8 border border-border">
                <ComparativeAnalysis analysis={benchmark.comparativeAnalysis} />
              </div>
            </section>
          )}

          {/* Footer info */}
          <footer className="border-t border-border pt-8 mt-16 flex flex-col md:flex-row gap-6 text-sm text-muted-foreground font-mono uppercase tracking-wider">
            <span>Benchmark: <span className="text-foreground">{benchmark.benchmarkName}</span></span>
            <span>Date: <span className="text-foreground">{new Date(benchmark.createdAt).toLocaleDateString()}</span></span>
            <span>Judges: <span className="text-foreground">MiMo + Mistral (averaged)</span></span>
          </footer>
        </>
      ) : (
        <div className="glass-panel p-24 text-center border-dashed border-2 border-border">
          <h2 className="text-2xl font-bold mb-4">No Data Available</h2>
          <p className="text-muted-foreground mb-8">
            Run the CLI tool to generate benchmark data, then export the JSON to
          </p>
          <code className="bg-secondary px-4 py-2 font-mono text-sm border border-border">
            public/data/
          </code>
        </div>
      )}
    </div>
  );
}

function MetricCard({ value, label, subtitle, borderColor = "border-border", textColor = "text-foreground" }: { value: string | number, label: string, subtitle?: string, borderColor?: string, textColor?: string }) {
  return (
    <div className={`glass-panel p-6 border-l-4 ${borderColor} flex flex-col gap-1 hover:bg-card/50 transition-colors`}>
      <span className={`text-4xl font-extrabold tracking-tighter ${textColor}`}>
        {value}
      </span>
      <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      {subtitle && (
        <span className="text-[10px] font-medium text-foreground/70 mt-1">
          {subtitle}
        </span>
      )}
    </div>
  );
}

function SectionHeader({ title, badge }: { title: string, badge?: string }) {
  return (
    <div className="flex items-center justify-between border-b border-border pb-2">
      <h2 className="text-sm font-bold uppercase tracking-[0.15em] text-muted-foreground">{title}</h2>
      {badge && (
        <span className="px-2 py-1 bg-primary/10 text-primary text-[10px] uppercase font-bold tracking-wider border border-primary/20">
          {badge}
        </span>
      )}
    </div>
  );
}
