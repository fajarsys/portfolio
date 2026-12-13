// app/page.tsx
import Link from 'next/link';
import { getProjects } from '@/lib/mdx';
import ProjectList from '@/components/ProjectList';
import FadeIn from '@/components/FadeIn';
import { ArrowUpRight, Mail, Server, User } from 'lucide-react';

const GithubIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 8 18v4"></path>
  </svg>
);

export default function Home() {
  const projects = getProjects();

  return (
    <div className="relative min-h-screen bg-[#09090b] text-[#fafafa]">
      {/* Blueprint grid background fading smoothly into canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-blueprint-grid [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_55%,transparent_100%)]"
      />

      {/* 1. TOP NAV BAR (Aligned with content container, non-sticky so it doesn't compete with sticky hero) */}
      <header className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-8">
        <nav className="pb-6 border-b border-zinc-800/80 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 text-sm sm:text-base font-semibold tracking-tight text-white">
            <Server className="w-5 h-5 text-[#0070f3] shrink-0" />
            <span>DevOps &amp; Backend Developer</span>
          </Link>

          <div className="flex items-center gap-2">
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-[6px] border border-zinc-800 bg-[#111113] text-xs font-medium text-zinc-300 hover:text-white hover:border-zinc-600 transition-colors"
            >
              <User className="w-3.5 h-3.5" />
              <span>About</span>
            </Link>
            <Link
              href="mailto:budimanfajar145@gmail.com"
              className="inline-flex items-center justify-center w-8 h-8 rounded-[6px] border border-zinc-800 bg-[#111113] text-zinc-400 hover:text-white hover:border-zinc-600 transition-colors"
              title="Email"
            >
              <Mail className="w-4 h-4" />
            </Link>
            <Link
              href="https://github.com/fajarsys"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-8 h-8 rounded-[6px] border border-zinc-800 bg-[#111113] text-zinc-400 hover:text-white hover:border-zinc-600 transition-colors"
              title="GitHub"
            >
              <GithubIcon className="w-4 h-4" />
            </Link>
          </div>
        </nav>
      </header>

      {/* 2. MAIN CONTENT */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 py-10 lg:py-14">
        <div className="flex flex-col lg:flex-row gap-14 lg:gap-20">
          {/* === LEFT: HERO === */}
          <div className="lg:w-[44%] flex flex-col self-start lg:sticky lg:top-12">
            <FadeIn delay={0.05}>
              <span className="block text-base sm:text-lg font-medium text-zinc-400 mb-1.5 tracking-tight">
                Hi, I&apos;m
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-semibold text-[#fafafa] mb-6 tracking-[-0.04em] leading-[1.06]">
                Fajar Budiman.
              </h1>
            </FadeIn>

            <FadeIn delay={0.12} className="space-y-4 text-[15px] leading-relaxed text-zinc-400">
              <p>
                I design and operate self-hosted infrastructure and web applications—bridging bare-metal virtualization, Kubernetes orchestration, and modern full-stack engineering.
              </p>
              <p>
                My work centers on Proxmox VE, K3s clusters, zero-trust networking via Cloudflare Tunnel and Tailscale, and automated CI/CD pipelines that keep deployments reproducible and resilient.
              </p>
            </FadeIn>

            {/* Spec-Sheet Summary Strip */}
            <FadeIn delay={0.18}>
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 rounded-[12px] border border-zinc-800 bg-[#111113] divide-y sm:divide-y-0 sm:divide-x divide-zinc-800">
                <div className="p-3.5">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-zinc-500 mb-1">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
                    </span>
                    <span>Orchestration</span>
                  </div>
                  <div className="text-xs font-medium text-zinc-200">K3s · Proxmox VE</div>
                </div>
                <div className="p-3.5">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 mb-1">
                    Networking
                  </div>
                  <div className="text-xs font-medium text-zinc-200">Cloudflare · Tailscale</div>
                </div>
                <div className="p-3.5">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 mb-1">
                    Delivery
                  </div>
                  <div className="text-xs font-medium text-zinc-200">GitHub Actions · IaC</div>
                </div>
              </div>

              {/* Bimodal Pill CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="mailto:budimanfajar145@gmail.com"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#fafafa] text-[#09090b] hover:bg-zinc-200 active:scale-[0.98] px-5 py-2.5 text-sm font-medium transition-all"
                >
                  <span>Hubungi Saya</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-[#111113] text-zinc-200 hover:border-zinc-600 hover:text-white active:scale-[0.98] px-5 py-2.5 text-sm font-medium transition-all"
                >
                  <span>Tentang &amp; Stack</span>
                </Link>
              </div>
            </FadeIn>
          </div>

          {/* === RIGHT: PROJECTS === */}
          <div className="lg:w-[56%]">
            <FadeIn delay={0.08} className="mb-8">
              <span className="font-mono text-xs font-medium uppercase tracking-widest text-zinc-500 block mb-2">
                Selected Work
              </span>
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#fafafa] tracking-[-0.03em]">
                Projects &amp; Architecture
              </h2>
            </FadeIn>

            <ProjectList projects={projects} />
          </div>
        </div>
      </main>

      {/* 3. FOOTER */}
      <footer className="relative z-10 border-t border-zinc-800/80 mt-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
          <span>BUDI. · ENGINEERED ON HOMELAB K3S</span>
          <span>© {new Date().getFullYear()} Budi.</span>
        </div>
      </footer>
    </div>
  );
}
