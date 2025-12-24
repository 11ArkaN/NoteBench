import fs from 'fs/promises';
import path from 'path';
import type { BenchmarkResult } from '@/lib/types';
import { ResultsViewer } from '@/components/ResultsViewer';
import Link from 'next/link';

async function getBenchmarkData(): Promise<BenchmarkResult | null> {
  try {
    const dataDir = path.join(process.cwd(), 'public', 'data');

    // Check if directory exists
    try {
      await fs.access(dataDir);
    } catch {
      return null;
    }

    const files = await fs.readdir(dataDir);
    const jsonFiles = files.filter(f => f.endsWith('.json'));

    if (jsonFiles.length === 0) return null;

    // Get the most recent file (alphabetically sorted, reversed)
    const latestFile = jsonFiles.sort().reverse()[0];
    const content = await fs.readFile(path.join(dataDir, latestFile), 'utf-8');
    const data = JSON.parse(content) as BenchmarkResult;

    return data;
  } catch (err) {
    console.error('Failed to load benchmark data:', err);
    return null;
  }
}

async function getAvailableFiles(): Promise<string[]> {
  try {
    const dataDir = path.join(process.cwd(), 'public', 'data');

    try {
      await fs.access(dataDir);
    } catch {
      return [];
    }

    const files = await fs.readdir(dataDir);
    return files.filter(f => f.endsWith('.json')).sort().reverse();
  } catch {
    return [];
  }
}

export default async function Home() {
  const benchmark = await getBenchmarkData();
  const availableFiles = await getAvailableFiles();

  return (
    <div className="max-w-[1600px] mx-auto p-6 lg:p-10">
      {benchmark ? (
        <>
          {/* File selector if multiple files */}
          {availableFiles.length > 1 && (
            <div className="mb-8 glass-panel border border-border p-4 flex items-center gap-4">
              <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                Available Results:
              </span>
              <div className="flex flex-wrap gap-2">
                {availableFiles.map(file => (
                  <span
                    key={file}
                    className={`px-3 py-1 text-xs ${file === availableFiles[0]
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary text-muted-foreground'
                      }`}
                  >
                    {file.replace('.json', '')}
                  </span>
                ))}
              </div>
            </div>
          )}

          <ResultsViewer benchmark={benchmark} />
        </>
      ) : (
        <EmptyState />
      )}
    </div>
  );
}

function EmptyState() {
  return (
    <div className="space-y-8">
      <header className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="h-1 w-12 bg-primary" />
          <p className="font-mono text-sm uppercase tracking-[0.2em] text-muted-foreground">Results Viewer</p>
        </div>
        <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tighter text-foreground">
          NoteBench<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-neon-purple">
            Results Viewer
          </span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl border-l-2 border-border pl-6 py-2">
          View and explore detailed benchmark results from NoteBench AI model evaluations.
          All model outputs, judge scores, reasoning, and pairwise comparisons.
        </p>
      </header>

      <div className="glass-panel p-16 text-center border-dashed border-2 border-border">
        <div className="w-16 h-16 mx-auto mb-6 bg-secondary flex items-center justify-center border border-border">
          <div className="w-6 h-6 bg-primary"></div>
        </div>
        <h2 className="text-2xl font-bold mb-4 text-foreground">No Results Found</h2>
        <p className="text-muted-foreground mb-8 max-w-md mx-auto">
          Export benchmark results from the CLI tool and place the JSON file in:
        </p>
        <code className="inline-block bg-secondary px-6 py-3 font-mono text-sm border border-border text-foreground">
          viewer/public/data/
        </code>
        <div className="mt-8 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground mb-4">Or check out the main benchmark site:</p>
          <Link
            href="https://notebench.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
          >
            Visit NoteBench →
          </Link>
        </div>
      </div>
    </div>
  );
}
