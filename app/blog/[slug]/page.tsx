import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBlogBySlug } from "@/content/blog";
import { makeMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections";
import { Card, CardContent } from "@/components/ui/card";

type BlogPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) {
    return makeMetadata({
      title: "Articolo non trovato",
      description: "Questo articolo non esiste.",
      path: `/blog/${slug}`,
    });
  }
  return makeMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
  });
}

export default async function BlogDetailPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  return (
    <>
      <PageHero title={post.title} description={post.excerpt} />
      <section className="mx-auto max-w-4xl space-y-4 px-4 pb-20 md:px-6">
        <p className="text-sm text-muted-foreground">
          Pubblicato il {post.publishedAt} - {post.readTime}
        </p>
        {post.content.map((paragraph) => (
          <Card key={paragraph}>
            <CardContent className="p-4 text-sm text-muted-foreground">{paragraph}</CardContent>
          </Card>
        ))}
      </section>
    </>
  );
}
