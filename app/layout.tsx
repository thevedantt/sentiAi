import type { Metadata } from "next";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: "SentinelAI Fusion | Unified Cyber Threat Intelligence",
  description:
    "AI-Powered multi-modal phishing detection, threat intelligence enrichment, and security operations platform.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={cn("dark", "font-sans", geist.variable)}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-screen bg-[#091413] text-[#B0E4CC] antialiased">
        <div className="flex min-h-screen">
          {/* Sidebar */}
          <Sidebar />
          {/* Main Content */}
          <main className="flex-1 ml-[72px] lg:ml-[240px] transition-all duration-300">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}

/* ─── Sidebar Component (inline for layout) ──────────────────────── */

function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-screen w-[72px] lg:w-[240px] bg-[#091413] border-r border-[#285A48]/50 flex flex-col z-50 transition-all duration-300">
      {/* Logo */}
      <div className="h-[72px] flex items-center px-4 lg:px-6 border-b border-[#285A48]/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center glow-green-sm shrink-0">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#B0E4CC" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
          </div>
          <div className="hidden lg:block">
            <h1 className="text-sm font-bold text-[#B0E4CC] leading-tight">SentinelAI</h1>
            <p className="text-[10px] text-[#408A71] font-medium tracking-widest uppercase">Fusion</p>
          </div>
        </div>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 py-4 px-3 lg:px-4 space-y-1 overflow-y-auto">
        <NavItem href="/" icon={<DashboardIcon />} label="Dashboard" />
        <NavItem href="/analyze" icon={<AnalyzeIcon />} label="Analyze" />
        <NavItem href="/chat" icon={<ChatIcon />} label="SentinelChat" />
        <NavItem href="/intelligence" icon={<IntelIcon />} label="Intelligence" />
      </nav>

      {/* Bottom status */}
      <div className="p-3 lg:p-4 border-t border-[#285A48]/50">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#00C9A7] animate-pulse shrink-0" />
          <span className="hidden lg:block text-xs text-[#408A71]">All systems operational</span>
        </div>
      </div>
    </aside>
  );
}

/* ─── Nav Item ───────────────────────────────────────────────────── */

function NavItem({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <a
      href={href}
      className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#B0E4CC]/70 hover:text-[#B0E4CC] hover:bg-[#285A48]/30 transition-all duration-200 group"
    >
      <span className="w-5 h-5 shrink-0 group-hover:text-[#408A71]">{icon}</span>
      <span className="hidden lg:block text-sm font-medium">{label}</span>
    </a>
  );
}

/* ─── Icons ──────────────────────────────────────────────────────── */

function DashboardIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}

function AnalyzeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
      <path d="M11 8v6" />
      <path d="M8 11h6" />
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

function IntelIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4" />
      <path d="M12 8h.01" />
    </svg>
  );
}
