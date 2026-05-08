import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

// Menentukan rute absolut ke folder 'content'
const contentDirectory = path.join(process.cwd(), 'content');

// 1. Mengambil semua daftar proyek (Untuk Halaman Home)
export function getProjects() {
  const fileNames = fs.readdirSync(contentDirectory);
  
  return fileNames.map((fileName) => {
    // Menghapus ekstensi .mdx untuk menghasilkan slug URL
    const slug = fileName.replace(/\.mdx$/, '');
    
    // Membaca isi file berdasarkan path
    const fullPath = path.join(contentDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    
    // Mengekstrak Frontmatter (metadata bagian atas file mdx)
    const { data } = matter(fileContents);

    return {
      slug,
      meta: data, 
    };
  });
}

// 2. Mengambil detail spesifik satu proyek berdasarkan URL/slug (Untuk Halaman Detail)
export function getProjectBySlug(slug: string) {
  const realSlug = slug.replace(/\.mdx$/, '');
  const fullPath = path.join(contentDirectory, `${realSlug}.mdx`);
  
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  
  // Mengekstrak Frontmatter (data) dan isi tulisan (content)
  const { data, content } = matter(fileContents);

  return { 
    slug: realSlug, 
    meta: data, 
    content 
  };
}