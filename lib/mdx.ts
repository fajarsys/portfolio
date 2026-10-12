import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

// Menentukan rute absolut ke folder 'content'
const contentDirectory = path.join(process.cwd(), 'content');
const blogDirectory = path.join(contentDirectory, 'blog');

// 1. Mengambil semua daftar proyek (Untuk Halaman Home)
export function getProjects() {
  const entries = fs.readdirSync(contentDirectory);
  
  return entries
    .filter((entry) => entry.endsWith('.mdx'))
    .map((fileName) => {
      const slug = fileName.replace(/\.mdx$/, '');
      const fullPath = path.join(contentDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const { data, content } = matter(fileContents);

      let image = data.image;
      if (!image) {
        const imageMatch = content.match(/!\[.*?\]\((.*?)\)/);
        if (imageMatch && imageMatch[1]) {
          image = imageMatch[1];
        }
      }

      return {
        slug,
        meta: { ...data, image }, 
      };
    })
    .sort((a, b) => {
      const metaA = a.meta as Record<string, any>;
      const metaB = b.meta as Record<string, any>;
      const dateA = new Date(metaA.date || 0).getTime();
      const dateB = new Date(metaB.date || 0).getTime();
      return dateB - dateA;
    });
}

// 2. Mengambil detail spesifik satu proyek berdasarkan URL/slug (Untuk Halaman Detail)
export function getProjectBySlug(slug: string) {
  const realSlug = slug.replace(/\.mdx$/, '');
  const fullPath = path.join(contentDirectory, `${realSlug}.mdx`);
  
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);

  return { 
    slug: realSlug, 
    meta: data, 
    content 
  };
}

// 3. Mengambil semua blog posts yang terkait dengan satu project
export function getBlogPostsByProject(projectSlug: string) {
  const projectBlogDir = path.join(blogDirectory, projectSlug);
  
  if (!fs.existsSync(projectBlogDir)) {
    return [];
  }

  const fileNames = fs.readdirSync(projectBlogDir)
    .filter((file) => file.endsWith('.mdx'));

  return fileNames
    .map((fileName) => {
      const slug = fileName.replace(/\.mdx$/, '');
      const fullPath = path.join(projectBlogDir, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const { data } = matter(fileContents);

      return {
        slug,
        projectSlug,
        meta: data,
      };
    })
    .sort((a, b) => {
      const dateA = new Date(a.meta.date || 0).getTime();
      const dateB = new Date(b.meta.date || 0).getTime();
      return dateB - dateA;
    });
}

// 4. Mengambil detail spesifik satu blog post berdasarkan project slug dan blog slug
export function getBlogPostBySlug(projectSlug: string, blogSlug: string) {
  const realSlug = blogSlug.replace(/\.mdx$/, '');
  const fullPath = path.join(blogDirectory, projectSlug, `${realSlug}.mdx`);

  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);

  return {
    slug: realSlug,
    projectSlug,
    meta: data,
    content,
  };
}