import Link from 'next/link';
import { Mail, Server, ArrowLeft } from 'lucide-react';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#0A0A0A] text-[#ededed]">
      {/* --- HERO SECTION --- */}
      <div className="border-b border-gray-800 bg-black/20 py-20">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/" className="text-blue-500 hover:underline mb-8 flex items-center gap-2 text-sm">
            <ArrowLeft className="w-4 h-4" /> Kembali ke Beranda
          </Link>
          
          <span className="text-blue-400 font-mono text-sm uppercase tracking-widest mb-4 block">
            Personal Profile
          </span>
          
          <h1 className="text-5xl md:text-6xl font-black text-white mb-6 tracking-tighter">
            Tentang Saya
          </h1>
          
          <p className="text-xl text-gray-400 max-w-2xl leading-relaxed">
            Saya adalah seorang Systems Architect yang berfokus pada infrastruktur server dan pengembangan web modern.
          </p>
        </div>
      </div>

      {/* --- CONTENT SECTION --- */}
      <div className="max-w-4xl mx-auto px-6 py-16">
        <article className="prose prose-invert prose-blue max-w-none">
          <h2>Perjalanan & Filosofi</h2>
          <p>
            Saat ini saya adalah seorang mahasiswa IT tingkat akhir yang sedang merampungkan tugas akhir (skripsi). 
            Bagi saya, setiap proyek dan tantangan akademis adalah medan pembuktian di mana saya selalu mendedikasikan 100% upaya untuk memberikan hasil yang terbaik, baik dalam penulisan kode maupun perancangan arsitektur sistem.
          </p>
          <p>
            Saya sangat terinspirasi oleh filosofi Friedrich Nietzsche. Saya tidak menghindari kesulitan, melainkan <strong>menjadikan penderitaan dan tekanan sebagai bahan bakar utama</strong> menuju pencapaian tertinggi. Di dunia *engineering*, setiap sistem yang *crash*, *error* yang sulit dipecahkan, atau arsitektur yang runtuh bukanlah akhir, melainkan katalisator mutlak yang memaksa saya untuk belajar lebih keras dan membangun kembali dengan fondasi yang jauh lebih kokoh.
          </p>
          
          <h2>Skill & Keahlian Utama</h2>
          <p>
            Alih-alih mengandalkan sertifikasi formal di atas kertas, saya membuktikan kompetensi saya melalui jam terbang, eksperimen brutal di lingkungan *server* nyata, dan penyelesaian masalah praktis:
          </p>
          <ul>
            <li><strong>Infrastruktur & Virtualisasi:</strong> Proxmox VE, LXC, Docker, Cloudflare Tunnel</li>
            <li><strong>Backend & Server:</strong> Linux Server Administration, Nginx, CI/CD (GitHub Actions), Cron Automation</li>
            <li><strong>Web Development:</strong> Next.js, React, Laravel, Node.js</li>
          </ul>
        </article>
      </div>
    </main>
  );
}
