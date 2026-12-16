import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "QR Menü · Şube Seçimi",
  description: "Çınar Kokoreç dijital QR menü. Güncel fiyatlar, saf İzmir usulü ve klasik Bursa usulü kokoreç, zırh kıyması kebap seçenekleri — Duaçınarı ve Özlüce şubeleri.",
  alternates: { canonical: "/menu" },
  openGraph: {
    title: "QR Menü · Şube Seçimi | Çınar Kokoreç",
    description: "Çınar Kokoreç dijital QR menü. Güncel fiyatlar, saf İzmir usulü ve klasik Bursa usulü kokoreç, zırh kıyması kebap seçenekleri — Duaçınarı ve Özlüce şubeleri.",
    url: "/menu",
  },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
