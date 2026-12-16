"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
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
  Eye,
  Check,
  Sparkles,
  Trash2,
  SlidersHorizontal,
} from "lucide-react";
import menuRaw from "@/data/menu.json";
import type { BranchId, CategorySlug, MenuDataset, MenuItem } from "@/types/menu";
import { normalizeTurkish, formatTRY } from "@/lib/turkish";
import { branchPath, branchTitle, itemPath, itemTitle } from "@/lib/menu";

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

/** Real, crawlable link to a product page that opens in place on a plain click. */
function ProductLink({
  href,
  onOpen,
  ...rest
}: { href: string; onOpen: () => void } & Omit<
  React.AnchorHTMLAttributes<HTMLAnchorElement>,
  "href" | "onClick"
>) {
  return (
    <a
      href={href}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        onOpen();
      }}
      {...rest}
    />
  );
}

export function QrMenuExperience({
  initialBranch,
}: {
  initialBranch?: BranchId;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const selectedBranch: BranchId | null = initialBranch ?? null;
  const [activeCategory, setActiveCategory] = useState<CategorySlug | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [quickTag, setQuickTag] = useState("all");
  const [modalNote, setModalNote] = useState("");
  const [cart, setCart] = useState<Record<string, TableCartEntry>>({});
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [waiterMode, setWaiterMode] = useState(false);
  const [splitPeople, setSplitPeople] = useState(1);
  const [copiedMsg, setCopiedMsg] = useState(false);

  // Links printed before branches had their own address: /menu?sube=ozluce
  useEffect(() => {
    if (initialBranch) return;
    const sube = new URLSearchParams(window.location.search).get("sube");
    if (sube === "ozluce" || sube === "duacinari") router.replace(branchPath(sube));
  }, [initialBranch, router]);

  const activeBranchData = selectedBranch ? menuData.branches[selectedBranch] : null;
  const otherBranchId: BranchId = selectedBranch === "ozluce" ? "duacinari" : "ozluce";

  // The address decides which product is open: /menu/<branch>/<slug>/
  const openSlug = pathname.split("/").filter(Boolean)[2];
  const modalItem = useMemo(
    () => activeBranchData?.items.find((i) => i.slug === openSlug) ?? null,
    [activeBranchData, openSlug]
  );
  const openedInPlace = useRef(false);

  const openItem = (item: MenuItem) => {
    if (!selectedBranch) return;
    openedInPlace.current = true;
    window.history.pushState(null, "", itemPath(selectedBranch, item.slug));
  };

  const closeItem = () => {
    if (!selectedBranch) return;
    if (openedInPlace.current) {
      openedInPlace.current = false;
      window.history.back();
    } else {
      window.history.pushState(null, "", branchPath(selectedBranch));
    }
  };

  useEffect(() => {
    if (!selectedBranch) return;
    if (modalItem) setModalNote(PREP_NOTES[modalItem.category]?.[0] ?? "");
    else openedInPlace.current = false;
    document.title = modalItem
      ? itemTitle(selectedBranch, modalItem)
      : branchTitle(selectedBranch);
  }, [modalItem, selectedBranch]);

  useEffect(() => {
    if (!modalItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeItem();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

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
          title: document.title,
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
    return other.items.find((i) => i.slug === modalItem.slug);
  }, [modalItem, selectedBranch, otherBranchId]);

  // 1. BRANCH SELECTOR VIEW (when /menu visited with no branch chosen)
  if (!activeBranchData) {
    return (
      <section className="relative min-h-screen pt-28 pb-20 bg-theme-canvas">
        <div className="charcoal-grain absolute inset-0 opacity-45 pointer-events-none" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-12">
            <div className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-theme-card px-4 py-1.5">
              <span className="h-2 w-2 rounded-full bg-accent" />
              <span className="font-mono-tabular text-xs uppercase tracking-[0.2em] text-theme-ink">
                Dijital QR Menü • Şube Seçimi
              </span>
            </div>
            <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight text-theme-ink sm:text-6xl">
              Hangi Şubemizdesiniz?
            </h1>
            <p className="text-sm sm:text-base text-theme-muted">
              Güncel fiyatlar, porsiyon seçenekleri ve masadan sipariş hesaplayıcısı için
              bulunduğunuz Çınar Kokoreç şubesini seçin.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {(["ozluce", "duacinari"] as BranchId[]).map((bId) => {
              const branch = menuData.branches[bId];
              return (
                <Link
                  key={bId}
                  href={branchPath(bId)}
                  className="group relative overflow-hidden rounded-3xl border border-theme bg-theme-card text-left transition-all duration-300 hover:-translate-y-1 hover:border-accent"
                >
                  <div className="relative h-72 overflow-hidden bg-[#0e0c0a]">
                    <img
                      src={branch.heroImage}
                      alt={branch.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/20" />
                    <span className="font-mono-tabular absolute left-5 top-5 rounded-full bg-[#0e0c0a]/85 px-3.5 py-1 text-xs font-semibold text-leaf backdrop-blur-md border border-white/10">
                      {branch.badge}
                    </span>
                    <span className="font-mono-tabular absolute right-5 top-5 rounded-full bg-accent px-3.5 py-1 text-xs font-bold text-on-accent">
                      {branch.items.length} Ürün
                    </span>
                  </div>

                  <div className="p-7 space-y-4">
                    <div>
                      <span className="text-xs uppercase tracking-widest text-theme-soft">
                        {branch.subtitle}
                      </span>
                      <h2 className="font-display mt-1 text-4xl font-bold uppercase text-theme-ink group-hover:text-accent transition-colors">
                        {branch.shortName}
                      </h2>
                    </div>

                    <p className="flex items-start gap-2 text-sm text-theme-muted">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span>{branch.address}</span>
                    </p>

                    <div className="flex items-center justify-between border-t border-theme pt-4">
                      <span className="font-mono-tabular text-xs text-theme-dim">
                        Tel: {branch.phone}
                      </span>
                      <span className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-on-accent transition group-hover:bg-accent-hot">
                        Menüyü Aç
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  // One h1 per page: the open product, otherwise the branch
  const BranchHeading = modalItem ? "p" : "h1";
  const favoriteItems = activeBranchData.items.filter((i) => i.isFavorite);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-theme-canvas pt-20 pb-28">
      {/* Branch Compact Hero + Switcher */}
      <section className="relative border-b border-theme bg-theme-section">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            {/* Branch Info */}
            <div className="flex items-center gap-4">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-theme bg-[#0e0c0a]">
                <img
                  src={activeBranchData.heroImage}
                  alt={activeBranchData.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/15 px-2.5 py-0.5 font-mono-tabular text-[0.6875rem] font-semibold text-theme-accent">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    {activeBranchData.badge}
                  </span>
                  <span className="font-mono-tabular text-xs text-theme-dim">
                    {activeBranchData.items.length} Ürün
                  </span>
                </div>
                <BranchHeading className="font-display mt-1 text-3xl font-extrabold uppercase tracking-tight text-theme-ink sm:text-4xl">
                  {activeBranchData.name} — QR Menü
                </BranchHeading>
                <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-theme-muted">
                  <a
                    href={activeBranchData.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-accent"
                  >
                    <MapPin className="h-3.5 w-3.5 text-accent" />
                    <span>{activeBranchData.address}</span>
                  </a>
                  <a
                    href={activeBranchData.phoneHref}
                    className="inline-flex items-center gap-1 font-mono-tabular hover:text-theme-accent"
                  >
                    <Phone className="h-3.5 w-3.5 text-accent" />
                    <span>{activeBranchData.phone}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Branch Switcher + Share */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex rounded-full border border-theme bg-theme-canvas p-1">
                {(["duacinari", "ozluce"] as BranchId[]).map((bId) => {
                  const b = menuData.branches[bId];
                  const active = bId === selectedBranch;
                  return (
                    <Link
                      key={bId}
                      href={branchPath(bId)}
                      aria-current={active ? "page" : undefined}
                      className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all ${
                        active
                          ? "bg-accent text-on-accent"
                          : "text-theme-muted hover:text-theme-ink"
                      }`}
                    >
                      {b.shortName} ({b.items.length})
                    </Link>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleShareMenu}
                className="inline-flex items-center gap-1.5 rounded-full border border-theme bg-theme-card px-4 py-2.5 text-xs font-semibold text-theme-ink hover:border-accent"
              >
                {copiedMsg ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-accent" />
                    <span>Link Kopyalandı</span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-3.5 w-3.5 text-theme-soft" />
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
        <section className="border-b border-theme bg-theme-canvas py-6">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Flame className="h-4 w-4 text-accent" />
                <h2 className="font-display text-xl font-bold uppercase tracking-wide text-theme-ink">
                  Favori Yemekler
                </h2>
              </div>
              <span className="hidden sm:inline font-mono-tabular text-[0.6875rem] text-theme-dim">
                En çok tercih edilenler →
              </span>
            </div>

            <div className="no-scrollbar flex gap-4 overflow-x-auto pb-2 snap-x">
              {favoriteItems.map((item) => {
                const qty = getItemQty(item.id);
                return (
                  <div
                    key={item.id}
                    className="group relative w-64 shrink-0 snap-start overflow-hidden rounded-2xl border border-theme bg-theme-card transition hover:border-accent/60"
                  >
                    <ProductLink
                      href={itemPath(activeBranchData.id, item.slug)}
                      onOpen={() => openItem(item)}
                      className="block w-full text-left"
                    >
                      <div className="relative h-36 overflow-hidden bg-[#0e0c0a]">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                        <span className="font-mono-tabular absolute right-2.5 top-2.5 rounded-full bg-[#0e0c0a]/85 px-2.5 py-0.5 text-xs font-bold text-leaf border border-accent/35">
                          {item.priceFormatted}
                        </span>
                      </div>
                      <div className="px-4 pt-2 pb-12">
                        <span className="text-[0.625rem] uppercase tracking-wider text-theme-soft">
                          {item.categoryName}
                        </span>
                        <h3 className="font-display text-xl font-bold uppercase text-theme-ink truncate">
                          {item.title}
                        </h3>
                      </div>
                    </ProductLink>

                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                      <span className="text-[0.6875rem] text-theme-dim">Masaya Ekle</span>
                      {qty > 0 ? (
                        <div className="flex items-center gap-2 rounded-full bg-accent px-2 py-1 text-on-accent">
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
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-theme bg-theme-canvas text-theme-ink hover:border-accent hover:bg-accent hover:text-on-accent"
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
      <div className="sticky top-[3.75rem] z-30 sm:top-[4.25rem] w-full hairline-b bg-glass-canvas backdrop-blur-xl">
        <div className="mx-auto w-full max-w-7xl px-4 py-3.5 sm:px-6 lg:px-8 space-y-3">
          <div className="flex w-full min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            {/* Search Input */}
            <div className="relative w-full min-w-0 flex-1 sm:max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-theme-dim" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Menüde ara... (İzmir, Adana, Şalgam)"
                className="w-full min-w-0 rounded-full border border-theme bg-theme-card py-2.5 pl-10 pr-9 text-sm text-theme-ink placeholder:text-theme-dim focus:border-accent focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-theme-dim hover:text-theme-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Quick Style Filter */}
            <div className="no-scrollbar flex w-full min-w-0 items-center gap-1.5 overflow-x-auto sm:w-auto">
              <SlidersHorizontal className="h-3.5 w-3.5 shrink-0 text-theme-dim mr-1" />
              {QUICK_TAGS.map((tag) => (
                <button
                  key={tag.id}
                  type="button"
                  onClick={() => setQuickTag(tag.id)}
                  className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition ${
                    quickTag === tag.id
                      ? "bg-accent/15 text-theme-accent font-bold ring-1 ring-inset ring-accent"
                      : "border border-theme bg-theme-card text-theme-muted hover:text-theme-ink"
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
                  ? "bg-theme-ink text-theme-canvas"
                  : "border border-theme bg-theme-card text-theme-muted hover:text-theme-ink"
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
                    ? "bg-accent text-on-accent"
                    : "border border-theme bg-theme-card text-theme-muted hover:text-theme-ink"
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
          <div className="rounded-3xl border border-theme bg-theme-card p-12 text-center space-y-3">
            <p className="font-display text-2xl font-bold uppercase text-theme-ink">
              Aradığınız lezzet bu filtrede bulunamadı
            </p>
            <p className="text-sm text-theme-muted">
              Farklı bir arama kelimesi deneyebilir veya filtreleri temizleyebilirsiniz.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("all");
                setSearchQuery("");
                setQuickTag("all");
              }}
              className="mt-2 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-on-accent"
            >
              Filtreleri Sıfırla
            </button>
          </div>
        ) : (
          groupedSections.map(({ category, items }) => (
            <div key={category.slug} className="space-y-5">
              <div className="flex flex-col justify-between gap-2 border-b border-theme pb-4 sm:flex-row sm:items-end">
                <div>
                  <span className="font-mono-tabular text-[0.6875rem] uppercase tracking-[0.2em] text-theme-accent">
                    {items.length} Çeşit
                  </span>
                  <h2 className="font-display text-3xl font-bold uppercase text-theme-ink sm:text-4xl">
                    {category.name}
                  </h2>
                </div>
                <p className="text-xs text-theme-muted sm:text-sm">{category.tagline}</p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((item) => {
                  const qty = getItemQty(item.id);
                  return (
                    <div
                      key={item.id}
                      className="group flex overflow-hidden rounded-2xl border border-theme bg-theme-card transition-all hover:border-accent/55"
                    >
                      <ProductLink
                        href={itemPath(activeBranchData.id, item.slug)}
                        onOpen={() => openItem(item)}
                        className="relative w-32 sm:w-36 shrink-0 overflow-hidden bg-[#0e0c0a]"
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        {item.isFavorite && (
                          <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-md bg-[#0e0c0a]/85 px-1.5 py-0.5 text-[0.625rem] font-bold text-leaf-soft backdrop-blur-sm">
                            <Sparkles className="h-2.5 w-2.5" />
                            Favori
                          </span>
                        )}
                      </ProductLink>

                      <div className="flex min-w-0 flex-1 flex-col justify-between p-4">
                        <ProductLink
                          href={itemPath(activeBranchData.id, item.slug)}
                          onOpen={() => openItem(item)}
                          className="text-left"
                        >
                          <h3 className="font-display text-xl font-bold uppercase leading-tight text-theme-ink group-hover:text-accent transition-colors">
                            {item.title}
                          </h3>
                          {item.description && (
                            <p className="mt-1.5 text-xs leading-relaxed text-theme-muted line-clamp-2">
                              {item.description}
                            </p>
                          )}
                        </ProductLink>

                        <div className="mt-4 flex items-center justify-between gap-2 pt-2 border-t border-theme">
                          <span className="font-mono-tabular text-lg font-bold text-theme-accent">
                            {item.priceFormatted}
                          </span>

                          {qty > 0 ? (
                            <div className="flex items-center gap-2 rounded-full bg-accent px-2.5 py-1 text-on-accent">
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
                              className="inline-flex items-center gap-1 rounded-full border border-theme bg-theme-canvas px-3 py-1.5 text-xs font-semibold text-theme-ink transition hover:border-accent hover:bg-accent hover:text-on-accent"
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
          onClick={closeItem}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={modalItem.fullName}
            className="relative w-full max-w-lg overflow-hidden rounded-t-3xl border border-theme bg-theme-card sm:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeItem}
              aria-label="Kapat"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-[#f4efe6] backdrop-blur-md hover:bg-accent hover:text-on-accent"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative h-64 bg-[#0e0c0a]">
              <img
                src={modalItem.image}
                alt={modalItem.fullName}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between gap-4">
                <div>
                  <span className="text-xs uppercase tracking-widest text-leaf-soft">
                    {modalItem.categoryName} • {activeBranchData.shortName}
                  </span>
                  <h1 className="font-display text-3xl font-extrabold uppercase text-[#f4efe6]">
                    {modalItem.fullName}
                  </h1>
                </div>
                <span className="font-mono-tabular shrink-0 whitespace-nowrap rounded-full bg-accent px-4 py-1.5 text-lg font-extrabold text-on-accent">
                  {modalItem.priceFormatted}
                </span>
              </div>
            </div>

            <div className="p-6 space-y-5">
              {modalItem.description && (
                <p className="text-sm leading-relaxed text-theme-muted">
                  {modalItem.description}
                </p>
              )}

              {/* Cross-branch availability info */}
              <div className="rounded-2xl border border-theme bg-theme-canvas p-3.5 flex items-center justify-between text-xs">
                <span className="text-theme-dim">
                  {menuData.branches[otherBranchId].shortName} Şubesi Fiyatı:
                </span>
                {crossBranchMatch ? (
                  <Link
                    href={itemPath(otherBranchId, crossBranchMatch.slug)}
                    className="font-mono-tabular font-semibold text-theme-accent underline-offset-4 hover:underline"
                  >
                    {crossBranchMatch.priceFormatted}
                  </Link>
                ) : (
                  <span className="text-theme-dim">Sadece {activeBranchData.shortName}</span>
                )}
              </div>

              {/* Prep Notes */}
              {PREP_NOTES[modalItem.category] && (
                <div className="space-y-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-theme-soft">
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
                            ? "bg-theme-ink text-theme-canvas font-bold"
                            : "border border-theme bg-theme-canvas text-theme-muted hover:text-theme-ink"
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
                  closeItem();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-accent py-4 text-sm font-bold uppercase tracking-wider text-on-accent transition hover:bg-accent-hot"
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
            className="accent-glow flex w-full items-center justify-between gap-3 rounded-full border border-accent/60 bg-theme-card px-5 py-3.5 text-theme-ink transition-colors hover:border-accent-hot"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent font-mono-tabular text-sm font-extrabold text-on-accent">
                {totalCount}
              </span>
              <div className="min-w-0 text-left">
                <div className="truncate text-sm font-semibold text-theme-ink">
                  Masa Hesabım
                </div>
                <div className="truncate text-[0.6875rem] text-theme-muted">
                  Garsona göster veya kişi başı böl
                </div>
              </div>
            </div>
            <div className="shrink-0 whitespace-nowrap font-mono-tabular text-lg font-extrabold text-theme-accent">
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
            className="flex h-full w-full max-w-md flex-col border-l border-theme bg-theme-section"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-theme px-6 py-4">
              <div>
                <span className="font-mono-tabular text-[0.625rem] uppercase tracking-[0.2em] text-theme-soft">
                  {activeBranchData.name}
                </span>
                <h3 className="font-display text-2xl font-bold uppercase text-theme-ink">
                  {waiterMode ? "Garson Sipariş Kartı" : "Masa Hesabım"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Kapat"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-theme bg-theme-card text-theme-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cartEntries.length === 0 ? (
                <div className="py-16 text-center text-sm text-theme-dim">
                  Listeniz boş. Menüden ürün ekleyerek masa hesabınızı hesaplayabilirsiniz.
                </div>
              ) : waiterMode ? (
                /* High-contrast large readable card for waiter */
                <div className="rounded-3xl border-2 border-accent bg-[#fffdf9] p-6 text-[#0e0c0a] space-y-4 shadow-lg">
                  <div className="flex items-center justify-between border-b border-black/15 pb-3">
                    <span className="font-display text-2xl font-extrabold uppercase">
                      Çınar Kokoreç • {activeBranchData.shortName}
                    </span>
                    <Flame className="h-6 w-6 text-accent" />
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
                            <div className="mt-0.5 inline-block rounded bg-accent/15 px-2 py-0.5 text-xs font-bold text-[#0b5f35]">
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
                    className="flex items-center gap-3.5 rounded-2xl border border-theme bg-theme-card p-3.5"
                  >
                    <img
                      src={entry.item.image}
                      alt={entry.item.title}
                      className="h-14 w-14 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <h4 className="font-semibold text-sm text-theme-ink truncate">
                        {entry.item.title}
                      </h4>
                      {entry.note && (
                        <p className="text-[0.6875rem] text-theme-soft">{entry.note}</p>
                      )}
                      <div className="font-mono-tabular mt-1 text-xs font-bold text-theme-accent">
                        {formatTRY(entry.item.price * entry.qty)}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 rounded-full border border-theme bg-theme-canvas px-2 py-1">
                      <button
                        type="button"
                        onClick={() => updateCartKeyQty(entry.key, -1)}
                        className="flex h-6 w-6 items-center justify-center rounded-full text-theme-muted hover:text-theme-ink"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="font-mono-tabular text-xs font-bold text-theme-ink">
                        {entry.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCartKeyQty(entry.key, 1)}
                        className="flex h-6 w-6 items-center justify-center rounded-full text-theme-muted hover:text-theme-ink"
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
              <div className="border-t border-theme bg-theme-canvas p-6 space-y-4">
                <div className="flex items-center justify-between rounded-2xl border border-theme bg-theme-card px-4 py-3">
                  <div className="flex items-center gap-2 text-xs text-theme-muted">
                    <Users className="h-4 w-4 text-theme-soft" />
                    <span>Kişi Başı Hesap Böl</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSplitPeople((p) => Math.max(1, p - 1))}
                      className="flex h-6 w-6 items-center justify-center rounded-full border border-theme text-xs text-theme-ink"
                    >
                      -
                    </button>
                    <span className="font-mono-tabular w-6 text-center text-sm font-bold text-theme-ink">
                      {splitPeople}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSplitPeople((p) => Math.min(12, p + 1))}
                      className="flex h-6 w-6 items-center justify-center rounded-full border border-theme text-xs text-theme-ink"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm text-theme-muted">
                    <span>Toplam Tutar ({totalCount} Ürün)</span>
                    <span className="font-mono-tabular text-xl font-extrabold text-theme-ink">
                      {formatTRY(totalPrice)}
                    </span>
                  </div>
                  {splitPeople > 1 && (
                    <div className="flex items-center justify-between text-xs text-theme-accent">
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
                    aria-label="Listeyi temizle"
                    title="Temizle"
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-theme text-theme-muted transition hover:border-red-500/60 hover:text-red-500"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setWaiterMode((v) => !v)}
                    className={`inline-flex h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full px-2 text-[0.8125rem] font-semibold transition-colors ${
                      waiterMode
                        ? "bg-theme-ink text-theme-canvas"
                        : "border border-accent/50 bg-theme-card text-theme-ink hover:border-accent"
                    }`}
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>{waiterMode ? "Normal Mod" : "Garsona Göster"}</span>
                  </button>
                  <a
                    href={activeBranchData.phoneHref}
                    className="inline-flex h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-accent px-2 text-[0.8125rem] font-semibold text-on-accent transition-colors hover:bg-accent-hot"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>Şubeyi Ara</span>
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
