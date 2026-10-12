// components/ProjectList.tsx
"use client"; // Wajib karena kita pakai tombol klik interaktif

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

export interface ProjectMeta {
  title?: string;
  description?: string;
  category?: string;
  tech?: string;
  image?: string;
  [key: string]: unknown;
}

export interface Project {
  slug: string;
  meta: ProjectMeta;
}

export default function ProjectList({ projects }: { projects: Project[] }) {
  // Set tab awal ke "All" (Semua)
  const [activeTab, setActiveTab] = useState("All");

  // 1. Kumpulkan semua kategori yang ada secara otomatis, lalu urutkan secara terstruktur
  const categoryOrder = ["Infrastructure", "Web Application", "Automation"];
  const dynamicCategories = Array.from(new Set(projects.map(p => p.meta.category || "Uncategorized")));
  dynamicCategories.sort((a, b) => {
    const idxA = categoryOrder.indexOf(a);
    const idxB = categoryOrder.indexOf(b);
    if (idxA !== -1 && idxB !== -1) return idxA - idxB;
    if (idxA !== -1) return -1;
    if (idxB !== -1) return 1;
    return a.localeCompare(b);
  });
  const categories = ["All", ...dynamicCategories];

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
            className={`relative text-lg font-medium transition-colors pb-4 -mb-[18px] ${
              activeTab === category 
                ? "text-blue-500" // Gaya saat aktif
                : "text-gray-500 hover:text-white" // Gaya saat tidak aktif
            }`}
          >
            {category as string}
            {activeTab === category && (
              <motion.div
                layoutId="activeTab"
                className="absolute bottom-0 left-0 right-0 h-[2px] bg-blue-500"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </button>
        ))}
      </div>

      {/* --- GRID KARTU PROYEK --- */}
      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project: Project) => (
            <motion.div
              key={project.slug}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
            >
              <Link 
                href={`/projects/${project.slug}`}
                className="group flex flex-col h-full border border-gray-800 rounded-2xl hover:border-gray-600 transition bg-black/40 relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-blue-500 to-purple-500 scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top z-10"></div>
                
                {/* Thumbnail Image Container */}
                <div className="h-48 w-full bg-gray-900 overflow-hidden relative border-b border-gray-800">
                  {project.meta.image ? (
                    <img 
                      src={project.meta.image} 
                      alt={project.meta.title || "Project thumbnail"} 
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800 text-gray-600">
                      <span className="text-sm font-mono tracking-widest">NO IMAGE YET</span>
                    </div>
                  )}
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  {/* Label Kategori */}
                  <span className="text-[10px] uppercase tracking-widest text-blue-400 font-bold mb-2 block">
                    {project.meta.category || "Project"}
                  </span>
      
                  <h3 className="text-xl font-bold text-white mb-3 tracking-tight">{project.meta.title}</h3>
                  
                  <p className="text-gray-400 text-sm mb-5 line-clamp-3 flex-1">
                    {project.meta.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mt-auto">
                    <span className="text-xs font-mono bg-gray-900/50 text-gray-400 px-3 py-1 rounded-full border border-gray-800">
                      🛠 {project.meta.tech}
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}