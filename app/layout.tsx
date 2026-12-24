import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import ThemeToggle from "@/components/ThemeToggle";
import "./globals.css";

export const metadata: Metadata = {
  title: "Neetchess — Learn chess like LeetCode",
  description:
    "An ordered chess curriculum from absolute beginner to expert: lessons and problems by motif, rating and level.",
};

const NAV = [
  { href: "/", label: "Roadmap" },
  { href: "/problems", label: "Problems" },
  { href: "/learn", label: "Learn" },
  { href: "/topics", label: "Topics" },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen font-sans text-zinc-900 antialiased transition-colors dark:text-emerald-50">
        <Script id="theme-init" strategy="beforeInteractive">
          {`(function(){try{var t=localStorage.getItem('neetchess-theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark');}}catch(e){}})();`}
        </Script>
        <header className="sticky top-0 z-10 border-b border-zinc-200 bg-white/90 backdrop-blur dark:border-emerald-900/70 dark:bg-[#04120c]/85">
          <div className="mx-auto flex h-14 max-w-6xl items-center gap-6 px-4">
            <Link href="/" className="text-lg font-bold tracking-tight">
              <span className="bg-gradient-to-br from-emerald-500 to-green-700 bg-clip-text text-transparent dark:from-emerald-300 dark:to-green-400">
                ♞ Neet
              </span>
              <span className="text-zinc-900 dark:text-emerald-50">chess</span>
            </Link>
            <nav className="flex gap-1 text-sm font-medium">
              {NAV.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  className="rounded-md px-3 py-1.5 text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-emerald-950 dark:hover:text-emerald-100"
                >
                  {n.label}
                </Link>
              ))}
            </nav>
            <ThemeToggle />
          </div>
          <div aria-hidden="true" className="h-0.5 bg-gradient-to-r from-emerald-600 via-green-400 to-teal-300" />
        </header>
        <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
        <footer className="border-t border-zinc-200 py-6 text-center text-sm text-zinc-500 dark:border-emerald-900/70 dark:text-zinc-400">
          Neetchess — chess training problems by motif and rating. Puzzle data sources are CC0
          (Lichess); original problems are verified offline before publishing.
        </footer>
      </body>
    </html>
  );
}
