import type { Metadata, Viewport } from "next";
import { Unbounded, Inter, JetBrains_Mono } from "next/font/google";
import { SiteBackground } from "@/components/background/site-background";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { SkipLink } from "@/components/layout/skip-link";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { CustomCursor } from "@/components/motion/custom-cursor";
import { StructuredData } from "@/components/seo/structured-data";
import { profile } from "@/data/profile";
import { ogImage, siteUrl, siteName } from "@/lib/site";
import "./globals.css";

// All three are variable fonts: one file each covers every weight in use.
const display = Unbounded({
  subsets: ["latin"],
  variable: "--font-unbounded",
  display: "swap",
});
const sans = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
// Tiny metadata only, never above-the-fold content: not worth a preload
// competing with the display face on a slow connection.
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-code",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} — ${profile.role}`,
    template: `%s — ${siteName}`,
  },
  description: profile.positioning,
  applicationName: siteName,
  keywords: [
    "AI Engineer",
    "Machine Learning Engineer",
    "Data Analytics",
    "Python",
    "TensorFlow",
    "Next.js",
    siteName,
  ],
  authors: [{ name: siteName, url: siteUrl }],
  creator: siteName,
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName,
    locale: "en_US",
    title: `${siteName} — ${profile.role}`,
    description: profile.positioning,
    ...(ogImage ? { images: [ogImage] } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteName} — ${profile.role}`,
    description: profile.positioning,
    ...(ogImage ? { images: [ogImage.url] } : {}),
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#07070b",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`dark ${display.variable} ${sans.variable} ${mono.variable}`}
      style={{ backgroundColor: "#07070b" }}
      suppressHydrationWarning
    >
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('motion-ready')}}catch(e){}",
          }}
        />
        <StructuredData />
        <SkipLink />
        <SiteBackground />
        <SmoothScroll />
        <CustomCursor />
        <ScrollProgress />
        <SiteHeader />
        <main id="main" className="relative">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
