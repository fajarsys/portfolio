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
    <main className="min-h-screen bg-[#0A0A0A] text-[#ededed]">
      {/* --- HERO SECTION --- */}
      <div className="border-b border-gray-800 bg-black/20 py-20">
        <div className="max-w-4xl mx-auto px-6">
          {/* Breadcrumb Navigation */}
          <nav className="flex items-center gap-2 text-sm mb-8 text-gray-400">
            <Link href="/" className="text-blue-500 hover:underline">
              Beranda
            </Link>
            <span>→</span>
            <Link href={`/projects/${projectSlug}`} className="text-blue-500 hover:underline">
              {projectTitle}
            </Link>
            <span>→</span>
            <span className="text-gray-300">Blog</span>
          </nav>
          
          <span className="text-emerald-400 font-mono text-sm uppercase tracking-widest mb-4 block">
            📝 Development Blog
          </span>
          
          <h1 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tighter">
            {meta.title}
          </h1>
          
          {meta.description && (
            <p className="text-xl text-gray-400 max-w-2xl leading-relaxed mb-6">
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
      <div className="max-w-4xl mx-auto px-6 py-20 border-t border-gray-800 text-center">
        <Link 
          href={`/projects/${projectSlug}`}
          className="inline-block bg-gray-800 hover:bg-gray-700 text-white font-bold py-3 px-8 rounded-xl transition"
        >
          ← Kembali ke {projectTitle}
        </Link>
      </div>
    </main>
  );
}
