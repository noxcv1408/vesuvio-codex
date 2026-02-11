import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCaseStudyBySlug } from "@/content/case-studies";
import { makeMetadata } from "@/lib/seo";
import { PageHero, SectionCtaRow } from "@/components/sections";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type CaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) {
    return makeMetadata({
      title: "Case study non trovato",
      description: "Questo case study non esiste.",
      path: `/case-studies/${slug}`,
    });
  }
  return makeMetadata({
    title: study.title,
    description: study.summary,
    path: `/case-studies/${study.slug}`,
  });
}

export default async function CaseStudyDetailPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) notFound();

  return (
    <>
      <PageHero title={study.title} description={study.summary} />
      <section className="mx-auto grid max-w-6xl gap-4 px-4 pb-8 md:grid-cols-3 md:px-6">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Sfida</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">{study.challenge}</CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Settore</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">{study.industry}</CardContent>
        </Card>
      </section>
      <section className="mx-auto max-w-6xl px-4 pb-8 md:px-6">
        <Card>
          <CardHeader>
            <CardTitle>Soluzione</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">{study.solution}</CardContent>
        </Card>
      </section>
      <section className="mx-auto max-w-6xl px-4 pb-8 md:px-6">
        <Card>
          <CardHeader>
            <CardTitle>Risultati</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            {study.results.map((result) => (
              <p key={result}>• {result}</p>
            ))}
          </CardContent>
        </Card>
      </section>
      <section className="mx-auto max-w-6xl px-4 pb-20 text-xs text-muted-foreground md:px-6">
        <p>{study.note}</p>
        <SectionCtaRow />
      </section>
    </>
  );
}
