import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { restaurantSchema, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Özlüce Şubesi QR Menü",
  description: "Çınar Kokoreç Özlüce (Nilüfer/Bursa) şubesinin güncel fiyatlı QR menüsü: kuzu kokoreç, İzmir usulü, zırh kıyması kebap ve tatlılar.",
  alternates: { canonical: "/menu/ozluce" },
  openGraph: {
    title: "Özlüce Şubesi QR Menü | Çınar Kokoreç",
    description: "Çınar Kokoreç Özlüce (Nilüfer/Bursa) şubesinin güncel fiyatlı QR menüsü: kuzu kokoreç, İzmir usulü, zırh kıyması kebap ve tatlılar.",
    url: "/menu/ozluce",
  },
};

export default function BranchMenuLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        schema={[
          restaurantSchema("ozluce"),
          breadcrumbSchema([
            { name: "Anasayfa", path: "/" },
            { name: "QR Menü", path: "/menu" },
            { name: "Özlüce", path: "/menu/ozluce" },
          ]),
        ]}
      />
      {children}
    </>
  );
}
