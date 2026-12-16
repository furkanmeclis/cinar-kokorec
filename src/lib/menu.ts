import type { BranchId, MenuItem } from "@/types/menu";

const BRANCH_NAME: Record<BranchId, string> = {
  duacinari: "Duaçınarı",
  ozluce: "Özlüce",
};

export function branchPath(branch: BranchId): string {
  return `/menu/${branch}/`;
}

export function itemPath(branch: BranchId, slug: string): string {
  return `/menu/${branch}/${slug}/`;
}

export function branchTitle(branch: BranchId): string {
  return `${BRANCH_NAME[branch]} Şubesi Menü ve Fiyatlar | Çınar Kokoreç`;
}

export function itemTitle(branch: BranchId, item: MenuItem): string {
  return `${item.fullName} Fiyatı ${item.priceFormatted} | Çınar Kokoreç ${BRANCH_NAME[branch]}`;
}
