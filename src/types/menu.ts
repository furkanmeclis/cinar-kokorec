export type BranchId = "duacinari" | "ozluce";

export type CategorySlug = "kokorecler" | "kebaplar" | "tatlilar" | "icecekler";

export interface MenuCategory {
  slug: CategorySlug;
  name: string;
  tagline: string;
  image: string;
  count: number;
}

export interface MenuItem {
  id: string;
  wpId: number;
  title: string;
  /** Permanent URL segment. Never change it once published; equal across branches for the same product. */
  slug: string;
  /** Unambiguous name for page titles and structured data, e.g. "Yarım Ekmek Kokoreç". */
  fullName: string;
  category: CategorySlug;
  categoryName: string;
  price: number;
  priceFormatted: string;
  description: string;
  image: string;
  isFavorite: boolean;
}

export interface BranchData {
  id: BranchId;
  name: string;
  shortName: string;
  subtitle: string;
  address: string;
  phone: string;
  phoneHref: string;
  email: string;
  heroImage: string;
  mapUrl: string;
  badge: string;
  categories: MenuCategory[];
  items: MenuItem[];
}

export interface MenuDataset {
  branches: Record<BranchId, BranchData>;
}
