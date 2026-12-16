import type { BranchData, BranchId, MenuItem } from "@/types/menu";

export function branchPath(branch: BranchId): string {
  return `/menu/${branch}/`;
}

export function itemPath(branch: BranchId, slug: string): string {
  return `/menu/${branch}/${slug}/`;
}

export function branchTitle(branch: BranchData): string {
  return `${branch.shortName} Şubesi Menü ve Fiyatlar | Çınar Kokoreç`;
}

export function itemTitle(branch: BranchData, item: MenuItem): string {
  return `${item.fullName} Fiyatı ${item.priceFormatted} | Çınar Kokoreç ${branch.shortName}`;
}
