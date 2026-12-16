import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "İletişim",
  description: "Çınar Kokoreç Duaçınarı (Yıldırım) ve Özlüce (Nilüfer) şube adresleri, telefon numaraları, harita konumları ve çalışma bilgileri.",
  alternates: { canonical: "/iletisim" },
  openGraph: {
    title: "İletişim | Çınar Kokoreç",
    description: "Çınar Kokoreç Duaçınarı (Yıldırım) ve Özlüce (Nilüfer) şube adresleri, telefon numaraları, harita konumları ve çalışma bilgileri.",
    url: "/iletisim",
  },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
