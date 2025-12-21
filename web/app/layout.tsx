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
  title: "NoteBench — AI Lecture Notes Benchmark",
  description: "Benchmarking AI models on generating comprehensive lecture notes",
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
            {/* Future: Theme toggle or github link could go here */}
          </div>
        </nav>
        <main className="flex-1 w-full max-w-7xl mx-auto p-8 lg:p-12">
          {children}
        </main>
      </body>
    </html>
  );
}
