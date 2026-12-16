import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { QrMenuExperience } from "@/components/QrMenuExperience";
import { branchPath, itemPath, itemTitle } from "@/lib/menu";
import {
  BRANCH_IDS,
  branchMenu,
  breadcrumbSchema,
  findItem,
  productSchema,
  restaurantSchema,
} from "@/lib/seo";
import type { BranchId } from "@/types/menu";

export const dynamicParams = false;

type Props = { params: Promise<{ sube: BranchId; urun: string }> };

export function generateStaticParams() {
  return BRANCH_IDS.flatMap((sube) =>
    branchMenu(sube).items.map((i) => ({ sube, urun: i.slug }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { sube, urun } = await params;
  const b = branchMenu(sube);
  const item = findItem(sube, urun);
  const title = itemTitle(sube, item);
  const description = `${item.fullName} ${item.priceFormatted}. ${item.description} Çınar Kokoreç ${b.shortName}, ${b.subtitle}.`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: itemPath(sube, urun) },
    openGraph: {
      title,
      description,
      url: itemPath(sube, urun),
      images: [{ url: item.image, alt: item.fullName }],
    },
    twitter: { card: "summary_large_image", title, description, images: [item.image] },
  };
}

export default async function ProductPage({ params }: Props) {
  const { sube, urun } = await params;
  const item = findItem(sube, urun);
  return (
    <>
      <JsonLd
        schema={[
          productSchema(sube, item),
          restaurantSchema(sube),
          breadcrumbSchema([
            { name: "Anasayfa", path: "/" },
            { name: "Menü", path: "/menu/" },
            { name: branchMenu(sube).shortName, path: branchPath(sube) },
            { name: item.fullName, path: itemPath(sube, urun) },
          ]),
        ]}
      />
      <QrMenuExperience initialBranch={sube} />
    </>
  );
}
