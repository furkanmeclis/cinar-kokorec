import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Galeri",
  description: "Çınar Kokoreç Duaçınarı ve Özlüce şubelerinden ocakbaşı, kuzu kokoreç, İzmir usulü porsiyon ve midye dolma fotoğrafları.",
  alternates: { canonical: "/galeri" },
  openGraph: {
    title: "Galeri | Çınar Kokoreç",
    description: "Çınar Kokoreç Duaçınarı ve Özlüce şubelerinden ocakbaşı, kuzu kokoreç, İzmir usulü porsiyon ve midye dolma fotoğrafları.",
    url: "/galeri",
  },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
