// app/projects/[slug]/page.tsx
import { getProjectBySlug } from '@/lib/mdx';
import { MDXRemote } from 'next-mdx-remote/rsc';
import Link from 'next/link';

export default async function ProjectDetail({ params }: { params: { slug: string } }) {
  const { slug } = await params;
  const { content, meta } = getProjectBySlug(slug);

  return (
    <main className="min-h-screen bg-[#0A0A0A] text-[#ededed]">
      {/* --- HERO SECTION --- */}
      <div className="border-b border-gray-800 bg-black/20 py-20">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/" className="text-blue-500 hover:underline mb-8 block text-sm">
            ← Kembali ke Beranda
          </Link>
          
          <span className="text-blue-400 font-mono text-sm uppercase tracking-widest mb-4 block">
            {meta.category || "Project Showcase"}
          </span>
          
          <h1 className="text-5xl md:text-6xl font-black text-white mb-6 tracking-tighter">
            {meta.title}
          </h1>
          
          <p className="text-xl text-gray-400 max-w-2xl leading-relaxed mb-8">
            {meta.description}
          </p>

          <div className="flex flex-wrap gap-3">
            {meta.tech?.split(',').map((item: string) => (
              <span key={item} className="px-4 py-2 rounded-full bg-gray-900 border border-gray-800 text-xs font-mono">
                {item.trim()}
              </span>
            ))}
          </div>

          {/* --- COVER IMAGE --- */}
          {meta.image && (
            <div className="mt-16 w-full rounded-2xl overflow-hidden border border-gray-800 shadow-2xl relative bg-gray-900">
              <img 
                src={meta.image} 
                alt={meta.title || "Project Cover Image"} 
                className="w-full h-auto max-h-[500px] object-cover hover:scale-[1.02] transition-transform duration-700"
              />
            </div>
          )}
        </div>
      </div>

      {/* --- CONTENT SECTION --- */}
      <div className="max-w-4xl mx-auto px-6 py-16">
        {/* 'prose' adalah class dari plugin typography untuk merapikan MDX */}
        <article className="prose prose-invert prose-blue max-w-none">
          <MDXRemote source={content} />
        </article>
      </div>

      {/* --- FOOTER CTA --- */}
      <div className="max-w-4xl mx-auto px-6 py-20 border-t border-gray-800 text-center">
        <h3 className="text-2xl font-bold mb-4">Tertarik dengan proyek ini?</h3>
        <Link 
          href="mailto:budimanfajar145@gmail.com" 
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl transition"
        >
          Hubungi Saya
        </Link>
      </div>
    </main>
  );
}