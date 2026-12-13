// app/blog/[project]/[slug]/page.tsx
import type { Metadata } from 'next';
import { getBlogPostBySlug, getProjectBySlug, getAllBlogPosts } from '@/lib/mdx';
import { MDXRemote } from 'next-mdx-remote/rsc';
import Link from 'next/link';
import ZoomableImage from '@/components/ZoomableImage';

interface PageProps {
  params: Promise<{ project: string; slug: string }>;
}

export async function generateStaticParams() {
  return getAllBlogPosts();
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { project, slug } = await params;
  try {
    const { meta } = getBlogPostBySlug(project, slug);
    return {
      title: `${meta.title || slug} | Fajar Budiman`,
      description: meta.description,
    };
  } catch {
    return {
      title: 'Blog | Fajar Budiman',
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
    return <ZoomableImage src={imageSrc} {...rest} />;
  },
};

export default async function BlogPost({ params }: PageProps) {
  const { project, slug } = await params;
  const { content, meta, projectSlug } = getBlogPostBySlug(project, slug);

  // Ambil judul project untuk breadcrumb
  let projectTitle = projectSlug;
  try {
    const projectData = getProjectBySlug(projectSlug);
    projectTitle = projectData.meta.title || projectSlug;
  } catch {
    projectTitle = projectSlug;
  }

  return (
    <main className="min-h-screen bg-[#09090b] text-[#fafafa]">
      {/* --- HERO SECTION --- */}
      <div className="border-b border-zinc-800/80 bg-[#09090b] py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-6">
          {/* Breadcrumb Navigation */}
          <nav className="flex items-center gap-2 text-xs font-mono mb-10 text-zinc-500">
            <Link href="/" className="text-zinc-400 hover:text-white transition-colors">
              Beranda
            </Link>
            <span>/</span>
            <Link href={`/projects/${projectSlug}`} className="text-zinc-400 hover:text-white transition-colors">
              {projectTitle}
            </Link>
            <span>/</span>
            <span className="text-zinc-200">Blog</span>
          </nav>

          <span className="text-emerald-400 font-mono text-xs uppercase tracking-widest mb-3 block">
            Development Blog
          </span>

          <h1 className="text-3xl md:text-5xl font-semibold text-[#fafafa] mb-5 tracking-[-0.04em] leading-[1.08]">
            {meta.title}
          </h1>

          {meta.description && (
            <p className="text-lg text-zinc-400 max-w-2xl leading-relaxed mb-6">
              {meta.description}
            </p>
          )}

          <div className="flex items-center gap-4 text-sm text-gray-500">
            {meta.date && (
              <time className="flex items-center gap-2">
                <span>📅</span>
                {new Date(meta.date).toLocaleDateString('id-ID', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </time>
            )}
          </div>
        </div>
      </div>

      {/* --- CONTENT SECTION --- */}
      <div className="max-w-4xl mx-auto px-6 py-16">
        <article className="prose prose-invert prose-blue max-w-none">
          <MDXRemote source={content} components={mdxComponents} />
        </article>
      </div>

      {/* --- FOOTER NAV --- */}
      <div className="max-w-4xl mx-auto px-6 py-20 border-t border-zinc-800/80 text-center">
        <Link
          href={`/projects/${projectSlug}`}
          className="inline-flex items-center justify-center rounded-full border border-zinc-800 bg-[#111113] hover:border-zinc-600 text-zinc-200 hover:text-white font-medium text-sm py-2.5 px-6 transition-colors"
        >
          ← Kembali ke {projectTitle}
        </Link>
      </div>
    </main>
  );
}
