import { itemPath } from "@/lib/menu";
import { BRANCH_IDS, SITE_DESCRIPTION, SITE_NAME, abs, branchMenu } from "@/lib/seo";

export const dynamic = "force-static";

/** Plain-text menu with prices for AI assistants. */
export function GET() {
  const lines = [`# ${SITE_NAME}`, "", `> ${SITE_DESCRIPTION}`];
  for (const id of BRANCH_IDS) {
    const b = branchMenu(id);
    lines.push("", `## ${b.name}`, "", `- Adres: ${b.address}`, `- Telefon: ${b.phone}`);
    for (const c of b.categories) {
      lines.push("", `### ${b.shortName}: ${c.name}`, "");
      for (const i of b.items.filter((x) => x.category === c.slug)) {
        lines.push(`- [${i.fullName}](${abs(itemPath(id, i.slug))}): ${i.priceFormatted}`);
      }
    }
  }
  return new Response(lines.join("\n") + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
