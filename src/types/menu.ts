/** Shape of the menu API. Contract and rules: docs/menu-api.md */
export type BranchId = string;

export type CategorySlug = string;

export interface MenuCategory {
  slug: CategorySlug;
  name: string;
  tagline: string;
  image: string;
  count: number;
}

export interface MenuItem {
  id: string;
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
  postalAddress: {
    street: string;
    locality: string;
    region: string;
    postalCode: string;
  };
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
