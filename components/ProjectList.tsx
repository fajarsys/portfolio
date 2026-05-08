// components/ProjectList.tsx
"use client"; // Wajib karena kita pakai tombol klik interaktif

import { useState } from 'react';
import Link from 'next/link';

export default function ProjectList({ projects }: { projects: any[] }) {
  // Set tab awal ke "All" (Semua)
  const [activeTab, setActiveTab] = useState("All");

  // 1. Kumpulkan semua kategori yang ada secara otomatis, lalu hapus duplikat
  const categories = ["All", ...Array.from(new Set(projects.map(p => p.meta.category || "Uncategorized")))];

  // 2. Saring (filter) proyek berdasarkan tab yang sedang aktif
  const filteredProjects = activeTab === "All" 
    ? projects 
    : projects.filter(p => p.meta.category === activeTab);

  return (
    <div>
      {/* --- NAVBAR KATEGORI --- */}
      <div className="flex flex-wrap gap-6 border-b border-gray-800 mb-8 pb-4">
        {categories.map((category) => (
          <button
            key={category as string}
            onClick={() => setActiveTab(category as string)}
            className={`text-lg font-medium transition-colors ${
              activeTab === category 
                ? "text-blue-500 border-b-2 border-blue-500 pb-4 -mb-[18px]" // Gaya saat aktif
                : "text-gray-500 hover:text-white" // Gaya saat tidak aktif
            }`}
          >
            {category as string}
          </button>
        ))}
      </div>

      {/* --- GRID KARTU PROYEK --- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {filteredProjects.map((project: any) => (
          <Link 
            key={project.slug} 
            href={`/projects/${project.slug}`}
            className="group block border border-gray-800 p-6 rounded-2xl hover:border-gray-600 transition bg-black/40 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-blue-500 to-purple-500 scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top"></div>
            
            {/* Label Kategori Kecil di Atas Judul */}
            <span className="text-[10px] uppercase tracking-widest text-blue-400 font-bold mb-2 block">
              {project.meta.category || "Project"}
            </span>

            <h3 className="text-xl font-bold text-white mb-3 tracking-tight">{project.meta.title}</h3>
            
            <p className="text-gray-400 text-sm mb-5 line-clamp-3">
              {project.meta.description}
            </p>
            
            <div className="flex flex-wrap gap-2">
              <span className="text-xs font-mono bg-gray-900 text-gray-400 px-3 py-1 rounded-full border border-gray-800">
                🛠 {project.meta.tech}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}