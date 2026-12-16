import { menu } from "@/lib/content";

export const dynamic = "force-static";

/** Reference output of the menu API. Contract: docs/menu-api.md */
export function GET() {
  return Response.json(menu);
}
