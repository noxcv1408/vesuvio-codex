import type { Metadata } from "next";
import { PageHero, SectionCtaRow, ServicePageBody } from "@/components/sections";
import { makeMetadata } from "@/lib/seo";
import { serviceSchema } from "@/lib/schema";
import { JsonLd } from "@/components/json-ld";

const title = "Sviluppo Web";
const description = "Siti ad alte prestazioni progettati per convertire e scalare.";

export const metadata: Metadata = makeMetadata({
  title,
  description,
  path: "/services/web-development",
});

export default function WebDevelopmentPage() {
  return (
    <>
      <JsonLd data={serviceSchema(title, description, "/services/web-development")} />
      <PageHero
        title="Sviluppo Siti Web"
        description="Esperienze digitali orientate alla conversione, con caricamento rapido, architettura pulita e basi scalabili."
      />
      <ServicePageBody
        outcomes={[
          "Pagine piu veloci e Core Web Vitals migliori",
          "Tasso di conversione maggiore con UX chiara",
          "Credibilita piu forte con design premium",
        ]}
        deliverables={[
          "Workshop di discovery e messaggistica",
          "Sistema UX/UI e architettura pagine",
          "Implementazione Next.js e setup SEO tecnico",
          "Eventi analytics e tracciamento conversioni",
        ]}
      />
      <section className="mx-auto max-w-6xl px-4 pb-20 md:px-6">
        <SectionCtaRow />
      </section>
    </>
  );
}
