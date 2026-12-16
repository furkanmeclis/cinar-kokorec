import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { QrMenuExperience } from "@/components/QrMenuExperience";
import { branchPath, branchTitle } from "@/lib/menu";
import {
  BRANCH_IDS,
  OG_IMAGE_PATH,
  branchMenu,
  breadcrumbSchema,
  menuSchema,
  restaurantSchema,
} from "@/lib/seo";
import type { BranchId } from "@/types/menu";

export const dynamicParams = false;

type Props = { params: Promise<{ sube: BranchId }> };

export function generateStaticParams() {
  return BRANCH_IDS.map((sube) => ({ sube }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { sube } = await params;
  const b = branchMenu(sube);
  const title = branchTitle(sube);
  const description = `Çınar Kokoreç ${b.shortName} (${b.subtitle}) şubesinin fiyatlı menüsü: ${b.items.length} ürün. ${b.items
    .slice(0, 3)
    .map((i) => `${i.fullName} ${i.priceFormatted}`)
    .join(", ")}.`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: branchPath(sube) },
    openGraph: {
      title,
      description,
      url: branchPath(sube),
      images: [{ url: OG_IMAGE_PATH, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE_PATH] },
  };
}

export default async function BranchMenuPage({ params }: Props) {
  const { sube } = await params;
  return (
    <>
      <JsonLd
        schema={[
          restaurantSchema(sube),
          menuSchema(sube),
          breadcrumbSchema([
            { name: "Anasayfa", path: "/" },
            { name: "Menü", path: "/menu/" },
            { name: branchMenu(sube).shortName, path: branchPath(sube) },
          ]),
        ]}
      />
      <QrMenuExperience initialBranch={sube} />
    </>
  );
}
