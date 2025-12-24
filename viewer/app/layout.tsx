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
  title: {
    default: "NoteBench Results Viewer",
    template: "%s | NoteBench Viewer",
  },
  description: "View and explore detailed benchmark results from NoteBench AI model evaluations.",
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
              NOTEBENCH <span className="text-muted-foreground font-normal">VIEWER</span>
            </Link>
            <div className="flex items-center gap-6 text-sm font-medium text-muted-foreground">
              <Link href="/" className="hover:text-foreground transition-colors">Results</Link>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://notebench.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Main Site →
            </a>
          </div>
        </nav>
        <main className="flex-1 w-full">
          {children}
        </main>
      </body>
    </html>
  );
}
