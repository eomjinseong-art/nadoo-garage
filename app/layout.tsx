import type { Metadata } from "next";
import { Noto_Sans_KR, Noto_Serif_KR } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { isSiteOpen } from "@/lib/gate";
import { SITE_DESCRIPTION, SITE_NAME, SITE_NAME_EN, SITE_URL } from "@/lib/site";
import "./globals.css";
import { CoupangSticky } from "@/components/CoupangSticky";

export const revalidate = 60;

const sans = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-sans",
  display: "swap",
});

const serif = Noto_Serif_KR({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-noto-serif",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const base: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
      default: `${SITE_NAME} — 운영자와 함께했던 차량 및 바이크`,
      template: `%s · ${SITE_NAME}`,
    },
    description: SITE_DESCRIPTION,
    applicationName: SITE_NAME,
    alternates: { canonical: SITE_URL },
    openGraph: {
      type: "website",
      locale: "ko_KR",
      siteName: SITE_NAME,
      title: `${SITE_NAME} — 운영자와 함께했던 차량 및 바이크`,
      description: SITE_DESCRIPTION,
      url: SITE_URL,
    },
    twitter: {
      card: "summary_large_image",
      title: `${SITE_NAME} — 운영자와 함께했던 차량 및 바이크`,
      description: SITE_DESCRIPTION,
    },
  };

  if (!isSiteOpen()) {
    base.robots = {
      index: false,
      follow: false,
      nocache: true,
      noarchive: true,
      nosnippet: true,
      noimageindex: true,
    };
  }

  return base;
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={`${sans.variable} ${serif.variable}`}>
      <body className="min-h-dvh bg-paper font-sans text-ink antialiased">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: SITE_NAME,
            alternateName: SITE_NAME_EN,
            url: SITE_URL,
            inLanguage: "ko",
          }}
        />
        <Header />
        {children}
        <Footer />
        <CoupangSticky />
      </body>
    </html>
  );
}
