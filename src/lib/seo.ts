import menuRaw from "@/data/menu.json";
import siteRaw from "@/data/site.json";
import type { MenuDataset, BranchId } from "@/types/menu";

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

/** Build an absolute URL from a site-relative path. */
export function abs(path = "/"): string {
  return new URL(path, SITE_URL).toString();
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

const BRANCH_PATH: Record<BranchId, string> = {
  duacinari: "/menu/duacinari",
  ozluce: "/menu/ozluce",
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
    logo: abs("/assets/promo/header/cinar_kokorec_logo.png"),
    image: abs(OG_IMAGE_PATH),
    slogan: SITE_TAGLINE,
    foundingDate: FOUNDED,
    areaServed: { "@type": "City", name: "Bursa" },
    sameAs: [siteRaw.brand.wholesaleUrl, siteRaw.about.googleReviewsUrl],
  };
}

/** WebSite schema with an in-site search action (helps Sitelinks search box). */
export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": abs("/#website"),
    url: SITE_URL,
    name: SITE_NAME,
    inLanguage: "tr-TR",
    publisher: { "@id": abs("/#organization") },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: abs("/menu?q={search_term_string}"),
      },
      "query-input": "required name=search_term_string",
    },
  };
}

/** Restaurant (LocalBusiness) schema per branch — the core of local/GEO SEO. */
export function restaurantSchema(branchId: BranchId) {
  const b = menu.branches[branchId];
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": abs(`${BRANCH_PATH[branchId]}#restaurant`),
    name: `${SITE_NAME} — ${b.shortName}`,
    image: abs(OG_IMAGE_PATH),
    url: abs(BRANCH_PATH[branchId]),
    telephone: b.phone,
    priceRange: "₺₺",
    servesCuisine: ["Türk Mutfağı", "Kokoreç", "Kebap", "Sokak Lezzetleri"],
    address: postalAddress(branchId),
    hasMap: b.mapUrl,
    hasMenu: abs(BRANCH_PATH[branchId]),
    acceptsReservations: "False",
    parentOrganization: { "@id": abs("/#organization") },
    areaServed: { "@type": "City", name: "Bursa" },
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
