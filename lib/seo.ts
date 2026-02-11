import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/utils";
import { siteConfig } from "@/lib/site";

type MetadataInput = {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
};

export function makeMetadata(input: MetadataInput): Metadata {
  const title = `${input.title} | ${siteConfig.name}`;
  const url = absoluteUrl(input.path);

  return {
    metadataBase: new URL(siteConfig.url),
    title,
    description: input.description,
    keywords: input.keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      title,
      description: input.description,
      siteName: siteConfig.name,
      url,
      images: [{ url: absoluteUrl("/opengraph-image"), width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: input.description,
      images: [absoluteUrl("/opengraph-image")],
    },
  };
}
