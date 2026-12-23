'use client';

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { X } from 'lucide-react';

interface PortfolioGalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  images: { src: string; alt: string }[];
  theme: 'dark' | 'light';
}

export function PortfolioGalleryModal({
  isOpen,
  onClose,
  title,
  images,
  theme,
}: PortfolioGalleryModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const isDark = theme === 'dark';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[950] flex items-center justify-center p-2 sm:p-4 md:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          dir="rtl"
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-gallery-modal-title"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal panel */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className={`relative z-10 w-full max-w-5xl max-h-[92vh] flex flex-col rounded-2xl md:rounded-3xl border shadow-2xl overflow-hidden ${
              isDark
                ? 'bg-[#13111A] border-[rgba(126,104,171,0.3)] text-[#EDE9F5]'
                : 'bg-white border-[rgba(126,104,171,0.22)] text-[#191424]'
            }`}
          >
            {/* Sticky Header */}
            <div
              className={`flex items-center justify-between gap-3 px-4 py-3.5 sm:px-5 sm:py-4 border-b shrink-0 ${
                isDark ? 'border-[rgba(126,104,171,0.18)]' : 'border-[rgba(126,104,171,0.15)]'
              }`}
            >
              <div className="min-w-0">
                <h2
                  id="portfolio-gallery-modal-title"
                  className="text-sm sm:text-base md:text-lg font-bold leading-snug truncate"
                >
                  {title}
                </h2>
                <p className="text-[11px] sm:text-xs text-[var(--muted)] mt-0.5">
                  {images.length} تصاميم — اسحب للأسفل لمشاهدة جميع الصور
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="إغلاق"
                id="btn-close-gallery-modal"
                className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                  isDark
                    ? 'bg-[rgba(255,255,255,0.08)] hover:bg-[rgba(255,255,255,0.16)] text-[#EDE9F5]'
                    : 'bg-[rgba(126,104,171,0.1)] hover:bg-[rgba(126,104,171,0.2)] text-[#191424]'
                }`}
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* Scrollable Gallery Body */}
            <div className="flex-1 overflow-y-auto p-3 sm:p-5 space-y-4 sm:space-y-5">
              {images.map((img, idx) => (
                <div
                  key={img.src}
                  className={`rounded-xl overflow-hidden border ${
                    isDark ? 'border-[rgba(126,104,171,0.2)] bg-[#0C0B10]' : 'border-[rgba(126,104,171,0.16)] bg-[#F7F5FA]'
                  }`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={2576}
                    height={1449}
                    className="w-full h-auto block select-none"
                    priority={idx === 0}
                  />
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
