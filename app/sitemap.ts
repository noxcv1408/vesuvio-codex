import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/utils";
import { caseStudies } from "@/content/case-studies";
import { blogPosts } from "@/content/blog";
import { services } from "@/content/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ["/", "/services", "/case-studies", "/about", "/contact", "/privacy", "/blog"];
  const servicePaths = services.map((service) => `/services/${service.slug}`);
  const caseStudyPaths = caseStudies.map((study) => `/case-studies/${study.slug}`);
  const blogPaths = blogPosts.map((post) => `/blog/${post.slug}`);

  return [...staticPaths, ...servicePaths, ...caseStudyPaths, ...blogPaths].map((path) => ({
    url: absoluteUrl(path),
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
