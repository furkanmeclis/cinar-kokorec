"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, ArrowUpRight, QrCode, Flame } from "lucide-react";
import siteData from "@/data/site.json";
import menuData from "@/data/menu.json";

export function SiteFooter() {
  const branches = [menuData.branches.duacinari, menuData.branches.ozluce];

  return (
    <footer className="relative border-t border-[rgba(244,239,230,0.11)] bg-[#0b0908] text-[#b6ab9c]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <img
                src={siteData.brand.logo}
                alt="Çınar Kokoreç"
                className="h-14 w-auto object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed text-[#b6ab9c] max-w-sm">
              1991’den bu yana Bursa’da yüksek hijyen standartları ve odun ateşi ustalığıyla
              kuzu kokoreç, zırh kıyması kebap ve geleneksel lezzetler sunuyoruz.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 rounded-full bg-[#e85d04] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#0e0c0a] transition hover:bg-[#ff7b1c]"
              >
                <QrCode className="h-3.5 w-3.5" />
                <span>QR Menüye Git</span>
              </Link>
              <a
                href={siteData.brand.wholesaleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(244,239,230,0.16)] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#f4efe6] transition hover:border-[#d99b26] hover:text-[#d99b26]"
              >
                <span>Toptan Kokoreç</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Branches */}
          {branches.map((branch) => (
            <div key={branch.id} className="lg:col-span-3 space-y-3.5">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#51af0e]" />
                <h3 className="font-display text-lg font-bold uppercase tracking-wider text-[#f4efe6]">
                  {branch.name}
                </h3>
              </div>
              <ul className="space-y-2.5 text-sm">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#e85d04]" />
                  <a
                    href={branch.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#f4efe6] transition-colors"
                  >
                    {branch.address}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#51af0e]" />
                  <a
                    href={branch.phoneHref}
                    className="font-mono-tabular font-medium text-[#f4efe6] hover:text-[#e85d04] transition-colors"
                  >
                    {branch.phone}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#d99b26]" />
                  <a
                    href={`mailto:${branch.email}`}
                    className="hover:text-[#f4efe6] transition-colors break-all"
                  >
                    {branch.email}
                  </a>
                </li>
              </ul>
              <Link
                href={`/menu/${branch.id}`}
                className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#e85d04] hover:text-[#ff7b1c]"
              >
                <span>{branch.shortName} Menüsünü Gör</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ))}

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3.5">
            <h3 className="font-display text-lg font-bold uppercase tracking-wider text-[#f4efe6]">
              Keşfet
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-[#f4efe6] transition-colors">
                  Anasayfa
                </Link>
              </li>
              <li>
                <Link href="/hakkimizda" className="hover:text-[#f4efe6] transition-colors">
                  Hakkımızda
                </Link>
              </li>
              <li>
                <Link href="/menu" className="hover:text-[#f4efe6] transition-colors">
                  QR Menü & Fiyatlar
                </Link>
              </li>
              <li>
                <Link href="/galeri" className="hover:text-[#f4efe6] transition-colors">
                  Galeri
                </Link>
              </li>
              <li>
                <Link href="/iletisim" className="hover:text-[#f4efe6] transition-colors">
                  Şubeler & İletişim
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[rgba(244,239,230,0.09)] pt-6 text-xs text-[#84796c] sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <Flame className="h-3.5 w-3.5 text-[#e85d04]" />
            <span>© {new Date().getFullYear()} Çınar Kokoreç Bursa • 1991’den Beri Aynı Lezzet</span>
          </div>
          <div>Tanıtım & Dijital QR Menü — Tek Adres Deneyimi</div>
        </div>
      </div>
    </footer>
  );
}
