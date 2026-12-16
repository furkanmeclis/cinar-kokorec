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
  Sun,
  Moon,
} from "lucide-react";
import siteData from "@/data/site.json";
import { useTheme } from "@/components/ThemeProvider";

const NAV_LINKS = [
  { href: "/", label: "Anasayfa" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/menu", label: "QR Menü", highlight: true },
  { href: "/galeri", label: "Galeri" },
  { href: "/iletisim", label: "İletişim" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHomeHero = pathname === "/" || pathname === "/anasayfa" || pathname === "/anasayfa/";
  const overDarkHero = isHomeHero && !scrolled;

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
          overDarkHero
            ? "bg-gradient-to-b from-[#0e0c0a]/90 via-[#0e0c0a]/55 to-transparent py-4 text-[#f4efe6]"
            : "bg-theme-canvas/92 backdrop-blur-md border-b border-theme py-2.5 text-theme-ink"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 sm:px-6 lg:px-8">
          {/* Brand */}
          <Link href="/" className="group flex min-w-0 items-center gap-2.5 sm:gap-3">
            <div
              className={`relative flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl border p-1.5 transition-transform duration-300 group-hover:scale-105 ${
                overDarkHero
                  ? "border-white/15 bg-[#171310]"
                  : "border-theme bg-theme-card"
              }`}
            >
              <img
                src={siteData.brand.icon}
                alt="Çınar Kokoreç"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="flex min-w-0 flex-col">
              <span
                className={`font-display truncate text-base sm:text-xl font-bold uppercase tracking-wider leading-none ${
                  overDarkHero ? "text-[#f4efe6]" : "text-theme-ink"
                }`}
              >
                Çınar Kokoreç
              </span>
              <span
                className={`font-mono-tabular mt-1 flex items-center gap-1 text-[9px] sm:text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.22em] ${
                  overDarkHero ? "text-[#d99b26]" : "text-theme-cumin"
                }`}
              >
                <Flame className="h-2.5 w-2.5 shrink-0 text-[#e85d04]" />
                <span className="truncate">Bursa • Est. 1991</span>
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav
            className={`hidden lg:flex items-center gap-1 rounded-full border px-2 py-1.5 backdrop-blur-md ${
              overDarkHero
                ? "border-white/15 bg-[#171310]/85"
                : "border-theme bg-theme-card/90"
            }`}
          >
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
                        : "bg-[#e85d04]/15 text-[#e85d04] hover:bg-[#e85d04] hover:text-[#0e0c0a]"
                      : active
                      ? overDarkHero
                        ? "bg-[#f4efe6] text-[#0e0c0a] font-semibold"
                        : "bg-theme-ink text-theme-canvas font-semibold"
                      : overDarkHero
                      ? "text-[#b6ab9c] hover:text-[#f4efe6] hover:bg-white/5"
                      : "text-theme-muted hover:text-theme-ink hover:bg-black/5"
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
              className={`flex items-center gap-1 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors hover:text-[#e85d04] ${
                overDarkHero ? "text-[#b6ab9c]" : "text-theme-muted"
              }`}
            >
              <span>Toptan</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </nav>

          {/* Right Quick Actions */}
          <div className="hidden md:flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Açık temaya geç" : "Koyu temaya geç"}
              title={theme === "dark" ? "Açık Tema" : "Koyu Tema"}
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                overDarkHero
                  ? "border-white/15 bg-[#171310]/85 text-[#f4efe6] hover:border-[#e85d04]"
                  : "border-theme bg-theme-card text-theme-ink hover:border-[#e85d04]"
              }`}
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4 text-[#d99b26]" />
              ) : (
                <Moon className="h-4 w-4 text-[#1a1512]" />
              )}
            </button>

            <a
              href="tel:02243632042"
              className={`flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors ${
                overDarkHero
                  ? "border-white/15 bg-[#171310]/85 text-[#b6ab9c] hover:border-[#e85d04]/60 hover:text-[#f4efe6]"
                  : "border-theme bg-theme-card text-theme-muted hover:border-[#e85d04]/60 hover:text-theme-ink"
              }`}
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
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Açık temaya geç" : "Koyu temaya geç"}
              className={`flex h-9 w-9 items-center justify-center rounded-full border ${
                overDarkHero
                  ? "border-white/15 bg-[#171310] text-[#f4efe6]"
                  : "border-theme bg-theme-card text-theme-ink"
              }`}
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4 text-[#d99b26]" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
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
              className={`flex h-9 w-9 items-center justify-center rounded-full border ${
                overDarkHero
                  ? "border-white/15 bg-[#171310] text-[#f4efe6]"
                  : "border-theme bg-theme-card text-theme-ink"
              }`}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex flex-col bg-theme-canvas/98 px-6 pt-24 pb-8 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center justify-between rounded-2xl border px-5 py-4 text-lg font-semibold transition-colors ${
                    active
                      ? "border-[#e85d04] bg-[#e85d04]/15 text-theme-ink"
                      : "border-theme bg-theme-card text-theme-muted"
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
              className="flex items-center justify-between rounded-2xl border border-theme bg-theme-card px-5 py-4 text-lg font-semibold text-theme-cumin"
            >
              <span>Toptan Kokoreç</span>
              <ArrowUpRight className="h-5 w-5" />
            </a>
          </div>

          <div className="mt-auto grid grid-cols-1 gap-3 border-t border-theme pt-6">
            <a
              href="tel:02243632042"
              className="flex items-center justify-between rounded-xl border border-theme bg-theme-card px-4 py-3"
            >
              <div>
                <div className="text-xs uppercase tracking-wider text-theme-dim">Duaçınarı Şubesi</div>
                <div className="font-mono-tabular text-sm font-semibold text-theme-ink">0224 363 20 42</div>
              </div>
              <Phone className="h-4 w-4 text-[#51af0e]" />
            </a>
            <a
              href="tel:05433632060"
              className="flex items-center justify-between rounded-xl border border-theme bg-theme-card px-4 py-3"
            >
              <div>
                <div className="text-xs uppercase tracking-wider text-theme-dim">Özlüce Şubesi</div>
                <div className="font-mono-tabular text-sm font-semibold text-theme-ink">0543 363 20 60</div>
              </div>
              <Phone className="h-4 w-4 text-[#51af0e]" />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
