import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const contentDirectory = path.join(process.cwd(), 'content');
const blogDirectory = path.join(contentDirectory, 'blog');

export interface ProjectMeta {
  title?: string;
  description?: string;
  category?: string;
  tech?: string;
  image?: string;
  date?: string;
  [key: string]: unknown;
}

export interface Project {
  slug: string;
  meta: ProjectMeta;
}

export interface ProjectDetail extends Project {
  content: string;
}

export interface BlogPostMeta {
  title?: string;
  description?: string;
  date?: string;
  [key: string]: unknown;
}

export interface BlogPost {
  slug: string;
  projectSlug: string;
  meta: BlogPostMeta;
}

export interface BlogPostDetail extends BlogPost {
  content: string;
}

export function getProjects(): Project[] {
  const entries = fs.readdirSync(contentDirectory);
  
  return entries
    .filter((entry) => entry.endsWith('.mdx'))
    .map((fileName) => {
      const slug = fileName.replace(/\.mdx$/, '');
      const fullPath = path.join(contentDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const { data, content } = matter(fileContents);

      let image = (data.image as string | undefined);
      if (!image) {
        const imageMatch = content.match(/!\[.*?\]\((.*?)\)/);
        if (imageMatch && imageMatch[1]) {
          image = imageMatch[1];
        }
      }

      return {
        slug,
        meta: { ...data, image } as ProjectMeta,
      };
    })
    .sort((a, b) => {
      const dateA = new Date(a.meta.date || 0).getTime();
      const dateB = new Date(b.meta.date || 0).getTime();
      return dateB - dateA;
    });
}

export function getAllProjectSlugs(): { slug: string }[] {
  if (!fs.existsSync(contentDirectory)) return [];
  return fs.readdirSync(contentDirectory)
    .filter((entry) => entry.endsWith('.mdx'))
    .map((file) => ({ slug: file.replace(/\.mdx$/, '') }));
}

export function getProjectBySlug(slug: string): ProjectDetail {
  const realSlug = slug.replace(/\.mdx$/, '');
  const fullPath = path.join(contentDirectory, `${realSlug}.mdx`);
  
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);

  return {
    slug: realSlug,
    meta: data as ProjectMeta,
    content
  };
}

export function getBlogPostsByProject(projectSlug: string): BlogPost[] {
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
        meta: data as BlogPostMeta,
      };
    })
    .sort((a, b) => {
      const dateA = new Date(a.meta.date || 0).getTime();
      const dateB = new Date(b.meta.date || 0).getTime();
      return dateB - dateA;
    });
}

export function getAllBlogPosts(): { project: string; slug: string }[] {
  if (!fs.existsSync(blogDirectory)) return [];
  const projects = fs.readdirSync(blogDirectory, { withFileTypes: true });

  const posts: { project: string; slug: string }[] = [];
  for (const projectDir of projects) {
    if (!projectDir.isDirectory()) continue;
    const projectSlug = projectDir.name;
    const fullProjectPath = path.join(blogDirectory, projectSlug);
    const files = fs.readdirSync(fullProjectPath).filter((f) => f.endsWith('.mdx'));
    for (const file of files) {
      posts.push({
        project: projectSlug,
        slug: file.replace(/\.mdx$/, ''),
      });
    }
  }
  return posts;
}

export function getBlogPostBySlug(projectSlug: string, blogSlug: string): BlogPostDetail {
  const realSlug = blogSlug.replace(/\.mdx$/, '');
  const fullPath = path.join(blogDirectory, projectSlug, `${realSlug}.mdx`);

  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);

  return {
    slug: realSlug,
    projectSlug,
    meta: data as BlogPostMeta,
    content,
  };
}