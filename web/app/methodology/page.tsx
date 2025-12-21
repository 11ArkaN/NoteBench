import { SCORE_WEIGHTS } from '@/lib/types';

export default function Methodology() {
    return (
        <div className="space-y-16">
            <header className="space-y-4">
                <p className="font-mono text-sm uppercase tracking-[0.2em] text-muted-foreground">Documentation</p>
                <h1 className="text-4xl lg:text-6xl font-extrabold tracking-tighter text-foreground uppercase">
                    Benchmarking <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary">Methodology</span>
                </h1>
                <p className="text-xl text-muted-foreground max-w-2xl border-l-2 border-border pl-6 py-2">
                    How we evaluate AI models on lecture note generation
                </p>
            </header>

            {/* Overview */}
            <section className="glass-panel p-8 border border-border space-y-4">
                <h2 className="text-2xl font-bold uppercase tracking-tight">Overview</h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                    <p>
                        NoteBench evaluates AI models on their ability to generate comprehensive,
                        well-formatted lecture notes in Polish. Each model is tested <strong className="text-primary">5 times</strong> with
                        the same prompt to ensure statistical significance. The outputs are then
                        judged by two independent AI judges, and scores are averaged.
                    </p>
                    <p>
                        The primary focus is on <strong className="text-neon-orange">note length (token count)</strong> —
                        we believe comprehensive notes that cover all lecture material in detail are more valuable
                        than brief summaries.
                    </p>
                </div>
            </section>

            {/* Scoring Criteria */}
            <section className="glass-panel p-8 border border-border space-y-6">
                <h2 className="text-2xl font-bold uppercase tracking-tight">Scoring Criteria</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm border-collapse">
                        <thead>
                            <tr className="border-b border-border">
                                <th className="p-4 font-bold uppercase tracking-wider text-muted-foreground bg-card/50">Criterion</th>
                                <th className="p-4 font-bold uppercase tracking-wider text-muted-foreground bg-card/50">Weight</th>
                                <th className="p-4 font-bold uppercase tracking-wider text-muted-foreground bg-card/50">Description</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            <tr className="hover:bg-card/30 transition-colors">
                                <td className="p-4 font-bold text-neon-orange uppercase tracking-wide">Length</td>
                                <td className="p-4 font-mono font-bold text-foreground">{(SCORE_WEIGHTS.length * 100).toFixed(0)}%</td>
                                <td className="p-4 text-muted-foreground">
                                    <strong>Token-based scoring.</strong> Score = (tokens / 25,000) × 100, capped at 100.
                                    Models reaching 25k tokens get full points.
                                </td>
                            </tr>
                            <tr className="hover:bg-card/30 transition-colors">
                                <td className="p-4 font-bold text-neon-purple uppercase tracking-wide">Quality</td>
                                <td className="p-4 font-mono font-bold text-foreground">{(SCORE_WEIGHTS.quality * 100).toFixed(0)}%</td>
                                <td className="p-4 text-muted-foreground">
                                    How well each topic is explained. Notes should be understandable
                                    without prior knowledge. Rated by AI judges (0-100).
                                </td>
                            </tr>
                            <tr className="hover:bg-card/30 transition-colors">
                                <td className="p-4 font-bold text-neon-green uppercase tracking-wide">Formatting</td>
                                <td className="p-4 font-mono font-bold text-foreground">{(SCORE_WEIGHTS.formatting * 100).toFixed(0)}%</td>
                                <td className="p-4 text-muted-foreground">
                                    Proper use of headers, structure, bold/italic text for readability.
                                    Rated by AI judges (0-100).
                                </td>
                            </tr>
                            <tr className="hover:bg-card/30 transition-colors">
                                <td className="p-4 font-bold text-foreground uppercase tracking-wide">LaTeX</td>
                                <td className="p-4 font-mono font-bold text-foreground">{(SCORE_WEIGHTS.latex * 100).toFixed(0)}%</td>
                                <td className="p-4 text-muted-foreground">
                                    Correct LaTeX syntax for mathematical formulas. Neutral (50) if topic doesn't require math.
                                </td>
                            </tr>
                            <tr className="hover:bg-card/30 transition-colors">
                                <td className="p-4 font-bold text-foreground uppercase tracking-wide">List Penalty</td>
                                <td className="p-4 font-mono font-bold text-foreground">{(SCORE_WEIGHTS.listPenalty * 100).toFixed(0)}%</td>
                                <td className="p-4 text-muted-foreground">
                                    Higher score = fewer unnecessary bullet lists. Continuous prose preferred.
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div className="mt-4 p-4 bg-orange-500/10 border border-orange-500/20 text-orange-500 text-sm">
                    <strong>Note:</strong> Length score is calculated directly from token count, not from judge ratings.
                    This ensures objective measurement based on actual output size.
                </div>
            </section>

            {/* Judge Models */}
            <section className="glass-panel p-8 border border-border space-y-6">
                <h2 className="text-2xl font-bold uppercase tracking-tight">Judge Models</h2>
                <p className="text-muted-foreground leading-relaxed">
                    Each output is evaluated by two independent AI judges to reduce bias.
                    Scores from both judges are averaged across all 5 runs to produce the final score.
                </p>
            </section>

            {/* Token Counting */}
            <section className="glass-panel p-8 border border-border space-y-4">
                <h2 className="text-2xl font-bold uppercase tracking-tight">Token Counting</h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                    <p>
                        Token counts are measured using the <strong className="text-foreground">GPT Tokenizer</strong> (cl100k_base),
                        the same tokenizer used by OpenAI's GPT-3.5 and GPT-4 models.
                    </p>
                    <p>
                        This provides a standardized measurement that closely matches what most LLM providers report.
                        The tokenizer is implemented via the <code className="bg-card px-2 py-1 border border-border font-mono text-xs">gpt-tokenizer</code> npm package.
                    </p>
                    <div className="p-4 bg-card/50 border border-border">
                        <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Example</div>
                        <div className="font-mono text-sm">
                            <span className="text-muted-foreground">"Hello world"</span>
                            <span className="text-primary mx-2">→</span>
                            <span className="text-foreground">~2-3 tokens</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Pairwise Comparisons */}
            <section className="glass-panel p-8 border border-border space-y-4">
                <h2 className="text-2xl font-bold uppercase tracking-tight">Pairwise Comparisons</h2>
                <p className="text-muted-foreground leading-relaxed">
                    After individual scoring, models are compared <strong className="text-foreground">head-to-head</strong> in
                    pairwise matchups. Both judges evaluate each pair and select a winner.
                    Results are cached to avoid re-running expensive comparisons.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    <div className="p-4 border border-border bg-card/30">
                        <span className="text-xs uppercase tracking-wider text-muted-foreground">Individual Scoring</span>
                        <p className="text-sm mt-1">Each run scored by both judges (0-100 per criterion)</p>
                    </div>
                    <div className="p-4 border border-border bg-card/30">
                        <span className="text-xs uppercase tracking-wider text-muted-foreground">Pairwise Ranking</span>
                        <p className="text-sm mt-1">Every model pair compared, wins tallied for final ranking</p>
                    </div>
                </div>
            </section>
        </div>
    );
}
