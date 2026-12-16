"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  QrCode,
  Phone,
  ArrowUpRight,
  Flame,
} from "lucide-react";
import siteData from "@/data/site.json";

const NAV_LINKS = [
  { href: "/", label: "Anasayfa" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/menu", label: "QR Menü", highlight: true },
  { href: "/galeri", label: "Galeri" },
  { href: "/iletisim", label: "İletişim" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/" || pathname === "/anasayfa" || pathname === "/anasayfa/";
    return pathname?.startsWith(href);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#0e0c0a]/92 backdrop-blur-md border-b border-[rgba(244,239,230,0.12)] py-2.5"
            : "bg-gradient-to-b from-[#0e0c0a]/90 via-[#0e0c0a]/55 to-transparent py-4"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 sm:px-6 lg:px-8">
          {/* Brand */}
          <Link href="/" className="group flex min-w-0 items-center gap-2.5 sm:gap-3">
            <div className="relative flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl border border-[rgba(244,239,230,0.14)] bg-[#171310] p-1.5 transition-transform duration-300 group-hover:scale-105">
              <img
                src={siteData.brand.icon}
                alt="Çınar Kokoreç"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="flex min-w-0 flex-col">
              <span className="font-display truncate text-base sm:text-xl font-bold uppercase tracking-wider text-[#f4efe6] leading-none">
                Çınar Kokoreç
              </span>
              <span className="font-mono-tabular mt-1 flex items-center gap-1 text-[9px] sm:text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.22em] text-[#d99b26]">
                <Flame className="h-2.5 w-2.5 shrink-0 text-[#e85d04]" />
                <span className="truncate">Bursa • Est. 1991</span>
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1 rounded-full border border-[rgba(244,239,230,0.12)] bg-[#171310]/85 px-2 py-1.5 backdrop-blur-md">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200 ${
                    link.highlight
                      ? active
                        ? "bg-[#e85d04] text-[#0e0c0a] font-semibold shadow-sm"
                        : "bg-[#e85d04]/15 text-[#ff8b3d] hover:bg-[#e85d04] hover:text-[#0e0c0a]"
                      : active
                      ? "bg-[#f4efe6] text-[#0e0c0a] font-semibold"
                      : "text-[#b6ab9c] hover:text-[#f4efe6] hover:bg-white/5"
                  }`}
                >
                  {link.highlight && <QrCode className="h-3.5 w-3.5" />}
                  <span>{link.label}</span>
                </Link>
              );
            })}
            <a
              href={siteData.brand.wholesaleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 rounded-full px-3.5 py-1.5 text-sm font-medium text-[#b6ab9c] transition-colors hover:text-[#d99b26]"
            >
              <span>Toptan</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </nav>

          {/* Right Quick Actions */}
          <div className="hidden md:flex items-center gap-2.5">
            <a
              href="tel:02243632042"
              className="flex items-center gap-2 rounded-full border border-[rgba(244,239,230,0.14)] bg-[#171310]/85 px-3.5 py-2 text-xs font-medium text-[#b6ab9c] transition-colors hover:border-[#e85d04]/60 hover:text-[#f4efe6]"
              title="Duaçınarı Şubesi"
            >
              <Phone className="h-3.5 w-3.5 text-[#51af0e]" />
              <span className="font-mono-tabular">0224 363 20 42</span>
            </a>
            <Link
              href="/menu"
              className="flex items-center gap-2 rounded-full bg-[#e85d04] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#0e0c0a] transition-all hover:bg-[#ff7b1c] active:scale-95"
            >
              <QrCode className="h-3.5 w-3.5" />
              <span>Menüyü Aç</span>
            </Link>
          </div>

          {/* Mobile Buttons */}
          <div className="flex shrink-0 items-center gap-1.5 lg:hidden">
            <Link
              href="/menu"
              className="flex items-center gap-1.5 rounded-full bg-[#e85d04] px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide text-[#0e0c0a]"
            >
              <QrCode className="h-3.5 w-3.5" />
              <span>Menü</span>
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Menüyü Aç/Kapat"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(244,239,230,0.16)] bg-[#171310] text-[#f4efe6]"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex flex-col bg-[#0e0c0a]/98 px-6 pt-24 pb-8 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center justify-between rounded-2xl border px-5 py-4 text-lg font-semibold transition-colors ${
                    active
                      ? "border-[#e85d04] bg-[#e85d04]/15 text-[#f4efe6]"
                      : "border-[rgba(244,239,230,0.1)] bg-[#171310] text-[#b6ab9c]"
                  }`}
                >
                  <span>{link.label}</span>
                  {link.highlight && <QrCode className="h-5 w-5 text-[#e85d04]" />}
                </Link>
              );
            })}
            <a
              href={siteData.brand.wholesaleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-2xl border border-[rgba(244,239,230,0.1)] bg-[#171310] px-5 py-4 text-lg font-semibold text-[#d99b26]"
            >
              <span>Toptan Kokoreç</span>
              <ArrowUpRight className="h-5 w-5" />
            </a>
          </div>

          <div className="mt-auto grid grid-cols-1 gap-3 border-t border-[rgba(244,239,230,0.12)] pt-6">
            <a
              href="tel:02243632042"
              className="flex items-center justify-between rounded-xl border border-[rgba(244,239,230,0.1)] bg-[#171310] px-4 py-3"
            >
              <div>
                <div className="text-xs uppercase tracking-wider text-[#84796c]">Duaçınarı Şubesi</div>
                <div className="font-mono-tabular text-sm font-semibold text-[#f4efe6]">0224 363 20 42</div>
              </div>
              <Phone className="h-4 w-4 text-[#51af0e]" />
            </a>
            <a
              href="tel:05433632060"
              className="flex items-center justify-between rounded-xl border border-[rgba(244,239,230,0.1)] bg-[#171310] px-4 py-3"
            >
              <div>
                <div className="text-xs uppercase tracking-wider text-[#84796c]">Özlüce Şubesi</div>
                <div className="font-mono-tabular text-sm font-semibold text-[#f4efe6]">0543 363 20 60</div>
              </div>
              <Phone className="h-4 w-4 text-[#51af0e]" />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
