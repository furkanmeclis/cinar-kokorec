"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Flame,
  QrCode,
  MapPin,
  Phone,
  ArrowRight,
  ArrowUpRight,
  Star,
  UtensilsCrossed,
  ShieldCheck,
  Sparkles,
  ChevronRight,
} from "lucide-react";
import siteData from "@/data/site.json";
import menuData from "@/data/menu.json";
import { GalleryGrid } from "@/components/GalleryGrid";

export function PromoHome() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % siteData.slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const duacinari = menuData.branches.duacinari;
  const ozluce = menuData.branches.ozluce;

  const signatureHighlights = [
    duacinari.items.find((i) => i.title === "Yarım Ekmek"),
    duacinari.items.find((i) => i.title === "İzmir Yarım Ekmek"),
    duacinari.items.find((i) => i.title === "Midye Porsiyon (10 Adet)"),
    duacinari.items.find((i) => i.title === "Adana Dürüm"),
  ].filter(Boolean);

  return (
    <div className="relative overflow-hidden">
      {/* 1. CINEMATIC CHARCOAL HERO */}
      <section className="relative min-h-[92vh] flex items-end pt-28 pb-16 sm:pb-24">
        {/* Background Video + Dark Editorial Vignette */}
        <div className="absolute inset-0 z-0 overflow-hidden bg-[#0e0c0a]">
          <video
            autoPlay
            muted
            loop
            playsInline
            poster={siteData.slides[0].image}
            className="h-full w-full object-cover opacity-50 scale-[1.02]"
          >
            <source src={siteData.brand.backgroundVideo} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0e0c0a] via-[#0e0c0a]/65 to-[#0e0c0a]/50" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0e0c0a]/95 via-[#0e0c0a]/55 to-transparent" />
          <div className="charcoal-grain absolute inset-0 opacity-60" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
            {/* Left Editorial Headline */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[rgba(232,93,4,0.45)] bg-[#171310]/85 px-4 py-1.5 backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#e85d04] animate-ember" />
                <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-[0.22em] text-[#f4efe6]">
                  Bursa • Est. 1991 • Odun Ateşinde Kokoreç
                </span>
              </div>

              <h1 className="font-display text-5xl font-extrabold uppercase leading-[0.94] tracking-tight text-[#f4efe6] sm:text-7xl lg:text-[5.25rem]">
                Közde Sabırla{" "}
                <span className="text-[#e85d04]">Ağırlanan</span>{" "}
                35 Yıllık Efsane
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-[#b6ab9c] sm:text-lg">
                1991’den bu yana Bursa Duaçınarı ve Özlüce’de; ince kıyım klasik ya da saf İzmir
                usulü kuzu kokoreç, zırh kıyması kebaplar ve dumanı üstünde servis tek adreste.
              </p>

              {/* Unified Dual CTA */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="/menu"
                  className="ember-glow group inline-flex items-center gap-3 rounded-full bg-[#e85d04] px-7 py-4 text-sm font-bold uppercase tracking-wider text-[#0e0c0a] transition-all hover:bg-[#ff7b1c] active:scale-95"
                >
                  <QrCode className="h-4 w-4" />
                  <span>Canlı QR Menü & Fiyatlar</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/iletisim"
                  className="inline-flex items-center gap-2.5 rounded-full border border-[rgba(244,239,230,0.22)] bg-[#171310]/75 px-6 py-4 text-sm font-semibold uppercase tracking-wider text-[#f4efe6] backdrop-blur-md transition hover:border-[#d99b26] hover:text-[#d99b26]"
                >
                  <MapPin className="h-4 w-4 text-[#d99b26]" />
                  <span>Şubelerimiz</span>
                </Link>
              </div>

              {/* Compact Metric Bar */}
              <div className="grid max-w-lg grid-cols-3 gap-4 border-t border-[rgba(244,239,230,0.14)] pt-6">
                <div>
                  <div className="font-mono-tabular text-2xl font-bold text-[#f4efe6]">1991</div>
                  <div className="text-xs text-[#84796c]">Kuruluş Yılı</div>
                </div>
                <div>
                  <div className="font-mono-tabular text-2xl font-bold text-[#e85d04]">2 Şube</div>
                  <div className="text-xs text-[#84796c]">Duaçınarı & Özlüce</div>
                </div>
                <div>
                  <div className="font-mono-tabular text-2xl font-bold text-[#51af0e]">%100</div>
                  <div className="text-xs text-[#84796c]">Odun Ateşi & Hijyen</div>
                </div>
              </div>
            </div>

            {/* Right Interactive Slide Showcase */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-[rgba(244,239,230,0.14)] bg-[#171310]/90 p-3 backdrop-blur-md">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#0e0c0a]">
                  {siteData.slides.map((slide, idx) => (
                    <img
                      key={slide.id}
                      src={slide.image}
                      alt={slide.title}
                      className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
                        idx === activeSlide
                          ? "opacity-100 scale-100"
                          : "opacity-0 scale-105 pointer-events-none"
                      }`}
                    />
                  ))}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0e0c0a] via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="font-mono-tabular inline-block rounded-md bg-[#e85d04] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-[#0e0c0a]">
                      {siteData.slides[activeSlide].kicker}
                    </span>
                    <h2 className="font-display mt-2 text-2xl font-bold uppercase leading-tight text-[#f4efe6]">
                      {siteData.slides[activeSlide].title}
                    </h2>
                    <p className="mt-1 text-xs text-[#b6ab9c] line-clamp-2">
                      {siteData.slides[activeSlide].subtitle}
                    </p>
                  </div>
                </div>

                {/* Slide Tabs */}
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {siteData.slides.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      className={`rounded-xl border px-3 py-2 text-left transition-all ${
                        idx === activeSlide
                          ? "border-[#e85d04] bg-[#e85d04]/15 text-[#f4efe6]"
                          : "border-[rgba(244,239,230,0.08)] bg-[#0e0c0a]/60 text-[#84796c] hover:text-[#b6ab9c]"
                      }`}
                    >
                      <div className="font-mono-tabular text-[10px] text-[#d99b26]">
                        0{idx + 1}
                      </div>
                      <div className="truncate text-[11px] font-semibold">
                        {slide.kicker.split("•")[0].trim()}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BRANCH QR MENU GATE — TWO BRANCHES, ONE ADDRESS */}
      <section className="relative border-t border-[rgba(244,239,230,0.09)] bg-[#13100d] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end mb-12">
            <div>
              <span className="font-mono-tabular text-xs uppercase tracking-[0.22em] text-[#e85d04]">
                Tek Adreste Canlı QR Menü
              </span>
              <h2 className="font-display mt-2 text-4xl font-bold uppercase tracking-tight text-[#f4efe6] sm:text-5xl">
                Şubeni Seç, Masadan Keşfet
              </h2>
            </div>
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#d99b26] hover:text-[#f4efe6] transition-colors"
            >
              <span>Tüm Menü & Masa Hesaplayıcı</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {[duacinari, ozluce].map((branch) => (
              <div
                key={branch.id}
                className="group relative overflow-hidden rounded-3xl border border-[rgba(244,239,230,0.12)] bg-[#171310] transition-all duration-300 hover:border-[#e85d04]/60"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={branch.heroImage}
                    alt={branch.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#171310] via-[#171310]/45 to-transparent" />
                  <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/15 bg-black/60 px-3.5 py-1 backdrop-blur-md">
                    <span className="h-2 w-2 rounded-full bg-[#51af0e]" />
                    <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-wider text-[#f4efe6]">
                      {branch.badge}
                    </span>
                  </div>
                  <div className="absolute right-5 top-5 rounded-full bg-[#e85d04] px-3 py-1 font-mono-tabular text-xs font-bold text-[#0e0c0a]">
                    {branch.items.length} Ürün
                  </div>
                </div>

                <div className="p-6 sm:p-8 space-y-5">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="text-xs uppercase tracking-widest text-[#d99b26]">
                        {branch.subtitle}
                      </div>
                      <h3 className="font-display mt-1 text-3xl font-bold uppercase text-[#f4efe6]">
                        {branch.name}
                      </h3>
                    </div>
                    <a
                      href={branch.phoneHref}
                      className="inline-flex items-center gap-2 rounded-full border border-[rgba(244,239,230,0.16)] bg-[#0e0c0a] px-4 py-2 font-mono-tabular text-xs font-semibold text-[#f4efe6] hover:border-[#51af0e] hover:text-[#51af0e]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#51af0e]" />
                      {branch.phone}
                    </a>
                  </div>

                  <p className="flex items-start gap-2 text-sm text-[#b6ab9c]">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#e85d04]" />
                    <span>{branch.address}</span>
                  </p>

                  {/* Category Tags */}
                  <div className="flex flex-wrap gap-2">
                    {branch.categories.map((cat) => (
                      <span
                        key={cat.slug}
                        className="rounded-lg border border-[rgba(244,239,230,0.09)] bg-[#0e0c0a]/70 px-3 py-1 text-xs text-[#b6ab9c]"
                      >
                        {cat.name} ({cat.count})
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <Link
                      href={`/menu/${branch.id}`}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#e85d04] px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-[#0e0c0a] transition hover:bg-[#ff7b1c]"
                    >
                      <QrCode className="h-4 w-4" />
                      <span>{branch.shortName} QR Menüyü Aç</span>
                    </Link>
                    <a
                      href={branch.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(244,239,230,0.16)] px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#f4efe6] hover:border-[#d99b26]"
                    >
                      <span>Yol Tarifi</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SIGNATURE FLAVORS PREVIEW */}
      <section className="relative border-t border-[rgba(244,239,230,0.09)] bg-[#0e0c0a] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end mb-12">
            <div>
              <span className="font-mono-tabular text-xs uppercase tracking-[0.22em] text-[#d99b26]">
                Tezgahtan Masanıza
              </span>
              <h2 className="font-display mt-2 text-4xl font-bold uppercase text-[#f4efe6] sm:text-5xl">
                İmza Lezzetlerimiz
              </h2>
            </div>
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 rounded-full border border-[rgba(244,239,230,0.16)] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#f4efe6] hover:border-[#e85d04] hover:text-[#e85d04]"
            >
              <span>Tüm Fiyat Listesi</span>
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {signatureHighlights.map((item) => {
              if (!item) return null;
              return (
                <Link
                  key={item.id}
                  href={`/menu/duacinari`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[rgba(244,239,230,0.1)] bg-[#171310] transition-all hover:-translate-y-1 hover:border-[#e85d04]/60"
                >
                  <div className="relative aspect-square overflow-hidden bg-[#0e0c0a]">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="font-mono-tabular absolute right-3 top-3 rounded-full bg-[#0e0c0a]/85 px-3 py-1 text-sm font-bold text-[#ff8b3d] backdrop-blur-md border border-[#e85d04]/40">
                      {item.priceFormatted}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-[#84796c]">
                        {item.categoryName}
                      </span>
                      <h3 className="font-display mt-1 text-2xl font-bold uppercase text-[#f4efe6] group-hover:text-[#e85d04] transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#b6ab9c] line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-[#d99b26]">
                      <span>Menüde İncele</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. HERITAGE & TESTIMONIALS */}
      <section className="relative border-t border-[rgba(244,239,230,0.09)] bg-[#13100d] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-[rgba(244,239,230,0.14)] bg-[#171310] p-2.5">
                <img
                  src={siteData.about.image}
                  alt="Çınar Kokoreç Tezgah"
                  className="aspect-[4/5] w-full rounded-2xl object-cover"
                />
                <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/15 bg-[#0e0c0a]/88 p-4 backdrop-blur-md">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#51af0e]">
                    <ShieldCheck className="h-4 w-4" />
                    <span>Hijyen & Kalite Standardı</span>
                  </div>
                  <p className="mt-1 text-xs text-[#b6ab9c]">
                    1991’den bugüne aynı ustalık, günlük taze sarım ve kontrollü pişirim.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <div>
                <span className="font-mono-tabular text-xs uppercase tracking-[0.22em] text-[#e85d04]">
                  Misyon & Vizyon
                </span>
                <h2 className="font-display mt-2 text-4xl font-bold uppercase text-[#f4efe6] sm:text-5xl">
                  1991’den Beri Ödün Vermeyen Ustalık
                </h2>
                <div className="mt-5 space-y-4 text-base leading-relaxed text-[#b6ab9c]">
                  {siteData.about.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>

              {/* Testimonials */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {siteData.testimonials.map((t) => (
                  <div
                    key={t.name}
                    className="flex flex-col justify-between rounded-2xl border border-[rgba(244,239,230,0.1)] bg-[#171310] p-5"
                  >
                    <div>
                      <div className="flex items-center gap-1 text-[#d99b26]">
                        {Array.from({ length: t.rating }).map((_, idx) => (
                          <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                        ))}
                      </div>
                      <p className="mt-3 text-xs leading-relaxed text-[#b6ab9c]">
                        “{t.quote}”
                      </p>
                    </div>
                    <div className="mt-4 flex items-center gap-3 border-t border-white/5 pt-3">
                      <img
                        src={t.avatar}
                        alt={t.name}
                        className="h-9 w-9 rounded-full object-cover border border-[#e85d04]/40"
                      />
                      <span className="text-xs font-semibold text-[#f4efe6]">{t.name}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/hakkimizda"
                  className="inline-flex items-center gap-2 rounded-full bg-[#f4efe6] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#0e0c0a] hover:bg-[#e85d04]"
                >
                  <span>Hikayemizi Oku</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={siteData.about.googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#d99b26] hover:text-[#f4efe6]"
                >
                  <span>Tüm Google Yorumları</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHOLESALE (TOPTAN KOKOREÇ) CRAFT STRIP */}
      <section className="relative border-t border-[rgba(244,239,230,0.09)] bg-[#0e0c0a] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl border border-[rgba(232,93,4,0.3)] bg-gradient-to-br from-[#1d1612] via-[#171310] to-[#0e0c0a] p-8 sm:p-12">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6 space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#e85d04]/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#ff8b3d]">
                  <Flame className="h-3.5 w-3.5" />
                  <span>İşletmeler & Toptan Tedari̇k</span>
                </div>
                <h2 className="font-display text-4xl font-bold uppercase text-[#f4efe6] sm:text-5xl">
                  Çınar Toptan Kokoreç
                </h2>
                <p className="text-sm leading-relaxed text-[#b6ab9c] sm:text-base">
                  Atom kokoreçten büyük tam kokorece, çiğ sarımdan pişmiş ve dilimli vakumlu
                  ürünlere kadar işletmeniz için hijyenik üretim ve düzenli sevkiyat.
                </p>
                <a
                  href={siteData.brand.wholesaleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#e85d04] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#0e0c0a] transition hover:bg-[#ff7b1c]"
                >
                  <span>Toptan Kokoreç Sitesine Git</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <div className="lg:col-span-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {siteData.wholesaleCatalog[0].items.map((w) => (
                  <div
                    key={w.name}
                    className="rounded-2xl border border-[rgba(244,239,230,0.1)] bg-[#0e0c0a]/75 p-4"
                  >
                    <div className="flex items-center gap-2 text-sm font-bold text-[#f4efe6]">
                      <UtensilsCrossed className="h-3.5 w-3.5 text-[#d99b26]" />
                      <span>{w.name}</span>
                    </div>
                    <p className="mt-1 font-mono-tabular text-xs text-[#84796c]">{w.spec}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. GALLERY PREVIEW */}
      <section className="relative border-t border-[rgba(244,239,230,0.09)] bg-[#13100d] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end mb-10">
            <div>
              <span className="font-mono-tabular text-xs uppercase tracking-[0.22em] text-[#d99b26]">
                Mutfaktan Kareler
              </span>
              <h2 className="font-display mt-2 text-4xl font-bold uppercase text-[#f4efe6] sm:text-5xl">
                Tezgah & Lezzet Galerisi
              </h2>
            </div>
            <Link
              href="/galeri"
              className="inline-flex items-center gap-2 rounded-full border border-[rgba(244,239,230,0.16)] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#f4efe6] hover:border-[#e85d04] hover:text-[#e85d04]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#e85d04]" />
              <span>Tüm Galeriyi Gör (9)</span>
            </Link>
          </div>

          <GalleryGrid items={siteData.gallery} compact />
        </div>
      </section>
    </div>
  );
}
