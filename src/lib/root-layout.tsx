import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import type { Dictionary } from "@/content/types";
import { site } from "@/content/site";

// Toàn trang dùng một font không chân (theo brief): Be Vietnam Pro, thiết kế riêng cho
// tiếng Việt, dấu rõ, nét chắc chắn, dễ đọc trên điện thoại.
const font = Be_Vietnam_Pro({
  variable: "--font-be-vietnam",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});


export const viewport: Viewport = { themeColor: "#0d2463" };

export function buildMetadata(t: Dictionary): Metadata {
  return {
    metadataBase: new URL(site.url),
    title: t.meta.title,
    description: t.meta.description,
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      url: "/",
      siteName: "Tân Á",
      title: t.meta.title,
      description: t.meta.description,
      locale: "vi_VN",
      alternateLocale: ["en_US"],
      images: [{ url: "/img/office-hanoi.webp", width: 1000, height: 1000 }],
    },
    icons: {
      icon: [
        { url: "/Tan-A-favicon-full/favicon-32.png", sizes: "32x32", type: "image/png" },
        { url: "/Tan-A-favicon-full/favicon-192.png", sizes: "192x192", type: "image/png" },
      ],
      shortcut: "/Tan-A-favicon-full/favicon.ico",
      apple: "/Tan-A-favicon-full/favicon-180.png",
    },
  };
}

export function RootHtml({ lang, children }: { lang: string; children: React.ReactNode }) {
  return (
    <html lang={lang} className={`${font.variable} antialiased`}>
      <body className="min-h-full font-sans">
        {children}
        {/* Không có JS: hiện luôn các phần tử chờ hiệu ứng cuộn */}
        <noscript>
          <style>{".reveal{opacity:1!important;transform:none!important}"}</style>
        </noscript>
      </body>
    </html>
  );
}
