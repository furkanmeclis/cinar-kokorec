"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
  Search,
  MapPin,
  Phone,
  Share2,
  Plus,
  Minus,
  X,
  Flame,
  Users,
  Receipt,
  Eye,
  Check,
  Sparkles,
  ArrowUpRight,
  Trash2,
  SlidersHorizontal,
} from "lucide-react";
import menuRaw from "@/data/menu.json";
import type { BranchId, CategorySlug, MenuDataset, MenuItem } from "@/types/menu";
import { normalizeTurkish, formatTRY } from "@/lib/turkish";

const menuData = menuRaw as MenuDataset;

interface TableCartEntry {
  key: string;
  item: MenuItem;
  qty: number;
  note: string;
}

const PREP_NOTES: Record<CategorySlug, string[]> = {
  kokorecler: ["Klasik Baharatlı", "Bol Kekik & Kimyon", "Acılı Pul Biberli", "Domates/Biber Yok"],
  kebaplar: ["Klasik Servis", "Az Soğanlı", "Acılı", "Ekstra Lavaş"],
  tatlilar: ["Sıcak Servis", "Fıstık Bol"],
  icecekler: ["Soğuk", "Buzlu"],
};

const QUICK_TAGS = [
  { id: "all", label: "Hepsi" },
  { id: "izmir", label: "İzmir Usulü" },
  { id: "ekmek", label: "Ekmek Arası" },
  { id: "porsiyon", label: "Porsiyon" },
  { id: "durum", label: "Dürüm" },
];

export function QrMenuExperience({
  initialBranch,
}: {
  initialBranch?: BranchId;
}) {
  const [selectedBranch, setSelectedBranch] = useState<BranchId | null>(
    initialBranch ?? null
  );
  const [activeCategory, setActiveCategory] = useState<CategorySlug | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [quickTag, setQuickTag] = useState("all");
  const [modalItem, setModalItem] = useState<MenuItem | null>(null);
  const [modalNote, setModalNote] = useState("");
  const [cart, setCart] = useState<Record<string, TableCartEntry>>({});
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [waiterMode, setWaiterMode] = useState(false);
  const [splitPeople, setSplitPeople] = useState(1);
  const [copiedMsg, setCopiedMsg] = useState(false);

  useEffect(() => {
    if (initialBranch) {
      setSelectedBranch(initialBranch);
      return;
    }
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const sube = params.get("sube");
      if (sube === "ozluce" || sube === "duacinari") {
        setSelectedBranch(sube);
      }
    }
  }, [initialBranch]);

  const activeBranchData = selectedBranch ? menuData.branches[selectedBranch] : null;
  const otherBranchId: BranchId = selectedBranch === "ozluce" ? "duacinari" : "ozluce";

  const switchBranch = (branchId: BranchId) => {
    setSelectedBranch(branchId);
    setActiveCategory("all");
    setSearchQuery("");
    setQuickTag("all");
    setCart({});
  };

  // Filtered products
  const filteredItems = useMemo(() => {
    if (!activeBranchData) return [];
    const normQuery = normalizeTurkish(searchQuery);

    return activeBranchData.items.filter((item) => {
      if (activeCategory !== "all" && item.category !== activeCategory) return false;

      if (quickTag !== "all") {
        const normTitle = normalizeTurkish(item.title);
        if (quickTag === "izmir" && !normTitle.includes("izmir")) return false;
        if (quickTag === "ekmek" && !normTitle.includes("ekmek") && !normTitle.includes("ceyrek") && !normTitle.includes("yarim")) return false;
        if (quickTag === "porsiyon" && !normTitle.includes("porsiyon")) return false;
        if (quickTag === "durum" && !normTitle.includes("durum")) return false;
      }

      if (normQuery) {
        const hay = normalizeTurkish(`${item.title} ${item.description} ${item.categoryName}`);
        return hay.includes(normQuery);
      }
      return true;
    });
  }, [activeBranchData, activeCategory, quickTag, searchQuery]);

  // Group items by category when viewing "all"
  const groupedSections = useMemo(() => {
    if (!activeBranchData) return [];
    const cats = activeCategory === "all"
      ? activeBranchData.categories
      : activeBranchData.categories.filter((c) => c.slug === activeCategory);

    return cats
      .map((cat) => ({
        category: cat,
        items: filteredItems.filter((i) => i.category === cat.slug),
      }))
      .filter((group) => group.items.length > 0);
  }, [activeBranchData, activeCategory, filteredItems]);

  // Cart calculations
  const cartEntries = useMemo(() => Object.values(cart), [cart]);
  const totalCount = useMemo(() => cartEntries.reduce((sum, e) => sum + e.qty, 0), [cartEntries]);
  const totalPrice = useMemo(
    () => cartEntries.reduce((sum, e) => sum + e.item.price * e.qty, 0),
    [cartEntries]
  );

  const addToCart = (item: MenuItem, note = "") => {
    const key = `${item.id}::${note}`;
    setCart((prev) => {
      const existing = prev[key];
      return {
        ...prev,
        [key]: {
          key,
          item,
          qty: existing ? existing.qty + 1 : 1,
          note,
        },
      };
    });
  };

  const decrementItem = (itemId: string) => {
    setCart((prev) => {
      const matchingKey = Object.keys(prev).find((k) => prev[k].item.id === itemId);
      if (!matchingKey) return prev;
      const entry = prev[matchingKey];
      if (entry.qty <= 1) {
        const next = { ...prev };
        delete next[matchingKey];
        return next;
      }
      return {
        ...prev,
        [matchingKey]: { ...entry, qty: entry.qty - 1 },
      };
    });
  };

  const updateCartKeyQty = (key: string, delta: number) => {
    setCart((prev) => {
      const entry = prev[key];
      if (!entry) return prev;
      const nextQty = entry.qty + delta;
      if (nextQty <= 0) {
        const next = { ...prev };
        delete next[key];
        return next;
      }
      return { ...prev, [key]: { ...entry, qty: nextQty } };
    });
  };

  const getItemQty = (itemId: string) =>
    cartEntries
      .filter((e) => e.item.id === itemId)
      .reduce((sum, e) => sum + e.qty, 0);

  const handleShareMenu = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    if (navigator.share && activeBranchData) {
      try {
        await navigator.share({
          title: `Çınar Kokoreç — ${activeBranchData.name} QR Menü`,
          url,
        });
        return;
      } catch {
        // Fallback to clipboard
      }
    }
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(url);
      setCopiedMsg(true);
      setTimeout(() => setCopiedMsg(false), 2200);
    }
  };

  // Find cross-branch comparison item
  const crossBranchMatch = useMemo(() => {
    if (!modalItem || !selectedBranch) return null;
    const other = menuData.branches[otherBranchId];
    return other.items.find(
      (i) => normalizeTurkish(i.title) === normalizeTurkish(modalItem.title)
    );
  }, [modalItem, selectedBranch, otherBranchId]);

  // 1. BRANCH SELECTOR VIEW (when /menu visited with no branch chosen)
  if (!activeBranchData) {
    return (
      <section className="relative min-h-screen pt-28 pb-20">
        <div className="charcoal-grain absolute inset-0 opacity-45 pointer-events-none" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-12">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#e85d04]/40 bg-[#171310] px-4 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[#51af0e]" />
              <span className="font-mono-tabular text-xs uppercase tracking-[0.2em] text-[#f4efe6]">
                Dijital QR Menü • Şube Seçimi
              </span>
            </div>
            <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight text-[#f4efe6] sm:text-6xl">
              Hangi Şubemizdesiniz?
            </h1>
            <p className="text-sm sm:text-base text-[#b6ab9c]">
              Güncel fiyatlar, porsiyon seçenekleri ve masadan sipariş hesaplayıcısı için
              bulunduğunuz Çınar Kokoreç şubesini seçin.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {(["ozluce", "duacinari"] as BranchId[]).map((bId) => {
              const branch = menuData.branches[bId];
              return (
                <button
                  key={bId}
                  type="button"
                  onClick={() => switchBranch(bId)}
                  className="group relative overflow-hidden rounded-3xl border border-[rgba(244,239,230,0.14)] bg-[#171310] text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#e85d04]"
                >
                  <div className="relative h-72 overflow-hidden">
                    <img
                      src={branch.heroImage}
                      alt={branch.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#171310] via-[#171310]/45 to-black/20" />
                    <span className="font-mono-tabular absolute left-5 top-5 rounded-full bg-[#0e0c0a]/85 px-3.5 py-1 text-xs font-semibold text-[#51af0e] backdrop-blur-md border border-white/10">
                      {branch.badge}
                    </span>
                    <span className="font-mono-tabular absolute right-5 top-5 rounded-full bg-[#e85d04] px-3.5 py-1 text-xs font-bold text-[#0e0c0a]">
                      {branch.items.length} Ürün
                    </span>
                  </div>

                  <div className="p-7 space-y-4">
                    <div>
                      <span className="text-xs uppercase tracking-widest text-[#d99b26]">
                        {branch.subtitle}
                      </span>
                      <h2 className="font-display mt-1 text-4xl font-bold uppercase text-[#f4efe6] group-hover:text-[#e85d04] transition-colors">
                        {branch.shortName}
                      </h2>
                    </div>

                    <p className="flex items-start gap-2 text-sm text-[#b6ab9c]">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#e85d04]" />
                      <span>{branch.address}</span>
                    </p>

                    <div className="flex items-center justify-between border-t border-white/10 pt-4">
                      <span className="font-mono-tabular text-xs text-[#84796c]">
                        Tel: {branch.phone}
                      </span>
                      <span className="inline-flex items-center gap-2 rounded-full bg-[#e85d04] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0e0c0a] transition group-hover:bg-[#ff7b1c]">
                        Menüyü Aç
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  const favoriteItems = activeBranchData.items.filter((i) => i.isFavorite);

  return (
    <div className="relative min-h-screen overflow-x-clip pt-20 pb-28">
      {/* Branch Compact Hero + Switcher */}
      <section className="relative border-b border-[rgba(244,239,230,0.1)] bg-[#13100d]">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            {/* Branch Info */}
            <div className="flex items-center gap-4">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-[rgba(244,239,230,0.16)]">
                <img
                  src={activeBranchData.heroImage}
                  alt={activeBranchData.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#51af0e]/15 px-2.5 py-0.5 font-mono-tabular text-[11px] font-semibold text-[#6ee01b]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#51af0e]" />
                    {activeBranchData.badge}
                  </span>
                  <span className="font-mono-tabular text-xs text-[#84796c]">
                    {activeBranchData.items.length} Ürün
                  </span>
                </div>
                <h1 className="font-display mt-1 text-3xl font-extrabold uppercase tracking-tight text-[#f4efe6] sm:text-4xl">
                  {activeBranchData.name} — QR Menü
                </h1>
                <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#b6ab9c]">
                  <a
                    href={activeBranchData.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#e85d04]"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#e85d04]" />
                    <span>{activeBranchData.address}</span>
                  </a>
                  <a
                    href={activeBranchData.phoneHref}
                    className="inline-flex items-center gap-1 font-mono-tabular hover:text-[#51af0e]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#51af0e]" />
                    <span>{activeBranchData.phone}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Branch Switcher + Share */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex rounded-full border border-[rgba(244,239,230,0.14)] bg-[#0e0c0a] p-1">
                {(["duacinari", "ozluce"] as BranchId[]).map((bId) => {
                  const b = menuData.branches[bId];
                  const active = bId === selectedBranch;
                  return (
                    <button
                      key={bId}
                      type="button"
                      onClick={() => switchBranch(bId)}
                      className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all ${
                        active
                          ? "bg-[#e85d04] text-[#0e0c0a]"
                          : "text-[#b6ab9c] hover:text-[#f4efe6]"
                      }`}
                    >
                      {b.shortName} ({b.items.length})
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleShareMenu}
                className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(244,239,230,0.16)] bg-[#171310] px-4 py-2.5 text-xs font-semibold text-[#f4efe6] hover:border-[#d99b26]"
              >
                {copiedMsg ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#51af0e]" />
                    <span>Link Kopyalandı</span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-3.5 w-3.5 text-[#d99b26]" />
                    <span>Paylaş</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Favori Lezzetler Horizontal Showcase */}
      {favoriteItems.length > 0 && (
        <section className="border-b border-[rgba(244,239,230,0.08)] bg-[#0e0c0a] py-6">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Flame className="h-4 w-4 text-[#e85d04]" />
                <h2 className="font-display text-xl font-bold uppercase tracking-wide text-[#f4efe6]">
                  Favori Yemekler
                </h2>
              </div>
              <span className="hidden sm:inline font-mono-tabular text-[11px] text-[#84796c]">
                En çok tercih edilenler →
              </span>
            </div>

            <div className="no-scrollbar flex gap-4 overflow-x-auto pb-2 snap-x">
              {favoriteItems.map((item) => {
                const qty = getItemQty(item.id);
                return (
                  <div
                    key={item.id}
                    className="group relative w-64 shrink-0 snap-start overflow-hidden rounded-2xl border border-[rgba(244,239,230,0.11)] bg-[#171310] transition hover:border-[#e85d04]/60"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setModalItem(item);
                        setModalNote(PREP_NOTES[item.category]?.[0] ?? "");
                      }}
                      className="block w-full text-left"
                    >
                      <div className="relative h-36 overflow-hidden bg-[#0e0c0a]">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#171310] via-transparent to-transparent" />
                        <span className="font-mono-tabular absolute right-2.5 top-2.5 rounded-full bg-[#0e0c0a]/85 px-2.5 py-0.5 text-xs font-bold text-[#ff8b3d] border border-[#e85d04]/35">
                          {item.priceFormatted}
                        </span>
                      </div>
                      <div className="px-4 pt-2 pb-12">
                        <span className="text-[10px] uppercase tracking-wider text-[#d99b26]">
                          {item.categoryName}
                        </span>
                        <h3 className="font-display text-xl font-bold uppercase text-[#f4efe6] truncate">
                          {item.title}
                        </h3>
                      </div>
                    </button>

                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                      <span className="text-[11px] text-[#84796c]">Masaya Ekle</span>
                      {qty > 0 ? (
                        <div className="flex items-center gap-2 rounded-full bg-[#e85d04] px-2 py-1 text-[#0e0c0a]">
                          <button
                            type="button"
                            onClick={() => decrementItem(item.id)}
                            className="flex h-5 w-5 items-center justify-center rounded-full bg-black/15"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="font-mono-tabular text-xs font-bold">{qty}</span>
                          <button
                            type="button"
                            onClick={() => addToCart(item)}
                            className="flex h-5 w-5 items-center justify-center rounded-full bg-black/15"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => addToCart(item)}
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(244,239,230,0.16)] bg-[#0e0c0a] text-[#f4efe6] hover:border-[#e85d04] hover:bg-[#e85d04] hover:text-[#0e0c0a]"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Sticky Search & Category Filter Rail */}
      <div className="sticky top-[60px] z-30 w-full border-b border-[rgba(244,239,230,0.1)] bg-[#0e0c0a]/95 backdrop-blur-lg">
        <div className="mx-auto w-full max-w-7xl px-4 py-3.5 sm:px-6 lg:px-8 space-y-3">
          <div className="flex w-full min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            {/* Search Input */}
            <div className="relative w-full min-w-0 flex-1 sm:max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#84796c]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Menüde ara... (İzmir, Adana, Şalgam)"
                className="w-full min-w-0 rounded-full border border-[rgba(244,239,230,0.14)] bg-[#171310] py-2.5 pl-10 pr-9 text-sm text-[#f4efe6] placeholder-[#84796c] focus:border-[#e85d04] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#84796c] hover:text-[#f4efe6]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Quick Style Filter */}
            <div className="no-scrollbar flex w-full min-w-0 items-center gap-1.5 overflow-x-auto sm:w-auto">
              <SlidersHorizontal className="h-3.5 w-3.5 shrink-0 text-[#84796c] mr-1" />
              {QUICK_TAGS.map((tag) => (
                <button
                  key={tag.id}
                  type="button"
                  onClick={() => setQuickTag(tag.id)}
                  className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition ${
                    quickTag === tag.id
                      ? "bg-[#d99b26] text-[#0e0c0a] font-bold"
                      : "border border-[rgba(244,239,230,0.1)] bg-[#171310] text-[#b6ab9c] hover:text-[#f4efe6]"
                  }`}
                >
                  {tag.label}
                </button>
              ))}
            </div>
          </div>

          {/* Category Tabs */}
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-0.5">
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${
                activeCategory === "all"
                  ? "bg-[#f4efe6] text-[#0e0c0a]"
                  : "border border-[rgba(244,239,230,0.12)] bg-[#171310] text-[#b6ab9c] hover:text-[#f4efe6]"
              }`}
            >
              Tümü ({activeBranchData.items.length})
            </button>
            {activeBranchData.categories.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setActiveCategory(cat.slug)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${
                  activeCategory === cat.slug
                    ? "bg-[#e85d04] text-[#0e0c0a]"
                    : "border border-[rgba(244,239,230,0.12)] bg-[#171310] text-[#b6ab9c] hover:text-[#f4efe6]"
                }`}
              >
                {cat.name} ({cat.count})
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Product Sections */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-12">
        {groupedSections.length === 0 ? (
          <div className="rounded-3xl border border-[rgba(244,239,230,0.1)] bg-[#171310] p-12 text-center space-y-3">
            <p className="font-display text-2xl font-bold uppercase text-[#f4efe6]">
              Aradığınız lezzet bu filtrede bulunamadı
            </p>
            <p className="text-sm text-[#b6ab9c]">
              Farklı bir arama kelimesi deneyebilir veya filtreleri temizleyebilirsiniz.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("all");
                setSearchQuery("");
                setQuickTag("all");
              }}
              className="mt-2 inline-flex items-center gap-2 rounded-full bg-[#e85d04] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0e0c0a]"
            >
              Filtreleri Sıfırla
            </button>
          </div>
        ) : (
          groupedSections.map(({ category, items }) => (
            <div key={category.slug} className="space-y-5">
              <div className="flex flex-col justify-between gap-2 border-b border-[rgba(244,239,230,0.1)] pb-4 sm:flex-row sm:items-end">
                <div>
                  <span className="font-mono-tabular text-[11px] uppercase tracking-[0.2em] text-[#e85d04]">
                    {items.length} Çeşit
                  </span>
                  <h2 className="font-display text-3xl font-bold uppercase text-[#f4efe6] sm:text-4xl">
                    {category.name}
                  </h2>
                </div>
                <p className="text-xs text-[#b6ab9c] sm:text-sm">{category.tagline}</p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((item) => {
                  const qty = getItemQty(item.id);
                  return (
                    <div
                      key={item.id}
                      className="group flex overflow-hidden rounded-2xl border border-[rgba(244,239,230,0.1)] bg-[#171310] transition-all hover:border-[#e85d04]/55"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setModalItem(item);
                          setModalNote(PREP_NOTES[item.category]?.[0] ?? "");
                        }}
                        className="relative w-32 sm:w-36 shrink-0 overflow-hidden bg-[#0e0c0a]"
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        {item.isFavorite && (
                          <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-md bg-[#0e0c0a]/85 px-1.5 py-0.5 text-[10px] font-bold text-[#d99b26] backdrop-blur-sm">
                            <Sparkles className="h-2.5 w-2.5" />
                            Favori
                          </span>
                        )}
                      </button>

                      <div className="flex min-w-0 flex-1 flex-col justify-between p-4">
                        <button
                          type="button"
                          onClick={() => {
                            setModalItem(item);
                            setModalNote(PREP_NOTES[item.category]?.[0] ?? "");
                          }}
                          className="text-left"
                        >
                          <h3 className="font-display text-xl font-bold uppercase leading-tight text-[#f4efe6] group-hover:text-[#e85d04] transition-colors">
                            {item.title}
                          </h3>
                          {item.description && (
                            <p className="mt-1.5 text-xs leading-relaxed text-[#b6ab9c] line-clamp-2">
                              {item.description}
                            </p>
                          )}
                        </button>

                        <div className="mt-4 flex items-center justify-between gap-2 pt-2 border-t border-white/5">
                          <span className="font-mono-tabular text-lg font-bold text-[#ff8b3d]">
                            {item.priceFormatted}
                          </span>

                          {qty > 0 ? (
                            <div className="flex items-center gap-2 rounded-full bg-[#e85d04] px-2.5 py-1 text-[#0e0c0a]">
                              <button
                                type="button"
                                onClick={() => decrementItem(item.id)}
                                aria-label="Azalt"
                                className="flex h-5 w-5 items-center justify-center rounded-full bg-black/15 hover:bg-black/25"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="font-mono-tabular text-xs font-bold">{qty}</span>
                              <button
                                type="button"
                                onClick={() => addToCart(item)}
                                aria-label="Artır"
                                className="flex h-5 w-5 items-center justify-center rounded-full bg-black/15 hover:bg-black/25"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => addToCart(item)}
                              className="inline-flex items-center gap-1 rounded-full border border-[rgba(244,239,230,0.16)] bg-[#0e0c0a] px-3 py-1.5 text-xs font-semibold text-[#f4efe6] transition hover:border-[#e85d04] hover:bg-[#e85d04] hover:text-[#0e0c0a]"
                            >
                              <Plus className="h-3.5 w-3.5" />
                              <span>Ekle</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </section>

      {/* PRODUCT DETAIL MODAL */}
      {modalItem && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={() => setModalItem(null)}
        >
          <div
            className="relative w-full max-w-lg overflow-hidden rounded-t-3xl border border-[rgba(244,239,230,0.16)] bg-[#171310] sm:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setModalItem(null)}
              aria-label="Kapat"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-[#f4efe6] backdrop-blur-md hover:bg-[#e85d04] hover:text-[#0e0c0a]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative h-64 bg-[#0e0c0a]">
              <img
                src={modalItem.image}
                alt={modalItem.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#171310] via-transparent to-transparent" />
              <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between">
                <div>
                  <span className="text-xs uppercase tracking-widest text-[#d99b26]">
                    {modalItem.categoryName} • {activeBranchData.shortName}
                  </span>
                  <h3 className="font-display text-3xl font-extrabold uppercase text-[#f4efe6]">
                    {modalItem.title}
                  </h3>
                </div>
                <span className="font-mono-tabular rounded-full bg-[#e85d04] px-4 py-1.5 text-lg font-extrabold text-[#0e0c0a]">
                  {modalItem.priceFormatted}
                </span>
              </div>
            </div>

            <div className="p-6 space-y-5">
              {modalItem.description && (
                <p className="text-sm leading-relaxed text-[#b6ab9c]">
                  {modalItem.description}
                </p>
              )}

              {/* Cross-branch availability info */}
              <div className="rounded-2xl border border-white/10 bg-[#0e0c0a]/70 p-3.5 flex items-center justify-between text-xs">
                <span className="text-[#84796c]">
                  {menuData.branches[otherBranchId].shortName} Şubesi Fiyatı:
                </span>
                {crossBranchMatch ? (
                  <span className="font-mono-tabular font-semibold text-[#51af0e]">
                    Mevcut • {crossBranchMatch.priceFormatted}
                  </span>
                ) : (
                  <span className="text-[#84796c]">Sadece {activeBranchData.shortName}</span>
                )}
              </div>

              {/* Prep Notes */}
              {PREP_NOTES[modalItem.category] && (
                <div className="space-y-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#d99b26]">
                    Hazırlama Notu (Opsiyonel)
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {PREP_NOTES[modalItem.category].map((note) => (
                      <button
                        key={note}
                        type="button"
                        onClick={() => setModalNote(note)}
                        className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                          modalNote === note
                            ? "bg-[#f4efe6] text-[#0e0c0a] font-bold"
                            : "border border-white/10 bg-[#0e0c0a] text-[#b6ab9c] hover:text-[#f4efe6]"
                        }`}
                      >
                        {note}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  addToCart(modalItem, modalNote);
                  setModalItem(null);
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#e85d04] py-4 text-sm font-bold uppercase tracking-wider text-[#0e0c0a] transition hover:bg-[#ff7b1c]"
              >
                <Plus className="h-4 w-4" />
                <span>Masa Notuma Ekle • {modalItem.priceFormatted}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FLOATING TABLE BILL BAR */}
      {totalCount > 0 && (
        <div className="fixed inset-x-0 bottom-4 z-40 mx-auto max-w-xl px-4">
          <button
            type="button"
            onClick={() => {
              setDrawerOpen(true);
              setWaiterMode(false);
            }}
            className="ember-glow flex w-full items-center justify-between rounded-full border border-[#e85d04]/60 bg-[#171310]/95 px-5 py-3.5 text-[#f4efe6] backdrop-blur-xl transition hover:border-[#ff7b1c]"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e85d04] font-mono-tabular text-sm font-extrabold text-[#0e0c0a]">
                {totalCount}
              </span>
              <div className="text-left">
                <div className="text-xs font-bold uppercase tracking-wider text-[#f4efe6]">
                  Masa Sipariş & Hesap Notum
                </div>
                <div className="text-[11px] text-[#b6ab9c]">
                  Garsona göster veya kişi başı böl
                </div>
              </div>
            </div>
            <div className="font-mono-tabular text-lg font-extrabold text-[#ff8b3d]">
              {formatTRY(totalPrice)}
            </div>
          </button>
        </div>
      )}

      {/* TABLE ORDER & SPLIT BILL DRAWER */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-sm"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="flex h-full w-full max-w-md flex-col border-l border-[rgba(244,239,230,0.14)] bg-[#13100d]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div>
                <span className="font-mono-tabular text-[10px] uppercase tracking-[0.2em] text-[#d99b26]">
                  {activeBranchData.name}
                </span>
                <h3 className="font-display text-2xl font-bold uppercase text-[#f4efe6]">
                  {waiterMode ? "Garson Sipariş Kartı" : "Masa Hesabım"}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setWaiterMode((v) => !v)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider transition ${
                    waiterMode
                      ? "bg-[#51af0e] text-[#0e0c0a]"
                      : "border border-white/15 bg-[#171310] text-[#f4efe6]"
                  }`}
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>{waiterMode ? "Normal Mod" : "Garsona Göster"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#171310] text-[#f4efe6]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cartEntries.length === 0 ? (
                <div className="py-16 text-center text-sm text-[#84796c]">
                  Listeniz boş. Menüden ürün ekleyerek masa hesabınızı hesaplayabilirsiniz.
                </div>
              ) : waiterMode ? (
                /* High-contrast large readable card for waiter */
                <div className="rounded-3xl border-2 border-[#e85d04] bg-[#f4efe6] p-6 text-[#0e0c0a] space-y-4">
                  <div className="flex items-center justify-between border-b border-black/15 pb-3">
                    <span className="font-display text-2xl font-extrabold uppercase">
                      Çınar Kokoreç • {activeBranchData.shortName}
                    </span>
                    <Receipt className="h-6 w-6 text-[#e85d04]" />
                  </div>
                  <ul className="space-y-3">
                    {cartEntries.map((e) => (
                      <li
                        key={e.key}
                        className="flex items-start justify-between gap-3 border-b border-black/10 pb-2.5"
                      >
                        <div>
                          <div className="text-lg font-extrabold leading-snug">
                            {e.qty}× {e.item.title}
                          </div>
                          {e.note && (
                            <div className="mt-0.5 inline-block rounded bg-[#e85d04]/15 px-2 py-0.5 text-xs font-bold text-[#9a3b00]">
                              Not: {e.note}
                            </div>
                          )}
                        </div>
                        <span className="font-mono-tabular text-base font-bold shrink-0">
                          {formatTRY(e.item.price * e.qty)}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center justify-between pt-2 text-xl font-extrabold">
                    <span>TOPLAM</span>
                    <span className="font-mono-tabular">{formatTRY(totalPrice)}</span>
                  </div>
                </div>
              ) : (
                cartEntries.map((entry) => (
                  <div
                    key={entry.key}
                    className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-[#171310] p-3.5"
                  >
                    <img
                      src={entry.item.image}
                      alt={entry.item.title}
                      className="h-14 w-14 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <h4 className="font-semibold text-sm text-[#f4efe6] truncate">
                        {entry.item.title}
                      </h4>
                      {entry.note && (
                        <p className="text-[11px] text-[#d99b26]">{entry.note}</p>
                      )}
                      <div className="font-mono-tabular mt-1 text-xs font-bold text-[#ff8b3d]">
                        {formatTRY(entry.item.price * entry.qty)}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 rounded-full border border-white/10 bg-[#0e0c0a] px-2 py-1">
                      <button
                        type="button"
                        onClick={() => updateCartKeyQty(entry.key, -1)}
                        className="flex h-6 w-6 items-center justify-center rounded-full text-[#b6ab9c] hover:text-[#f4efe6]"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="font-mono-tabular text-xs font-bold text-[#f4efe6]">
                        {entry.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCartKeyQty(entry.key, 1)}
                        className="flex h-6 w-6 items-center justify-center rounded-full text-[#b6ab9c] hover:text-[#f4efe6]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Split Bill & Actions */}
            {cartEntries.length > 0 && (
              <div className="border-t border-white/10 bg-[#0e0c0a] p-6 space-y-4">
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#171310] px-4 py-3">
                  <div className="flex items-center gap-2 text-xs text-[#b6ab9c]">
                    <Users className="h-4 w-4 text-[#d99b26]" />
                    <span>Kişi Başı Hesap Böl</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSplitPeople((p) => Math.max(1, p - 1))}
                      className="flex h-6 w-6 items-center justify-center rounded-full border border-white/15 text-xs"
                    >
                      -
                    </button>
                    <span className="font-mono-tabular w-6 text-center text-sm font-bold">
                      {splitPeople}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSplitPeople((p) => Math.min(12, p + 1))}
                      className="flex h-6 w-6 items-center justify-center rounded-full border border-white/15 text-xs"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm text-[#b6ab9c]">
                    <span>Toplam Tutar ({totalCount} Ürün)</span>
                    <span className="font-mono-tabular text-xl font-extrabold text-[#f4efe6]">
                      {formatTRY(totalPrice)}
                    </span>
                  </div>
                  {splitPeople > 1 && (
                    <div className="flex items-center justify-between text-xs text-[#51af0e]">
                      <span>{splitPeople} Kişi • Kişi Başı</span>
                      <span className="font-mono-tabular font-bold">
                        {formatTRY(totalPrice / splitPeople)}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setCart({})}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 px-4 py-3 text-xs font-semibold text-[#b6ab9c] hover:border-red-500/60 hover:text-red-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Temizle</span>
                  </button>
                  <a
                    href={activeBranchData.phoneHref}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#e85d04] py-3 text-xs font-bold uppercase tracking-wider text-[#0e0c0a] hover:bg-[#ff7b1c]"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>Şubeyi Ara ({activeBranchData.shortName})</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
