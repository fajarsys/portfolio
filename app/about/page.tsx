import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#09090b] text-[#fafafa]">
      {/* --- HERO SECTION --- */}
      <div className="border-b border-zinc-800/80 bg-[#09090b] py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] border border-zinc-800 bg-[#111113] text-xs font-mono text-zinc-400 hover:text-white hover:border-zinc-600 transition-colors mb-10"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Kembali ke Beranda
          </Link>

          <span className="text-zinc-400 font-mono text-xs uppercase tracking-widest mb-3 block">
            Personal Profile
          </span>

          <h1 className="text-4xl md:text-5xl font-semibold text-[#fafafa] mb-5 tracking-[-0.04em] leading-[1.08]">
            Tentang Saya
          </h1>

          <p className="text-lg text-zinc-400 max-w-2xl leading-relaxed">
            Junior DevOps Engineer yang membangun sistem lewat pendekatan hands-on homelab, automasi deployment, dan efisiensi infrastruktur.
          </p>
        </div>
      </div>

      {/* --- CONTENT SECTION --- */}
      <div className="max-w-4xl mx-auto px-6 py-16">
        <article className="prose prose-invert prose-blue max-w-none">
          <h2>Tentang & Pendekatan Kerja</h2>
          <p>
            Saya mahasiswa IT tingkat akhir dengan fokus pada DevOps dan administrasi sistem. Minat saya berkembang dari eksplorasi praktis: mengubah keterbatasan perangkat menjadi infrastruktur mandiri yang stabil. Dari eksperimen tersebut, saya mendalami pengelolaan Proxmox VE, orkestrasi container dengan K3s, serta routing jaringan aman melalui Cloudflare Tunnel dan Tailscale.
          </p>
          <p>
            Bagi saya, arsitektur yang baik harus reliabel, terukur, dan mudah direproduksi. Saat terjadi kendala atau downtime, prioritas saya adalah menganalisis akar masalah (root cause), memitigasi risiko dengan automasi, dan merancang sistem yang memiliki ketahanan tinggi.
          </p>
          
          <h2>Fokus & Keahlian</h2>
          <p>
            Terbiasa bekerja langsung di lingkungan Linux dan arsitektur self-hosted:
          </p>
          <ul>
            <li><strong>Infrastruktur & Orkestrasi:</strong> Proxmox VE, K3s (Kubernetes), Docker, LXC</li>
            <li><strong>Jaringan & Keamanan:</strong> Cloudflare Tunnel, Tailscale, Nginx Reverse Proxy</li>
            <li><strong>CI/CD & Otomasi:</strong> GitHub Actions, Bash Scripting, Webhooks</li>
            <li><strong>Pengembangan Web:</strong> Next.js, React, Node.js, Laravel</li>
          </ul>
        </article>
      </div>
    </main>
  );
}
