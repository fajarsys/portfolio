// app/projects/[slug]/page.tsx
import type { Metadata } from 'next';
import { getProjectBySlug, getBlogPostsByProject, getAllProjectSlugs } from '@/lib/mdx';
import { MDXRemote } from 'next-mdx-remote/rsc';
import Link from 'next/link';
import ZoomableImage from '@/components/ZoomableImage';

const eagerImageSources = new Set([
  '/images/other/arsitektur-homelab-k3s.png',
]);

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
  img: (props: React.ImgHTMLAttributes<HTMLImageElement>) => {
    const { src, ...rest } = props;
    // Ensure src is a string; if it's undefined, we'll pass an empty string (ZoomableImage will handle falsy)
    // If it's a Blob, convert to object URL (though unlikely in MDX)
    let imageSrc: string = '';
    if (typeof src === 'string') {
      imageSrc = src;
    } else if (src instanceof Blob) {
      imageSrc = URL.createObjectURL(src);
    }
    // Remove loading from rest to avoid conflict with ZoomableImage's hardcoded loading
    delete rest.loading;
    // We'll need to revoke the object URL if we created one.
    // Since we can't easily do that here without a ref, we'll rely on the fact that Blob is unlikely.
    // For safety, we could add a cleanup in ZoomableImage, but we'll skip for now.
    return (
      <ZoomableImage
        src={imageSrc}
        loading={eagerImageSources.has(imageSrc) ? 'eager' : 'lazy'}
        {...rest}
      />
    );
  },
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
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] border border-zinc-800 bg-[#111113] text-xs font-mono text-zinc-400 hover:text-white hover:border-zinc-600 transition-colors mb-10"
          >
            ← Kembali ke Beranda
          </Link>

          <span className="text-zinc-400 font-mono text-xs uppercase tracking-widest mb-3 block">
            {meta.category || "Project Showcase"}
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
                className="px-2.5 py-1 rounded-[6px] bg-[#111113] border border-zinc-800 text-xs font-mono text-zinc-300"
              >
                {item.trim()}
              </span>
            ))}
          </div>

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
        <div className="max-w-4xl mx-auto px-6 py-16 border-t border-gray-800">
          <div className="mb-8">
            <span className="text-emerald-400 font-mono text-sm uppercase tracking-widest mb-2 block">
              📝 Development Blog
            </span>
            <h3 className="text-2xl font-bold text-white">
              Perjalanan Pengembangan
            </h3>
            <p className="text-gray-400 mt-2">
              Cerita di balik layar, tantangan, dan solusi selama membangun proyek ini.
            </p>
          </div>
          
          <div className="space-y-4">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${slug}/${post.slug}`}
                className="group block p-5 rounded-xl border border-gray-800 bg-gray-900/50 hover:border-emerald-500/50 hover:bg-gray-900 transition-all duration-300"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h4 className="text-lg font-semibold text-white group-hover:text-emerald-400 transition-colors">
                      {post.meta.title}
                    </h4>
                    {post.meta.description && (
                      <p className="text-sm text-gray-400 mt-1 line-clamp-2">
                        {post.meta.description}
                      </p>
                    )}
                  </div>
                  {post.meta.date && (
                    <time className="text-xs text-gray-500 whitespace-nowrap mt-1">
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
        <span className="font-mono text-xs uppercase tracking-widest text-zinc-500 block mb-3">
          Collaboration
        </span>
        <h3 className="text-2xl font-semibold tracking-[-0.02em] text-[#fafafa] mb-6">
          Tertarik dengan proyek ini?
        </h3>
        <Link
          href="mailto:budimanfajar145@gmail.com"
          className="inline-flex items-center justify-center rounded-full bg-[#fafafa] text-[#09090b] hover:bg-zinc-200 font-medium text-sm py-2.5 px-6 transition-colors"
        >
          Hubungi Saya
        </Link>
      </div>
    </main>
  );
}
