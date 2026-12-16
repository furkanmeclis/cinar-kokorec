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
import { itemPath } from "@/lib/menu";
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
      {/* 1. CINEMATIC CHARCOAL HERO (Always cinematic dark over video) */}
      <section className="relative flex min-h-[min(92vh,47.5rem)] items-center pt-24 pb-14 sm:pt-28 sm:pb-16 bg-[#0e0c0a] text-[#f4efe6]">
        {/* Background Video + Dark Editorial Vignette */}
        <div className="absolute inset-0 z-0 overflow-hidden bg-[#0e0c0a]">
          <video
            autoPlay
            muted
            loop
            playsInline
            poster="/assets/promo/background/hero-poster.jpg"
            className="h-full w-full object-cover opacity-50 scale-[1.02]"
          >
            <source src={siteData.brand.backgroundVideo} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0e0c0a] via-[#0e0c0a]/65 to-[#0e0c0a]/50" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0e0c0a]/95 via-[#0e0c0a]/55 to-transparent" />
          <div className="charcoal-grain absolute inset-0 opacity-60" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Editorial Headline */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-accent/45 bg-[#171310]/85 px-4 py-1.5 backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-accent animate-accent" />
                <span className="font-mono-tabular text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-[#f4efe6]">
                  Bursa • Est. 1991 • Odun Ateşinde Kokoreç
                </span>
              </div>

              <h1 className="font-display text-5xl font-extrabold uppercase leading-[0.94] tracking-tight text-[#f4efe6] sm:text-7xl lg:text-[5.25rem]">
                Közde Sabırla{" "}
                <span className="text-leaf">Ağırlanan</span>{" "}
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
                  className="accent-glow group inline-flex items-center gap-3 rounded-full bg-accent px-7 py-4 text-sm font-bold uppercase tracking-wider text-on-accent transition-all hover:bg-accent-hot active:scale-95"
                >
                  <QrCode className="h-4 w-4" />
                  <span>Canlı QR Menü & Fiyatlar</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/iletisim"
                  className="inline-flex items-center gap-2.5 rounded-full border border-[rgba(244,239,230,0.22)] bg-[#171310]/75 px-6 py-4 text-sm font-semibold uppercase tracking-wider text-[#f4efe6] backdrop-blur-md transition hover:border-leaf-soft hover:text-leaf-soft"
                >
                  <MapPin className="h-4 w-4 text-leaf-soft" />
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
                  <div className="font-mono-tabular text-2xl font-bold text-leaf">2 Şube</div>
                  <div className="text-xs text-[#84796c]">Duaçınarı & Özlüce</div>
                </div>
                <div>
                  <div className="font-mono-tabular text-2xl font-bold text-leaf">%100</div>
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
                    <span className="font-mono-tabular inline-block rounded-md bg-accent px-2.5 py-0.5 text-[0.625rem] font-bold uppercase tracking-widest text-on-accent">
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
                          ? "border-accent bg-accent/15 text-[#f4efe6]"
                          : "border-[rgba(244,239,230,0.08)] bg-[#0e0c0a]/60 text-[#84796c] hover:text-[#b6ab9c]"
                      }`}
                    >
                      <div className="font-mono-tabular text-[0.625rem] text-leaf-soft">
                        0{idx + 1}
                      </div>
                      <div className="truncate text-[0.6875rem] font-semibold">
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
      <section className="relative border-t border-theme bg-theme-section py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end mb-12">
            <div>
              <span className="font-mono-tabular text-xs uppercase tracking-[0.22em] text-theme-accent">
                Tek Adreste Canlı QR Menü
              </span>
              <h2 className="font-display mt-2 text-4xl font-bold uppercase tracking-tight text-theme-ink sm:text-5xl">
                Şubeni Seç, Masadan Keşfet
              </h2>
            </div>
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 text-sm font-semibold text-theme-soft hover:text-theme-ink transition-colors"
            >
              <span>Tüm Menü & Masa Hesaplayıcı</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {[duacinari, ozluce].map((branch) => (
              <div
                key={branch.id}
                className="group relative overflow-hidden rounded-3xl border border-theme bg-theme-card transition-all duration-300 hover:border-accent/60"
              >
                <div className="relative h-64 overflow-hidden bg-[#0e0c0a]">
                  <img
                    src={branch.heroImage}
                    alt={branch.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />
                  <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/15 bg-black/65 px-3.5 py-1 backdrop-blur-md">
                    <span className="h-2 w-2 rounded-full bg-accent" />
                    <span className="font-mono-tabular text-[0.6875rem] font-semibold uppercase tracking-wider text-[#f4efe6]">
                      {branch.badge}
                    </span>
                  </div>
                  <div className="absolute right-5 top-5 rounded-full bg-accent px-3 py-1 font-mono-tabular text-xs font-bold text-on-accent">
                    {branch.items.length} Ürün
                  </div>
                </div>

                <div className="p-6 sm:p-8 space-y-5">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="text-xs uppercase tracking-widest text-theme-soft">
                        {branch.subtitle}
                      </div>
                      <h3 className="font-display mt-1 text-3xl font-bold uppercase text-theme-ink">
                        {branch.name}
                      </h3>
                    </div>
                    <a
                      href={branch.phoneHref}
                      className="inline-flex items-center gap-2 rounded-full border border-theme bg-theme-canvas px-4 py-2 font-mono-tabular text-xs font-semibold text-theme-ink hover:border-accent hover:text-theme-accent"
                    >
                      <Phone className="h-3.5 w-3.5 text-accent" />
                      {branch.phone}
                    </a>
                  </div>

                  <p className="flex items-start gap-2 text-sm text-theme-muted">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{branch.address}</span>
                  </p>

                  {/* Category Tags */}
                  <div className="flex flex-wrap gap-2">
                    {branch.categories.map((cat) => (
                      <span
                        key={cat.slug}
                        className="rounded-lg border border-theme bg-theme-canvas px-3 py-1 text-xs text-theme-muted"
                      >
                        {cat.name} ({cat.count})
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <Link
                      href={`/menu/${branch.id}`}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-on-accent transition hover:bg-accent-hot"
                    >
                      <QrCode className="h-4 w-4" />
                      <span>{branch.shortName} QR Menüyü Aç</span>
                    </Link>
                    <a
                      href={branch.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-theme px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-theme-ink hover:border-accent"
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
      <section className="relative border-t border-theme bg-theme-canvas py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end mb-12">
            <div>
              <span className="font-mono-tabular text-xs uppercase tracking-[0.22em] text-theme-soft">
                Tezgahtan Masanıza
              </span>
              <h2 className="font-display mt-2 text-4xl font-bold uppercase text-theme-ink sm:text-5xl">
                İmza Lezzetlerimiz
              </h2>
            </div>
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 rounded-full border border-theme px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-theme-ink hover:border-accent hover:text-theme-accent"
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
                  href={itemPath("duacinari", item.slug)}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-theme bg-theme-card transition-all hover:-translate-y-1 hover:border-accent/60"
                >
                  <div className="relative aspect-square overflow-hidden bg-[#0e0c0a]">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="font-mono-tabular absolute right-3 top-3 rounded-full bg-[#0e0c0a]/85 px-3 py-1 text-sm font-bold text-leaf backdrop-blur-md border border-accent/40">
                      {item.priceFormatted}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <span className="text-[0.6875rem] uppercase tracking-wider text-theme-dim">
                        {item.categoryName}
                      </span>
                      <h3 className="font-display mt-1 text-2xl font-bold uppercase text-theme-ink group-hover:text-accent transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-theme-muted line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-theme-soft">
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
      <section className="relative border-t border-theme bg-theme-section py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-theme bg-theme-card p-2.5">
                <img
                  src={siteData.about.image}
                  alt="Çınar Kokoreç Tezgah"
                  className="aspect-[4/5] w-full rounded-2xl object-cover"
                />
                <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/15 bg-[#0e0c0a]/88 p-4 backdrop-blur-md">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent">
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
                <span className="font-mono-tabular text-xs uppercase tracking-[0.22em] text-theme-accent">
                  Misyon & Vizyon
                </span>
                <h2 className="font-display mt-2 text-4xl font-bold uppercase text-theme-ink sm:text-5xl">
                  1991’den Beri Ödün Vermeyen Ustalık
                </h2>
                <div className="mt-5 space-y-4 text-base leading-relaxed text-theme-muted">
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
                    className="flex flex-col justify-between rounded-2xl border border-theme bg-theme-card p-5"
                  >
                    <div>
                      <div className="flex items-center gap-1 text-theme-soft">
                        {Array.from({ length: t.rating }).map((_, idx) => (
                          <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                        ))}
                      </div>
                      <p className="mt-3 text-xs leading-relaxed text-theme-muted">
                        “{t.quote}”
                      </p>
                    </div>
                    <div className="mt-4 flex items-center gap-3 border-t border-theme pt-3">
                      <img
                        src={t.avatar}
                        alt={t.name}
                        className="h-9 w-9 rounded-full object-cover border border-accent/40"
                      />
                      <span className="text-xs font-semibold text-theme-ink">{t.name}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/hakkimizda"
                  className="inline-flex items-center gap-2 rounded-full bg-theme-ink px-6 py-3 text-xs font-bold uppercase tracking-wider text-theme-canvas hover:bg-accent hover:text-on-accent transition-colors"
                >
                  <span>Hikayemizi Oku</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={siteData.about.googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-theme-soft hover:text-theme-ink"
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
      <section className="relative border-t border-theme bg-theme-canvas py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl border border-[rgba(49,180,77,0.28)] bg-theme-card p-8 sm:p-12">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6 space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-accent/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-theme-accent">
                  <Flame className="h-3.5 w-3.5" />
                  <span>İşletmeler & Toptan Tedarik</span>
                </div>
                <h2 className="font-display text-4xl font-bold uppercase text-theme-ink sm:text-5xl">
                  Çınar Toptan Kokoreç
                </h2>
                <p className="text-sm leading-relaxed text-theme-muted sm:text-base">
                  Atom kokoreçten büyük tam kokorece, çiğ sarımdan pişmiş ve dilimli vakumlu
                  ürünlere kadar işletmeniz için hijyenik üretim ve düzenli sevkiyat.
                </p>
                <a
                  href={siteData.brand.wholesaleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-on-accent transition hover:bg-accent-hot"
                >
                  <span>Toptan Kokoreç Sitesine Git</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <div className="lg:col-span-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {siteData.wholesaleCatalog[0].items.map((w) => (
                  <div
                    key={w.name}
                    className="rounded-2xl border border-theme bg-theme-canvas p-4"
                  >
                    <div className="flex items-center gap-2 text-sm font-bold text-theme-ink">
                      <UtensilsCrossed className="h-3.5 w-3.5 text-theme-soft" />
                      <span>{w.name}</span>
                    </div>
                    <p className="mt-1 font-mono-tabular text-xs text-theme-dim">{w.spec}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. GALLERY PREVIEW */}
      <section className="relative border-t border-theme bg-theme-section py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end mb-10">
            <div>
              <span className="font-mono-tabular text-xs uppercase tracking-[0.22em] text-theme-soft">
                Mutfaktan Kareler
              </span>
              <h2 className="font-display mt-2 text-4xl font-bold uppercase text-theme-ink sm:text-5xl">
                Tezgah & Lezzet Galerisi
              </h2>
            </div>
            <Link
              href="/galeri"
              className="inline-flex items-center gap-2 rounded-full border border-theme px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-theme-ink hover:border-accent hover:text-theme-accent"
            >
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              <span>Tüm Galeriyi Gör (9)</span>
            </Link>
          </div>

          <GalleryGrid items={siteData.gallery} compact />
        </div>
      </section>
    </div>
  );
}
