"use client";

import React from "react";
import { Link } from "@/lib/navigation";
import { Camera, QrCode } from "lucide-react";
import { site } from "@/lib/content";
import { GalleryGrid } from "@/components/GalleryGrid";

export default function GaleriPage() {
  return (
    <div className="relative min-h-screen pt-28 pb-24">
      <div className="charcoal-grain absolute inset-0 opacity-40 pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-theme-card px-4 py-1.5">
              <Camera className="h-3.5 w-3.5 text-accent" />
              <span className="font-mono-tabular text-xs uppercase tracking-[0.2em] text-theme-ink">
                Tezgah & Sunum Arşivi
              </span>
            </div>
            <h1 className="font-display text-5xl font-extrabold uppercase tracking-tight text-theme-ink sm:text-6xl">
              Galeri
            </h1>
            <p className="text-base text-theme-muted">
              Lezzetli ve kaliteli Çınar Kokoreçleri — büyütmek için fotoğraflara tıklayın.
            </p>
          </div>

          <Link
            href="/menu"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-on-accent hover:bg-accent-hot"
          >
            <QrCode className="h-4 w-4" />
            <span>QR Menüyü Gör</span>
          </Link>
        </div>

        <GalleryGrid items={site.gallery} />
      </div>
    </div>
  );
}
