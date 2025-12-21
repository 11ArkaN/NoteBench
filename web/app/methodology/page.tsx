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
                                    The most important metric. Longer, more comprehensive notes score higher.
                                    Target: 25,000+ tokens.
                                </td>
                            </tr>
                            <tr className="hover:bg-card/30 transition-colors">
                                <td className="p-4 font-bold text-neon-purple uppercase tracking-wide">Quality</td>
                                <td className="p-4 font-mono font-bold text-foreground">{(SCORE_WEIGHTS.quality * 100).toFixed(0)}%</td>
                                <td className="p-4 text-muted-foreground">
                                    How well each topic is explained. Notes should be understandable
                                    without prior knowledge.
                                </td>
                            </tr>
                            <tr className="hover:bg-card/30 transition-colors">
                                <td className="p-4 font-bold text-neon-green uppercase tracking-wide">Formatting</td>
                                <td className="p-4 font-mono font-bold text-foreground">{(SCORE_WEIGHTS.formatting * 100).toFixed(0)}%</td>
                                <td className="p-4 text-muted-foreground">
                                    Proper use of headers, structure, bold/italic text for readability.
                                </td>
                            </tr>
                            <tr className="hover:bg-card/30 transition-colors">
                                <td className="p-4 font-bold text-foreground uppercase tracking-wide">LaTeX</td>
                                <td className="p-4 font-mono font-bold text-foreground">{(SCORE_WEIGHTS.latex * 100).toFixed(0)}%</td>
                                <td className="p-4 text-muted-foreground">
                                    Correct LaTeX syntax for mathematical formulas and equations.
                                </td>
                            </tr>
                            <tr className="hover:bg-card/30 transition-colors">
                                <td className="p-4 font-bold text-foreground uppercase tracking-wide">List Penalty</td>
                                <td className="p-4 font-mono font-bold text-foreground">{(SCORE_WEIGHTS.listPenalty * 100).toFixed(0)}%</td>
                                <td className="p-4 text-muted-foreground">
                                    Higher score = fewer unnecessary bullet lists. Prose preferred.
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>

            {/* Judge Models */}
            <section className="glass-panel p-8 border border-border space-y-6">
                <h2 className="text-2xl font-bold uppercase tracking-tight">Judge Models</h2>
                <p className="text-muted-foreground leading-relaxed">
                    Each output is evaluated by two independent AI judges to reduce bias:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-card/50 p-6 border border-border hover:border-primary transition-colors group">
                        <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">Xiaomi MiMo-V2-Flash</h3>
                        <p className="text-xs uppercase tracking-wider text-muted-foreground">OpenRouter — Free Tier</p>
                    </div>
                    <div className="bg-card/50 p-6 border border-border hover:border-secondary transition-colors group">
                        <h3 className="font-bold text-lg mb-2 group-hover:text-secondary transition-colors">Gemini 2.5 Flash</h3>
                        <p className="text-xs uppercase tracking-wider text-muted-foreground">Google AI Studio — Free Tier</p>
                    </div>
                </div>
                <div className="mt-4 p-4 bg-primary/10 border border-primary/20 text-primary text-sm font-bold uppercase tracking-wider text-center">
                    Final Score = Average of both judges across all 5 runs
                </div>
            </section>

            {/* Comparative Analysis */}
            <section className="glass-panel p-8 border border-border space-y-4">
                <h2 className="text-2xl font-bold uppercase tracking-tight">Comparative Analysis</h2>
                <p className="text-muted-foreground leading-relaxed">
                    After individual scoring, the best run from each model is sent to both judges
                    together in a single prompt for <strong className="text-foreground">side-by-side comparison</strong>.
                    With a 1M token context window and max ~25k tokens per output,
                    multiple full outputs can be compared directly.
                </p>
            </section>

            {/* Generation Prompt */}
            <section className="glass-panel p-8 border border-border space-y-6">
                <h2 className="text-2xl font-bold uppercase tracking-tight">Generation Prompt</h2>
                <p className="text-muted-foreground">
                    The following prompt is used to generate notes from all tested models:
                </p>
                <div className="bg-black/50 p-6 border-l-4 border-neon-orange font-mono text-sm leading-relaxed text-muted-foreground whitespace-pre-wrap">
                    {`Na podstawie transkrypcji stwórz bardzo dokładną notatkę. Musi być jak najbardziej rozbudowana. Musi być zrobiona tak, żeby dało się to zrozumieć BEZ ŻADNEJ WCZEŚNIEJSZEJ WIEDZY z danego tematu. W razie potrzeby rozbuduj notatkę o inne informacje, które znasz tak aby było wszystko do zrozumienia. TRANSKRYPCJA JEST NAJWAŻNIEJSZA ONA DYKTUJE CO BYŁO NA ZAJĘCIACH - SŁUCHAJ SIĘ JEJ PONAD WSZYSTKO - SLAJDY SĄ TYLKO DO ZOBRAZOWANIA

Powiaz to rowniez z tymi zdjeciami
Zdjęcia są ponazywane zgodnie z ich kolejnościa pojawienia sie na wykladzie, zaznacz gdzie w notatce nalezy je wstawic, stosująć ich inazwy 

Notatka powinna mieć długość przynajmniej 40000 (55 stron A4) tokenów

Nie twórz spisów treści`}
                </div>
            </section>

            {/* Process */}
            <section className="glass-panel p-8 border border-border space-y-6">
                <h2 className="text-2xl font-bold uppercase tracking-tight">Benchmark Process</h2>
                <div className="space-y-3">
                    {[
                        'Create a new benchmark session',
                        'For each model, submit 5 outputs from the same prompt',
                        'Run judges — each output scored by MiMo and Gemini',
                        'Scores averaged across judges and runs',
                        'Comparative analysis ranks models',
                        'Export results as JSON for website'
                    ].map((step, i) => (
                        <div key={i} className="flex items-center gap-4 p-3 hover:bg-card/50 transition-colors border border-transparent hover:border-border">
                            <span className="flex items-center justify-center w-8 h-8 bg-secondary text-secondary-foreground font-bold text-sm">
                                {i + 1}
                            </span>
                            <span className="text-sm font-medium text-foreground uppercase tracking-wide">{step}</span>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
