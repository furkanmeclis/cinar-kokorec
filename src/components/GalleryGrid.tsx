"use client";

import React, { useState, useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight, Expand } from "lucide-react";

export interface GalleryItem {
  src: string;
  caption: string;
}

export function GalleryGrid({
  items,
  compact = false,
}: {
  items: GalleryItem[];
  compact?: boolean;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visibleItems = compact ? items.slice(0, 6) : items;

  const close = useCallback(() => setActiveIndex(null), []);
  const prev = useCallback(() => {
    setActiveIndex((idx) =>
      idx === null ? null : (idx - 1 + visibleItems.length) % visibleItems.length
    );
  }, [visibleItems.length]);
  const next = useCallback(() => {
    setActiveIndex((idx) =>
      idx === null ? null : (idx + 1) % visibleItems.length
    );
  }, [visibleItems.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, close, prev, next]);

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map((item, idx) => {
          const isFeature = !compact && (idx === 0 || idx === 4);
          return (
            <button
              key={item.src + idx}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`group relative overflow-hidden rounded-2xl border border-[rgba(244,239,230,0.1)] bg-[#171310] text-left focus:outline-none focus:ring-2 focus:ring-[#e85d04] ${
                isFeature ? "sm:col-span-2 lg:col-span-1 aspect-[4/3]" : "aspect-[4/3]"
              }`}
            >
              <img
                src={item.src}
                alt={item.caption}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0e0c0a]/90 via-[#0e0c0a]/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                <div>
                  <span className="font-mono-tabular text-[10px] uppercase tracking-[0.2em] text-[#d99b26]">
                    0{idx + 1} / Çınar Tezgah
                  </span>
                  <p className="mt-0.5 text-sm font-semibold text-[#f4efe6]">
                    {item.caption}
                  </p>
                </div>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 bg-black/40 text-[#f4efe6] opacity-80 transition group-hover:border-[#e85d04] group-hover:bg-[#e85d04] group-hover:text-[#0e0c0a] group-hover:opacity-100">
                  <Expand className="h-3.5 w-3.5" />
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      {activeIndex !== null && visibleItems[activeIndex] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 backdrop-blur-md"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Kapat"
            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#171310] text-[#f4efe6] hover:border-[#e85d04] hover:text-[#e85d04]"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Önceki"
            className="absolute left-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#171310]/90 text-[#f4efe6] hover:border-[#e85d04]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div
            className="relative max-h-[85vh] max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-[#171310]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={visibleItems[activeIndex].src}
              alt={visibleItems[activeIndex].caption}
              className="max-h-[75vh] w-auto max-w-full object-contain mx-auto"
            />
            <div className="flex items-center justify-between border-t border-white/10 px-5 py-3.5">
              <p className="text-sm font-medium text-[#f4efe6]">
                {visibleItems[activeIndex].caption}
              </p>
              <span className="font-mono-tabular text-xs text-[#b6ab9c]">
                {activeIndex + 1} / {visibleItems.length}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Sonraki"
            className="absolute right-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#171310]/90 text-[#f4efe6] hover:border-[#e85d04]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </>
  );
}
