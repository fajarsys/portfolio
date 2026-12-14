// components/ZoomableImage.tsx
"use client";

import { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ZoomIn, ZoomOut, RotateCcw, X } from 'lucide-react';
import Image from 'next/image';

type ZoomableImageProps = Omit<
  React.ImgHTMLAttributes<HTMLImageElement>,
  'src' | 'width' | 'height' | 'loading'
> & {
  src?: string;
  loading?: 'eager' | 'lazy';
};

export default function ZoomableImage({ 
  alt, 
  src, 
  className, 
  loading = 'eager',
  ...props 
}: ZoomableImageProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scale, setScale] = useState(1);
  // Reset zoom scale saat modal dibuka atau ditutup
  const handleOpen = () => {
    setScale(1);
    setIsOpen(true);
  };

  const handleClose = useCallback(() => {
    setIsOpen(false);
    setScale(1);
  }, []);

  const handleZoomIn = (e: React.MouseEvent) => {
    e.stopPropagation();
    setScale((prev) => Math.min(prev + 0.3, 2.5));
  };

  const handleZoomOut = (e: React.MouseEvent) => {
    e.stopPropagation();
    setScale((prev) => Math.max(prev - 0.3, 1));
  };

  const handleResetZoom = (e: React.MouseEvent) => {
    e.stopPropagation();
    setScale(1);
  };

  // Keyboard shortcut listener: ESC untuk keluar, +/- untuk zoom
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      } else if (e.key === '+' || e.key === '=') {
        setScale((prev) => Math.min(prev + 0.3, 2.5));
      } else if (e.key === '-') {
        setScale((prev) => Math.max(prev - 0.3, 1));
      }
    };

    // Lock body scroll saat modal aktif
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, handleClose]);

  if (!src) return null;

  // Modal Lightbox yang di-portal langsung ke document.body agar tidak bersarang di dalam <p>
  const modalContent = (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 backdrop-blur-lg p-2 sm:p-6"
          onClick={handleClose}
        >
          {/* Top Toolbar */}
          <div
            className="absolute top-4 right-4 sm:top-6 sm:right-6 flex items-center gap-2 z-20"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-1 bg-zinc-900/90 border border-gray-800 rounded-full px-2 py-1 shadow-xl">
              <button
                type="button"
                onClick={handleZoomOut}
                disabled={scale <= 1}
                className="p-1.5 rounded-full text-gray-400 hover:text-white disabled:opacity-30 disabled:hover:text-gray-400 transition cursor-pointer"
                title="Perkecil (-)"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono text-gray-400 px-1 min-w-[3rem] text-center">
                {Math.round(scale * 100)}%
              </span>
              <button
                type="button"
                onClick={handleZoomIn}
                disabled={scale >= 2.5}
                className="p-1.5 rounded-full text-gray-400 hover:text-white disabled:opacity-30 disabled:hover:text-gray-400 transition cursor-pointer"
                title="Perbesar (+)"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              {scale !== 1 && (
                <button
                  type="button"
                  onClick={handleResetZoom}
                  className="p-1.5 rounded-full text-gray-400 hover:text-white transition cursor-pointer"
                  title="Reset Zoom"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="p-2 rounded-full bg-zinc-900/90 hover:bg-zinc-800 text-gray-300 hover:text-white border border-gray-800 transition shadow-xl cursor-pointer"
              title="Tutup (Esc)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Container Gambar Modal */}
          <div
            className={`w-full h-full flex overflow-auto p-3 sm:p-6 select-none ${
              scale > 1 ? 'items-start justify-start' : 'items-center justify-center'
            }`}
            onClick={handleClose}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex flex-col items-center justify-center m-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                unoptimized
                loading="lazy"
                width={800}
                height={450}
                src={src}
                alt={alt || "Diagram Detail"}
                style={
                  scale > 1
                    ? { width: `${Math.round(scale * 92)}vw`, maxWidth: 'none', maxHeight: 'none' }
                    : undefined
                }
                className={`${
                  scale === 1 ? 'max-w-[92vw] max-h-[78vh] w-auto h-auto' : 'h-auto'
                } object-contain rounded-xl shadow-2xl border border-zinc-800 bg-zinc-950 transition-[width] duration-150`}
                {...props}
              />

              {alt && (
                <div className="mt-3 px-4 py-1.5 rounded-full bg-zinc-900/90 border border-zinc-800 text-xs text-zinc-300 font-mono shadow-lg text-center max-w-[90vw] sm:max-w-xl truncate">
                  {alt}
                </div>
              )}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      {/* 
        Gunakan <span> dengan display block alih-alih <figure> atau <div>.
        Ini mencegah error hydration Next.js karena markdown membungkus <img> di dalam tag <p>.
      */}
      <span className="block my-8 group">
        <span
          onClick={handleOpen}
          className="block relative rounded-2xl overflow-hidden border border-gray-800/80 bg-zinc-950/60 cursor-zoom-in transition-all duration-300 hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-500/10"
        >
            <Image unoptimized loading={loading} width={800} height={450}
              src={src}
              alt={alt || "Diagram Arsitektur"}
              className={`w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.01] ${className || ''}`}
              {...props}
            />

          {/* Badge Petunjuk Klik */}
          <span className="absolute bottom-3 right-3 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/10 text-xs font-medium text-gray-200 opacity-90 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-200 pointer-events-none shadow-lg">
            <ZoomIn className="w-3.5 h-3.5 text-blue-400" />
            <span>Klik untuk perbesar</span>
          </span>
        </span>

        {alt && (
          <span className="block text-center text-xs text-gray-400 mt-2.5 font-mono">
            {alt}
          </span>
        )}
      </span>

      {/* Render modal langsung di document.body via portal */}
      {typeof window !== 'undefined' && createPortal(modalContent, document.body)}
    </>
  );
}
