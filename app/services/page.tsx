import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/content/services";
import { PageHero, SectionCtaRow } from "@/components/sections";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { makeMetadata } from "@/lib/seo";

export const metadata: Metadata = makeMetadata({
  title: "Servizi",
  description: "Scopri i servizi di sviluppo web, SEO, automazione e lead generation.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Servizi che moltiplicano la crescita"
        description="Dal lancio alla scala, costruiamo infrastrutture che trasformano traffico e operations in acquisizione prevedibile."
      />
      <section className="mx-auto grid max-w-6xl gap-4 px-4 pb-16 md:grid-cols-2 md:px-6">
        {services.map((service) => (
          <Card key={service.slug}>
            <CardHeader>
              <CardTitle>{service.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">{service.summary}</p>
              <p className="text-sm">Tempistiche tipiche: {service.timeline}</p>
              <Link href={`/services/${service.slug}`} className="text-primary underline">
                Approfondisci
              </Link>
            </CardContent>
          </Card>
        ))}
      </section>
      <section className="mx-auto max-w-6xl px-4 pb-20 md:px-6">
        <SectionCtaRow />
      </section>
    </>
  );
}
