import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/content/blog";
import { makeMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = makeMetadata({
  title: "Blog",
  description: "Approfondimenti su siti web, SEO, automazione e acquisizione clienti.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <PageHero
        title="Blog"
        description="Guide pratiche per team marketing, growth e digital execution."
      />
      <section className="mx-auto grid max-w-6xl gap-4 px-4 pb-20 md:grid-cols-2 md:px-6">
        {blogPosts.map((post) => (
          <Card key={post.slug}>
            <CardHeader>
              <CardTitle>{post.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <p>{post.excerpt}</p>
              <p>
                {post.publishedAt} • {post.readTime}
              </p>
              <Link href={`/blog/${post.slug}`} className="text-primary underline">
                Leggi articolo
              </Link>
            </CardContent>
          </Card>
        ))}
      </section>
    </>
  );
}
