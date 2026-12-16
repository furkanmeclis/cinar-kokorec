import menuRaw from "@/data/menu.json";
import siteRaw from "@/data/site.json";
import type { MenuDataset } from "@/types/menu";

/**
 * The only place that knows where content comes from. The shape of `menu` is
 * the API contract in docs/menu-api.md. In the Laravel app useMenu() becomes
 * `usePage().props.menu`; nothing else has to change.
 */
export const menu: MenuDataset = menuRaw;
export const site = siteRaw;

export function useMenu(): MenuDataset {
  return menu;
}
