import menuRaw from "@/data/menu.json";
import siteRaw from "@/data/site.json";
import type { BranchData, BranchId, MenuDataset, MenuItem } from "@/types/menu";
import { branchPath, itemPath } from "@/lib/menu";

const menu = menuRaw as MenuDataset;

/**
 * Canonical production origin. The site currently lives on Vercel; switch this
 * to the brand domain (e.g. https://cinarkokorec.com) once DNS points here and
 * every canonical URL, sitemap entry and OG link follows automatically.
 */
export const SITE_URL = "https://cinar-kokorec-tau.vercel.app";
export const SITE_NAME = "Çınar Kokoreç";
export const SITE_LEGAL_NAME = "Çınar Kokoreç";
export const SITE_TAGLINE = siteRaw.brand.tagline;
export const FOUNDED = String(siteRaw.brand.founded);

export const SITE_DESCRIPTION =
  "1991'den beri Bursa'da odun ateşinde kuzu kokoreç, saf İzmir usulü kokoreç, zırh kıyması kebap ve midye dolma. Duaçınarı (Yıldırım) ve Özlüce (Nilüfer) şubelerimizin güncel fiyatlı canlı QR menüsü.";

export const SITE_KEYWORDS = [
  "çınar kokoreç",
  "kokoreç bursa",
  "bursa kokoreç",
  "duaçınarı kokoreç",
  "özlüce kokoreç",
  "yıldırım kokoreç",
  "nilüfer kokoreç",
  "izmir usulü kokoreç",
  "kuzu kokoreç",
  "zırh kıyması kebap",
  "midye dolma bursa",
  "bursa kokoreç nerede",
  "toptan kokoreç",
  "çınar kokoreç qr menü",
  "bursa kokoreç fiyatları",
];

/** Absolute URL for a site path. Pages get the trailing slash they are served with. */
export function abs(path = "/"): string {
  const url = new URL(path, SITE_URL);
  if (!url.pathname.endsWith("/") && !/\.\w+$/.test(url.pathname)) url.pathname += "/";
  return url.toString();
}

export const BRANCH_IDS: BranchId[] = ["duacinari", "ozluce"];

export function branchMenu(branch: BranchId): BranchData {
  return menu.branches[branch];
}

export function findItem(branch: BranchId, slug: string): MenuItem {
  const item = menu.branches[branch].items.find((i) => i.slug === slug);
  if (!item) throw new Error(`Unknown menu item: ${branch}/${slug}`);
  return item;
}

export const OG_IMAGE_PATH = "/opengraph-image.png";

type PostalParts = {
  street: string;
  locality: string;
  region: string;
  postalCode: string;
};

const BRANCH_ADDRESS: Record<BranchId, PostalParts> = {
  duacinari: {
    street: "Şükraniye Mah. Ankara Yolu Cd. No:258",
    locality: "Yıldırım",
    region: "Bursa",
    postalCode: "16270",
  },
  ozluce: {
    street: "Özlüce Mah. Özlüce Sk. No:53",
    locality: "Nilüfer",
    region: "Bursa",
    postalCode: "16120",
  },
};

function postalAddress(branchId: BranchId) {
  const a = BRANCH_ADDRESS[branchId];
  return {
    "@type": "PostalAddress",
    streetAddress: a.street,
    addressLocality: a.locality,
    addressRegion: a.region,
    postalCode: a.postalCode,
    addressCountry: "TR",
  };
}

/** Organization-level schema for the brand (used site-wide). */
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": abs("/#organization"),
    name: SITE_NAME,
    legalName: SITE_LEGAL_NAME,
    url: SITE_URL,
    logo: abs("/assets/brand/cinar-kokorec-logo.png"),
    image: abs(OG_IMAGE_PATH),
    slogan: SITE_TAGLINE,
    foundingDate: FOUNDED,
    areaServed: { "@type": "City", name: "Bursa" },
    sameAs: [siteRaw.brand.wholesaleUrl, siteRaw.about.googleReviewsUrl],
  };
}

/** WebSite schema. */
export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": abs("/#website"),
    url: SITE_URL,
    name: SITE_NAME,
    inLanguage: "tr-TR",
    publisher: { "@id": abs("/#organization") },
  };
}

/** Restaurant (LocalBusiness) schema per branch — the core of local/GEO SEO. */
export function restaurantSchema(branchId: BranchId) {
  const b = menu.branches[branchId];
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": abs(`${branchPath(branchId)}#restaurant`),
    name: `${SITE_NAME} — ${b.shortName}`,
    image: abs(OG_IMAGE_PATH),
    url: abs(branchPath(branchId)),
    telephone: b.phone,
    priceRange: "₺₺",
    servesCuisine: ["Türk Mutfağı", "Kokoreç", "Kebap", "Sokak Lezzetleri"],
    address: postalAddress(branchId),
    hasMap: b.mapUrl,
    hasMenu: { "@id": abs(`${branchPath(branchId)}#menu`) },
    acceptsReservations: "False",
    parentOrganization: { "@id": abs("/#organization") },
    areaServed: { "@type": "City", name: "Bursa" },
  };
}

function offer(branchId: BranchId, item: MenuItem) {
  return {
    "@type": "Offer",
    url: abs(itemPath(branchId, item.slug)),
    price: item.price,
    priceCurrency: "TRY",
    availability: "https://schema.org/InStoreOnly",
    seller: { "@id": abs(`${branchPath(branchId)}#restaurant`) },
  };
}

/** Full branch menu: sections and items with prices. */
export function menuSchema(branchId: BranchId) {
  const b = menu.branches[branchId];
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    "@id": abs(`${branchPath(branchId)}#menu`),
    name: `${SITE_NAME} ${b.shortName} Menüsü`,
    inLanguage: "tr-TR",
    hasMenuSection: b.categories.map((c) => ({
      "@type": "MenuSection",
      name: c.name,
      hasMenuItem: b.items
        .filter((i) => i.category === c.slug)
        .map((i) => ({
          "@type": "MenuItem",
          name: i.fullName,
          description: i.description || undefined,
          image: abs(i.image),
          url: abs(itemPath(branchId, i.slug)),
          offers: offer(branchId, i),
        })),
    })),
  };
}

/** Single product with its price, for Google's product results. */
export function productSchema(branchId: BranchId, item: MenuItem) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": abs(`${itemPath(branchId, item.slug)}#product`),
    name: item.fullName,
    description: item.description || undefined,
    image: abs(item.image),
    sku: item.id,
    category: item.categoryName,
    offers: offer(branchId, item),
  };
}

/** Breadcrumb trail for a page. */
export function breadcrumbSchema(
  trail: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: abs(t.path),
    })),
  };
}
