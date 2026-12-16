import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { OG_IMAGE_PATH, restaurantSchema, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Duaçınarı Şubesi QR Menü",
  description: "Çınar Kokoreç Duaçınarı (Yıldırım/Bursa) şubesinin güncel fiyatlı QR menüsü: kuzu kokoreç, İzmir usulü, zırh kıyması kebap ve midye dolma.",
  alternates: { canonical: "/menu/duacinari" },
  openGraph: {
    title: "Duaçınarı Şubesi QR Menü | Çınar Kokoreç",
    description: "Çınar Kokoreç Duaçınarı (Yıldırım/Bursa) şubesinin güncel fiyatlı QR menüsü: kuzu kokoreç, İzmir usulü, zırh kıyması kebap ve midye dolma.",
    url: "/menu/duacinari",
    images: [{ url: OG_IMAGE_PATH, width: 1200, height: 630 }],
  },
};

export default function BranchMenuLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        schema={[
          restaurantSchema("duacinari"),
          breadcrumbSchema([
            { name: "Anasayfa", path: "/" },
            { name: "QR Menü", path: "/menu" },
            { name: "Duaçınarı", path: "/menu/duacinari" },
          ]),
        ]}
      />
      {children}
    </>
  );
}
