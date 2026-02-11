import type { Metadata } from "next";
import Link from "next/link";
import { caseStudies } from "@/content/case-studies";
import { makeMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = makeMetadata({
  title: "Case Study",
  description: "Risultati selezionati su progetti web, SEO, automazione e acquisizione lead.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        title="Case Study"
        description="Esempi di miglioramenti misurabili realizzati da Vesuvio Digital Studio. Indicati come esempi."
      />
      <section className="mx-auto grid max-w-6xl gap-4 px-4 pb-20 md:grid-cols-2 md:px-6">
        {caseStudies.map((study) => (
          <Card key={study.slug}>
            <CardHeader>
              <CardTitle>{study.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <p className="text-muted-foreground">{study.summary}</p>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">{study.industry}</p>
              <ul className="space-y-1 text-muted-foreground">
                {study.results.slice(0, 3).map((result) => (
                  <li key={result}>• {result}</li>
                ))}
              </ul>
              <Link href={`/case-studies/${study.slug}`} className="text-primary underline">
                Leggi i dettagli
              </Link>
            </CardContent>
          </Card>
        ))}
      </section>
    </>
  );
}
