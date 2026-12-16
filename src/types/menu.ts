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
