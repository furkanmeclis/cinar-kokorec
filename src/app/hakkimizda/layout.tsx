import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description: "1991'den beri Bursa'da odun ateşi ustalığıyla kuzu kokoreç ve geleneksel lezzetler sunan Çınar Kokoreç'in hikâyesi, misyonu ve müşteri yorumları.",
  alternates: { canonical: "/hakkimizda" },
  openGraph: {
    title: "Hakkımızda | Çınar Kokoreç",
    description: "1991'den beri Bursa'da odun ateşi ustalığıyla kuzu kokoreç ve geleneksel lezzetler sunan Çınar Kokoreç'in hikâyesi, misyonu ve müşteri yorumları.",
    url: "/hakkimizda",
  },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
