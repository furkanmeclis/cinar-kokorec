import type { Metadata } from "next";
import { SITE_DESCRIPTION } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Anasayfa",
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/anasayfa" },
  openGraph: {
    title: "Anasayfa | Çınar Kokoreç",
    description: SITE_DESCRIPTION,
    url: "/anasayfa",
  },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
