"use client";

import React from "react";
import Link from "next/link";
import { Star, ShieldCheck, Flame, QrCode, ArrowUpRight, Award } from "lucide-react";
import siteData from "@/data/site.json";

export default function HakkimizdaPage() {
  return (
    <div className="relative min-h-screen pt-28 pb-24">
      <div className="charcoal-grain absolute inset-0 opacity-40 pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#e85d04]/40 bg-[#171310] px-4 py-1.5">
            <Flame className="h-3.5 w-3.5 text-[#e85d04]" />
            <span className="font-mono-tabular text-xs uppercase tracking-[0.2em] text-[#f4efe6]">
              1991’den Bugüne • Çınar Kokoreç
            </span>
          </div>
          <h1 className="font-display text-5xl font-extrabold uppercase tracking-tight text-[#f4efe6] sm:text-6xl">
            {siteData.about.title}
          </h1>
          <p className="text-base text-[#b6ab9c] sm:text-lg">
            {siteData.about.subtitle}
          </p>
        </div>

        {/* Mission & Counter Image */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-display text-4xl font-bold uppercase text-[#f4efe6]">
              Misyon <span className="text-[#e85d04]">& Vizyon</span>
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-[#b6ab9c]">
              {siteData.about.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[rgba(244,239,230,0.1)] bg-[#171310] p-5">
                <ShieldCheck className="h-6 w-6 text-[#51af0e]" />
                <h3 className="font-display mt-3 text-xl font-bold uppercase text-[#f4efe6]">
                  Tam Hijyen Standartı
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#b6ab9c]">
                  Modern altyapı, günlük taze sarım ve kontrollü soğuk zincir süreçleri.
                </p>
              </div>
              <div className="rounded-2xl border border-[rgba(244,239,230,0.1)] bg-[#171310] p-5">
                <Award className="h-6 w-6 text-[#d99b26]" />
                <h3 className="font-display mt-3 text-xl font-bold uppercase text-[#f4efe6]">
                  35 Yıllık Tecrübe
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#b6ab9c]">
                  Bursa Duaçınarı merkezden Özlüce’ye uzanan köklü lezzet geleneği.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 rounded-full bg-[#e85d04] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#0e0c0a] hover:bg-[#ff7b1c]"
              >
                <QrCode className="h-4 w-4" />
                <span>Canlı Menüyü İncele</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-[rgba(244,239,230,0.14)] bg-[#171310] p-3">
              <img
                src={siteData.about.image}
                alt="Çınar Kokoreç Tezgah"
                className="aspect-[4/3] w-full rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="space-y-8 border-t border-[rgba(244,239,230,0.1)] pt-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono-tabular text-xs uppercase tracking-[0.2em] text-[#d99b26]">
                Misafir Deneyimleri
              </span>
              <h2 className="font-display mt-1 text-4xl font-bold uppercase text-[#f4efe6]">
                Çınar Kokoreç Hakkında Söylenenler
              </h2>
            </div>
            <a
              href={siteData.about.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[rgba(244,239,230,0.16)] bg-[#171310] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#f4efe6] hover:border-[#e85d04]"
            >
              <span>Tüm Google Yorumları</span>
              <ArrowUpRight className="h-4 w-4 text-[#e85d04]" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {siteData.testimonials.map((t) => (
              <div
                key={t.name}
                className="flex flex-col justify-between rounded-3xl border border-[rgba(244,239,230,0.1)] bg-[#171310] p-7"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#d99b26]">
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#b6ab9c]">
                    “{t.quote}”
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-3.5 border-t border-white/10 pt-4">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="h-11 w-11 rounded-full object-cover border border-[#e85d04]/50"
                  />
                  <div>
                    <div className="text-sm font-bold text-[#f4efe6]">{t.name}</div>
                    <div className="text-[11px] text-[#84796c]">Google Misafir Yorumu</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
