import type { Metadata } from "next";

/**
 * The single preferred address for the site. thepetdr.ae (no www) redirects
 * here, so sitemap, robots, canonicals, og:url and schema must all use it.
 */
export const SITE_URL = "https://www.thepetdr.ae";

export const SITE_NAME = "The Pet Doctor";

/** Build an absolute URL on the preferred host from a path such as "/about". */
export function absoluteUrl(path: string = "/"): string {
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

/**
 * Default share image: a 1200x630 crop of the clinic's real reception photo,
 * served from app/opengraph-image.jpg. Pages that set their own openGraph
 * object must list it explicitly, because openGraph is replaced, not merged.
 */
export const DEFAULT_OG_IMAGE = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  alt: "Reception at The Pet Doctor Center, Al Zahia, Sharjah",
};

type PageSeo = {
  /** Full title tag text. Used as-is (not passed through the layout template). */
  title: string;
  description: string;
  /** Route path, e.g. "/about". Becomes the self-canonical and og:url. */
  path: string;
};

/**
 * Per-page metadata with a self-referencing canonical and matching og:url.
 * Uses DEFAULT_OG_IMAGE unless the route segment has its own
 * opengraph-image / twitter-image file, which takes priority.
 */
export function pageMetadata({ title, description, path }: PageSeo): Metadata {
  const url = absoluteUrl(path);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_AE",
      type: "website",
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [DEFAULT_OG_IMAGE.url],
    },
  };
}
