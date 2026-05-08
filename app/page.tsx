// app/page.tsx
import Link from 'next/link';
import { getProjects } from '@/lib/mdx';
import ProjectList from '@/components/ProjectList';

// Ikon Sosial (Contoh Sederhana)
const MailIcon = () => <span>✉️</span>;
const GithubIcon = () => <span>🐱</span>;
const LinkedinIcon = () => <span>🔗</span>;

export default function Home() {
  const projects = getProjects();

  return (
    <main className="relative min-h-screen max-w-7xl mx-auto py-12 px-6 lg:px-12">
      
      {/* 🌟 AKSEN GRADIEN (Replikasi sudut buram) */}
      <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-500/10 rounded-full blur-[128px]"></div>
      <div className="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 w-64 h-64 bg-purple-500/10 rounded-full blur-[128px]"></div>

      {/* 1. NAVBAR ATAS */}
      <nav className="flex items-center justify-between mb-24 relative z-10">
        <div className="text-2xl font-black text-white">ID</div> {/* Logo Inisial */}
        <div className="flex gap-6 text-xl text-gray-500">
          <Link href="mailto:email@contoh.com" className="hover:text-white transition"><MailIcon /></Link>
          <Link href="#" className="hover:text-white transition"><GithubIcon /></Link>
          <Link href="#" className="hover:text-white transition"><LinkedinIcon /></Link>
        </div>
      </nav>

      {/* 2. KONTEN UTAMA (Container Flex) */}
      <div className="flex flex-col lg:flex-row gap-16 relative z-10">
        
        {/* === SISI KIRI: HERO (Welcome) === */}
        <div className="lg:w-1/2 flex flex-col justify-center">
          <h1 className="text-7xl md:text-8xl font-black text-white mb-8 tracking-tighter">
            Welcome<span className="text-blue-500">.</span>
          </h1>
          <div className="prose prose-lg prose-slate prose-invert max-w-none">
            <p>
              My name is **Ian Dunkerley**, I'm a front-end developer based in Torquay, Devon, UK.
              I have developed many types of front-ends from well know DJ applications to Ecommerce booking platforms.
            </p>
            <p>
              I'm passionate about cutting-edge, pixel-perfect, beautiful interfaces and intuitively implemented UX.
            </p>
          </div>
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
        © 2022 dunks1980.com
      </footer>

    </main>
  );
}