import type { Metadata } from "next";

export const siteName = "Matecam";

/**
 * Set NEXT_PUBLIC_SITE_URL (e.g. https://matecam.com) in production so link
 * previews use absolute URLs. Vercel's production domain is used as a fallback.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

/** Link-preview image: a screenshot of the page itself, at /public/og/<name>.jpg */
export function pageMetadata({
  title,
  description,
  path,
  og,
}: {
  title?: string;
  description: string;
  path: string;
  og: string;
}): Metadata {
  const image = {
    url: `/og/${og}.jpg`,
    width: 1200,
    height: 630,
    alt: `${title ?? siteName} page preview`,
  };
  const fullTitle = title ? `${title} | ${siteName}` : siteName;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName,
      title: fullTitle,
      description,
      url: path,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image.url],
    },
  };
}
