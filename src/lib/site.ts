/**
 * Set NEXT_PUBLIC_SITE_URL in the deployment environment. The fallback is only
 * there so local builds and previews resolve absolute URLs.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://mayank-portfolio.vercel.app";

export const siteName = "Mayank Swaroop Nandan";

export const siteTagline = "AI/ML Engineer";

/**
 * Social share image.
 *
 * Generated at build time by `src/app/opengraph-image.tsx`. Next.js attaches a
 * file-based image to the root segment only: any page that declares its own
 * `openGraph` block (every page using `pageMetadata` does) replaces it, so the
 * image is referenced here explicitly and `pageMetadata` adds it everywhere.
 * To use a static file instead, put a 1200x630 PNG in `public/og/` and point
 * `url` at it.
 */
export const ogImage: { url: string; width: number; height: number; alt: string } | null = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${siteName}, ${siteTagline}`,
};

export function absoluteUrl(path = "/") {
  return path.startsWith("http") ? path : `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * Canonical + Open Graph block for a page, so every route declares the same
 * shape without repeating it.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}) {
  const url = absoluteUrl(path);

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website" as const,
      url,
      siteName,
      title: `${title} — ${siteName}`,
      description,
      ...(ogImage ? { images: [ogImage] } : {}),
    },
    twitter: {
      card: "summary_large_image" as const,
      title: `${title} — ${siteName}`,
      description,
      ...(ogImage ? { images: [ogImage.url] } : {}),
    },
  };
}
