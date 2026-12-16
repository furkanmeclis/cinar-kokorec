import type { Metadata } from "next";
import "./fonts.css";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Çınar Kokoreç | 1991'den Beri Bursa & Dijital QR Menü",
  description:
    "1991'den beri Bursa'da odun ateşinde kuzu kokoreç, zırh kıyması kebap ve geleneksel lezzetler. Duaçınarı ve Özlüce şubeleri canlı QR menü.",
  icons: {
    icon: "/assets/promo/header/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      data-theme="dark"
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-theme-canvas text-theme-ink antialiased selection:bg-[#e85d04] selection:text-white">
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('cinar-theme');if(t==='light'||t==='dark'){document.documentElement.setAttribute('data-theme',t);}}catch(e){}})();`,
          }}
        />
        <ThemeProvider>
          <SiteHeader />
          <main className="min-h-screen">{children}</main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
