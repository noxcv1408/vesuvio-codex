import type { Metadata } from "next";
import { PageHero, SectionCtaRow } from "@/components/sections";
import { makeMetadata } from "@/lib/seo";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = makeMetadata({
  title: "Chi siamo",
  description: "Missione, valori e processo di Vesuvio Digital Studio.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Chi siamo"
        description="Uniamo product thinking, qualita ingegneristica e strategia di crescita per creare sistemi di acquisizione duraturi."
      />
      <section className="mx-auto grid max-w-6xl gap-4 px-4 pb-8 md:grid-cols-3 md:px-6">
        <Card>
          <CardHeader>
            <CardTitle>Missione</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Aiutare team ambiziosi a rilasciare sistemi digitali che generano risultati misurabili.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Processo</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Diagnosi, strategia, delivery e ottimizzazione in loop rapidi con report trasparenti.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Valori</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Chiarezza, velocita, responsabilita e qualita esecutiva. Niente vanity metrics, solo risultati.
          </CardContent>
        </Card>
      </section>
      <section className="mx-auto max-w-6xl px-4 pb-20 md:px-6">
        <SectionCtaRow />
      </section>
    </>
  );
}
