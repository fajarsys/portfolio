// app/projects/[slug]/page.tsx
import type { Metadata } from 'next';
import { getProjectBySlug, getBlogPostsByProject, getAllProjectSlugs } from '@/lib/mdx';
import { MDXRemote } from 'next-mdx-remote/rsc';
import Link from 'next/link';
import { Code2, ExternalLink } from 'lucide-react';
import ZoomableImage from '@/components/ZoomableImage';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllProjectSlugs();
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const { meta } = getProjectBySlug(slug);
    return {
      title: `${meta.title || slug} | Fajar Budiman`,
      description: meta.description,
    };
  } catch {
    return {
      title: 'Project | Fajar Budiman',
    };
  }
}

const mdxComponents = {
  img: ZoomableImage,
};

export default async function ProjectDetail({ params }: PageProps) {
  const { slug } = await params;
  const { content, meta } = getProjectBySlug(slug);
  const blogPosts = getBlogPostsByProject(slug);

  return (
    <main className="min-h-screen bg-[#09090b] text-[#fafafa]">
      {/* --- HERO SECTION --- */}
      <div className="border-b border-zinc-800/80 bg-[#09090b] py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-zinc-800 bg-[#111113] text-xs font-mono text-zinc-400 hover:text-[#fafafa] hover:border-zinc-600 transition-colors mb-10"
          >
            ← Kembali ke Beranda
          </Link>

          <span className="text-zinc-400 font-mono text-xs mb-3 block">
            {meta.category || "Project showcase"}
          </span>

          <h1 className="text-4xl md:text-5xl font-semibold text-[#fafafa] mb-5 tracking-[-0.04em] leading-[1.08]">
            {meta.title}
          </h1>

          <p className="text-lg text-zinc-400 max-w-2xl leading-relaxed mb-8">
            {meta.description}
          </p>

          <div className="flex flex-wrap gap-2">
            {meta.tech?.split(',').map((item: string) => (
              <span
                key={item}
                className="px-3 py-1 rounded-lg bg-[#111113] border border-zinc-800 text-xs font-mono text-zinc-300"
              >
                {item.trim()}
              </span>
            ))}
          </div>

          {(typeof meta.demo === 'string' || typeof meta.repo === 'string') && (
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {typeof meta.demo === 'string' && (
                <Link
                  href={meta.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#fafafa] text-[#09090b] hover:bg-zinc-200 px-4 py-2 text-xs font-medium transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>Live Site</span>
                </Link>
              )}
              {typeof meta.repo === 'string' && (
                <Link
                  href={meta.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-[#111113] text-zinc-300 hover:border-zinc-600 hover:text-[#fafafa] px-4 py-2 text-xs font-medium transition-colors"
                >
                  <Code2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>Source Code</span>
                </Link>
              )}
            </div>
          )}

          {/* --- COVER IMAGE --- */}
          {meta.image && (
            <div className="mt-12 w-full">
              <ZoomableImage 
                src={meta.image} 
                alt={meta.title || "Project Cover Image"} 
              />
            </div>
          )}
        </div>
      </div>

      {/* --- CONTENT SECTION --- */}
      <div className="max-w-4xl mx-auto px-6 py-16">
        <article className="prose prose-invert prose-blue max-w-none">
          <MDXRemote source={content} components={mdxComponents} />
        </article>
      </div>

      {/* --- BLOG POSTS SECTION --- */}
      {blogPosts.length > 0 && (
        <div className="max-w-4xl mx-auto px-6 py-16 border-t border-zinc-800/80">
          <div className="mb-8">
            <span className="text-zinc-400 font-mono text-xs mb-2 block">
              Development blog
            </span>
            <h3 className="text-2xl font-semibold text-[#fafafa] tracking-[-0.02em]">
              Perjalanan Pengembangan
            </h3>
            <p className="text-zinc-400 text-sm mt-2">
              Cerita di balik layar, tantangan, dan solusi selama membangun proyek ini.
            </p>
          </div>
          
          <div className="space-y-4">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${slug}/${post.slug}`}
                className="group block p-5 rounded-xl border border-zinc-800 bg-[#111113] hover:border-zinc-600 hover:bg-[#18181b]/70 transition-colors duration-200"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h4 className="text-lg font-medium text-[#fafafa] group-hover:text-[#3b82f6] transition-colors">
                      {post.meta.title}
                    </h4>
                    {post.meta.description && (
                      <p className="text-sm text-zinc-400 mt-1 line-clamp-2">
                        {post.meta.description}
                      </p>
                    )}
                  </div>
                  {post.meta.date && (
                    <time className="text-xs font-mono text-zinc-500 whitespace-nowrap mt-1 tabular-nums">
                      {new Date(post.meta.date).toLocaleDateString('id-ID', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </time>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* --- FOOTER CTA --- */}
      <div className="max-w-4xl mx-auto px-6 py-20 border-t border-zinc-800/80 text-center">
        <span className="font-mono text-xs text-zinc-500 block mb-3">
          Collaboration
        </span>
        <h3 className="text-2xl font-semibold tracking-[-0.02em] text-[#fafafa] mb-6">
          Tertarik dengan proyek ini?
        </h3>
        <Link
          href="mailto:budimanfajar145@gmail.com"
          className="inline-flex items-center justify-center rounded-full bg-[#fafafa] text-[#09090b] hover:bg-zinc-200 font-medium text-sm py-2 px-6 transition-colors"
        >
          Hubungi Saya
        </Link>
      </div>
    </main>
  );
}
