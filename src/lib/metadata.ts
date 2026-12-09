import type { Metadata } from "next"

const OG_IMAGE = { url: "/opengraph-image", width: 1200, height: 630 }

/** Per-page metadata. A page that sets openGraph replaces the root's, so the shared image is repeated here. */
export function pageMetadata(title: string, description: string, url: string): Metadata {
  const shareTitle = `${title} | Alex Mettenheimer`
  return {
    title,
    description,
    openGraph: {
      title: shareTitle,
      description,
      url,
      siteName: "Alex Mettenheimer",
      type: "website",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images: [OG_IMAGE.url],
    },
  }
}
