// app/page.tsx
import Link from 'next/link';
import Image from 'next/image';
import { getProjects } from '@/lib/mdx';
import ProjectList from '@/components/ProjectList';
import FadeIn from '@/components/FadeIn';
import { ArrowUpRight, Mail, Server, User } from 'lucide-react';

const GithubIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 8 18v4"></path>
  </svg>
);

export default function Home() {
  const projects = getProjects();

  return (
    <div className="min-h-screen bg-[#09090b] text-[#fafafa]">
      {/* 1. TOP NAV BAR */}
      <header className="max-w-7xl mx-auto px-6 lg:px-12 pt-8">
        <nav className="pb-6 border-b border-zinc-800/80 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 text-base font-medium text-[#fafafa]">
            <Server className="w-4 h-4 text-[#0070f3] shrink-0" strokeWidth={1.5} />
            <span>DevOps &amp; Backend Developer</span>
          </Link>

          <div className="flex items-center gap-2">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 h-8 px-3 rounded-lg border border-zinc-800 bg-[#111113] text-xs font-medium text-zinc-400 hover:text-[#fafafa] hover:border-zinc-600 transition-colors"
            >
              <User className="w-4 h-4" strokeWidth={1.5} />
              <span>About</span>
            </Link>
            <Link
              href="mailto:budimanfajar145@gmail.com"
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-zinc-800 bg-[#111113] text-zinc-400 hover:text-[#fafafa] hover:border-zinc-600 transition-colors"
              title="Email"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" strokeWidth={1.5} />
            </Link>
            <Link
              href="https://github.com/fajarsys"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-zinc-800 bg-[#111113] text-zinc-400 hover:text-[#fafafa] hover:border-zinc-600 transition-colors"
              title="GitHub"
              aria-label="GitHub"
            >
              <GithubIcon className="w-4 h-4" />
            </Link>
          </div>
        </nav>
      </header>

      {/* 2. MAIN CONTENT */}
      <main className="max-w-7xl mx-auto px-6 lg:px-12 py-12 lg:py-16">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* === LEFT: HERO === */}
          <div className="lg:w-[44%] flex flex-col self-start lg:sticky lg:top-12">
            <FadeIn delay={0.04}>
              <div className="flex items-center gap-4 mb-5">
                <Image
                  src="/images/fajar-budiman.jpg"
                  alt="Fajar Budiman"
                  width={56}
                  height={56}
                  priority
                  className="w-14 h-14 rounded-xl border border-zinc-800 bg-[#111113] object-cover object-top shrink-0"
                />
                <h1 className="text-4xl sm:text-5xl font-semibold text-[#fafafa] tracking-[-0.04em] leading-[1.08]">
                  Fajar Budiman
                </h1>
              </div>
              <p className="text-base text-zinc-300 font-medium leading-relaxed mb-4">
                Self-hosted K3s infrastructure, Proxmox baremetal clusters, and production web systems.
              </p>
            </FadeIn>

            <FadeIn delay={0.1} className="space-y-4 text-sm leading-relaxed text-zinc-400">
              <p>
                I run production applications on repurposed baremetal hardware—from single-node Proxmox hosts to multi-node K3s clusters with StatefulSet databases, zero-open-port Cloudflare Tunnels, and Tailscale subnet routing.
              </p>
            </FadeIn>

            {/* System Spec Table (Asymmetric key-value list) */}
            <FadeIn delay={0.16}>
              <dl className="mt-8 rounded-xl border border-zinc-800 bg-[#111113] divide-y divide-zinc-800">
                <div className="px-4 py-3 flex items-center justify-between gap-4">
                  <dt className="font-mono text-xs text-zinc-500">Orchestration</dt>
                  <dd className="text-xs font-medium text-zinc-200 text-right">K3s · Proxmox VE</dd>
                </div>
                <div className="px-4 py-3 flex items-center justify-between gap-4">
                  <dt className="font-mono text-xs text-zinc-500">Networking</dt>
                  <dd className="text-xs font-medium text-zinc-200 text-right">Cloudflare Tunnel · Tailscale</dd>
                </div>
                <div className="px-4 py-3 flex items-center justify-between gap-4">
                  <dt className="font-mono text-xs text-zinc-500">Delivery</dt>
                  <dd className="text-xs font-medium text-zinc-200 text-right">GitHub Actions · Local Registry</dd>
                </div>
              </dl>

              {/* Primary + Secondary CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="mailto:budimanfajar145@gmail.com"
                  className="inline-flex items-center gap-2 rounded-full bg-[#fafafa] text-[#09090b] hover:bg-zinc-200 active:scale-[0.98] px-5 py-2 text-sm font-medium transition-[background-color,transform] duration-150"
                >
                  <span>Get in Touch</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-[#111113] text-zinc-300 hover:border-zinc-600 hover:text-[#fafafa] active:scale-[0.98] px-5 py-2 text-sm font-medium transition-[border-color,color,transform] duration-150"
                >
                  <span>About &amp; Stack</span>
                </Link>
              </div>
            </FadeIn>
          </div>

          {/* === RIGHT: PROJECTS === */}
          <div className="lg:w-[56%]">
            <FadeIn delay={0.08} className="mb-8">
              <span className="font-mono text-xs text-zinc-500 block mb-2">
                Selected work
              </span>
              <h2 className="text-3xl font-semibold text-[#fafafa] tracking-[-0.03em]">
                Projects &amp; Architecture
              </h2>
            </FadeIn>

            <ProjectList projects={projects} />
          </div>
        </div>
      </main>

      {/* 3. FOOTER */}
      <footer className="border-t border-zinc-800/80 mt-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
          <span>Self-hosted on K3s homelab</span>
          <span>© {new Date().getFullYear()} Fajar Budiman</span>
        </div>
      </footer>
    </div>
  );
}
