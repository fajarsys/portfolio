// components/ProjectList.tsx
"use client";

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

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

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const techItems = project.meta.tech
    ? project.meta.tech.split(',').map((t) => t.trim()).filter(Boolean).slice(0, 3)
    : [];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{
        duration: 0.28,
        delay: Math.min(index * 0.04, 0.2),
        ease: [0.22, 1, 0.36, 1],
      }}
      whileTap={{ scale: 0.99 }}
    >
      <Link
        href={`/projects/${project.slug}`}
        className="group flex flex-col h-full border border-zinc-800 rounded-xl hover:border-zinc-600 hover:bg-[#18181b]/70 transition-[border-color,background-color] duration-200 bg-[#111113] overflow-hidden"
      >
        {/* Thumbnail Image Container */}
        <div className="h-44 w-full bg-[#09090b] overflow-hidden border-b border-zinc-800">
          {project.meta.image ? (
            <img
              src={project.meta.image}
              alt={project.meta.title || "Project thumbnail"}
              className="object-contain p-2 w-full h-full"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-zinc-950 text-zinc-500">
              <span className="text-xs font-mono">No preview</span>
            </div>
          )}
        </div>

        <div className="p-5 flex-1 flex flex-col">
          {/* Label Kategori & Arrow */}
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="font-mono text-xs text-zinc-400">
              {project.meta.category || "Project"}
            </span>
            <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-[#fafafa] transition-colors duration-150" strokeWidth={1.5} />
          </div>

          <h3 className="text-lg font-medium text-[#fafafa] mb-2 leading-snug group-hover:text-[#3b82f6] transition-colors duration-150">
            {project.meta.title}
          </h3>

          <p className="text-zinc-400 text-sm mb-5 line-clamp-3 flex-1 leading-relaxed">
            {project.meta.description}
          </p>

          {techItems.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-auto pt-3 border-t border-zinc-800/80">
              {techItems.map((tech) => (
                <span
                  key={tech}
                  className="text-xs font-mono bg-[#09090b] text-zinc-400 px-2 py-1 rounded-lg border border-zinc-800"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  );
}

export default function ProjectList({ projects }: { projects: Project[] }) {
  const [activeTab, setActiveTab] = useState("All");

  // Kumpulkan kategori secara otomatis dan urutkan secara terstruktur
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

  const filteredProjects = activeTab === "All"
    ? projects
    : projects.filter(p => p.meta.category === activeTab);

  return (
    <div>
      {/* --- CATEGORY PILL TABS --- */}
      <div className="flex flex-wrap gap-2 border-b border-zinc-800/80 mb-8 pb-5">
        {categories.map((category) => {
          const isActive = activeTab === category;
          return (
            <button
              key={category as string}
              type="button"
              onClick={() => setActiveTab(category as string)}
              className={`relative px-4 py-2 rounded-full text-xs font-medium transition-colors duration-150 cursor-pointer ${
                isActive
                  ? "text-[#09090b]"
                  : "text-zinc-400 border border-zinc-800 bg-[#111113] hover:text-[#fafafa] hover:border-zinc-600"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="categoryPill"
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 rounded-full bg-[#fafafa]"
                />
              )}
              <span className="relative z-10">{category as string}</span>
            </button>
          );
        })}
      </div>

      {/* --- GRID KARTU PROYEK --- */}
      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project: Project, index: number) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
