// app/page.tsx
import Link from 'next/link';
import { getProjects } from '@/lib/mdx';
import ProjectList from '@/components/ProjectList';
import FadeIn from '@/components/FadeIn';
import { Mail, Server, User } from 'lucide-react';

const GithubIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 8 18v4"></path>
  </svg>
);

export default function Home() {
  const projects = getProjects();

  return (
    <main className="relative min-h-screen max-w-7xl mx-auto py-12 px-6 lg:px-12">
      
      {/* 🌟 AKSEN GRADIEN (Replikasi sudut buram) */}
      <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-500/10 rounded-full blur-[128px]"></div>
      <div className="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 w-64 h-64 bg-purple-500/10 rounded-full blur-[128px]"></div>

      {/* 1. NAVBAR ATAS */}
      <nav className="flex items-center justify-between mb-24 relative z-10">
        <div className="text-2xl font-black text-white flex items-center gap-2">
          <Server className="w-8 h-8 text-blue-500" />
          <span>BUDI<span className="text-blue-500">.</span></span>
        </div>
        <div className="flex gap-6 text-xl text-gray-500">
          {/* Tombol About Me / Personal Page */}
          <Link href="/about" className="hover:text-white transition" title="Tentang Saya">
            <User className="w-6 h-6" />
          </Link>
          <Link href="mailto:budimanfajar145@gmail.com" className="hover:text-white transition" title="Email"><Mail className="w-6 h-6" /></Link>
          <Link href="https://github.com/fajarsys" target="_blank" className="hover:text-white transition" title="GitHub"><GithubIcon className="w-6 h-6" /></Link>
        </div>
      </nav>

      {/* 2. KONTEN UTAMA (Container Flex) */}
      <div className="flex flex-col lg:flex-row gap-16 relative z-10">
        
        {/* === SISI KIRI: HERO (Welcome) === */}
        <div className="lg:w-1/2 flex flex-col self-start lg:sticky lg:top-32 mb-16 lg:mb-0">
          <FadeIn delay={0.1}>
            <h1 className="text-6xl md:text-7xl font-black text-white mb-8 tracking-tighter">
              Hi, I&apos;m <span className="text-blue-500">Budi.</span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.2} className="prose prose-lg prose-slate prose-invert max-w-none">
            <p>
              I am a Systems Architect and Web Developer passionate about bridging the gap between robust server infrastructure and modern web applications.
            </p>
            <p>
              My expertise revolves around designing scalable server architectures using Proxmox, LXC, and Virtual Machines, optimizing network gateways, and automating workflows with GitHub Cronjobs. 
              I build environments that don&apos;t just work—they perform flawlessly.
            </p>
          </FadeIn>
        </div>

        {/* === SISI KANAN: PROJECTS (Kartu-kartu) === */}
        <div className="lg:w-1/2 lg:pl-16">
          <h2 className="text-5xl font-extrabold text-white mb-8 tracking-tight">Projects</h2>

          {/* Kita panggil komponen interaktif di sini dan masukkan data projects */}
          <ProjectList projects={projects} />
          
        </div>

      </div>

      {/* 3. FOOTER */}
      <footer className="mt-24 pt-8 border-t border-gray-900 text-sm text-gray-700 relative z-10 text-right">
        © {new Date().getFullYear()} Budi. Engineered with precision.
      </footer>

    </main>
  );
}