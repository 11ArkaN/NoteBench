import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || "https://notebench.vercel.app"),
  title: {
    default: "NoteBench - AI Lecture Notes Benchmark",
    template: "%s | NoteBench",
  },
  description: "Benchmarking AI models on generating comprehensive lecture notes in Polish. Compare Gemini, GPT-4, and Claude on real-world academic tasks.",
  keywords: ["AI", "Benchmark", "LLM", "Lecture Notes", "Polish", "Education", "NoteBench", "Gemini", "GPT-4", "Claude"],
  authors: [{ name: "NoteBench Team" }],
  creator: "NoteBench",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: "NoteBench - AI Lecture Notes Benchmark",
    description: "Benchmarking AI models on generating comprehensive lecture notes in Polish.",
    siteName: "NoteBench",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "NoteBench - AI Lecture Notes Benchmark",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NoteBench - AI Lecture Notes Benchmark",
    description: "Benchmarking AI models on generating comprehensive lecture notes.",
    creator: "@notebench",
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`} suppressHydrationWarning>
        <nav className="border-b border-border bg-card/50 backdrop-blur-xl sticky top-0 z-50 h-16 px-8 flex items-center justify-between">
          <div className="flex items-center gap-12">
            <Link href="/" className="font-bold text-lg tracking-tight hover:text-primary transition-colors">
              NOTEBENCH
            </Link>
            <div className="flex items-center gap-6 text-sm font-medium text-muted-foreground">
              <Link href="/" className="hover:text-foreground transition-colors">Leaderboard</Link>
              <Link href="/methodology" className="hover:text-foreground transition-colors">Methodology</Link>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://github.com/11ArkaN/NoteBench" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors" aria-label="GitHub">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
            </a>
          </div>
        </nav>
        <main className="flex-1 w-full max-w-7xl mx-auto p-8 lg:p-12">
          {children}
        </main>
      </body>
    </html>
  );
}
