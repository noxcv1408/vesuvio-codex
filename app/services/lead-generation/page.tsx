import type { Metadata } from "next";
import { PageHero, SectionCtaRow, ServicePageBody } from "@/components/sections";
import { makeMetadata } from "@/lib/seo";
import { serviceSchema } from "@/lib/schema";
import { JsonLd } from "@/components/json-ld";

const title = "Lead Generation";
const description = "Sistemi di acquisizione clienti multicanale progettati per far crescere la pipeline.";

export const metadata: Metadata = makeMetadata({
  title,
  description,
  path: "/services/lead-generation",
});

export default function LeadGenerationPage() {
  return (
    <>
      <JsonLd data={serviceSchema(title, description, "/services/lead-generation")} />
      <PageHero
        title="Lead Generation"
        description="Funnel strategici che uniscono posizionamento, landing page ed esecuzione canali per domanda qualificata."
      />
      <ServicePageBody
        outcomes={[
          "Maggiore volume di lead pronti per il sales",
          "Riduzione degli sprechi di acquisizione sui canali",
          "Metriche campagne e funnel trasparenti",
        ]}
        deliverables={[
          "Strategia di acquisizione e posizionamento offerta",
          "Setup landing page e conversion path",
          "Lancio canali e dashboard di reporting",
          "Sprint ciclici di ottimizzazione",
        ]}
      />
      <section className="mx-auto max-w-6xl px-4 pb-20 md:px-6">
        <SectionCtaRow />
      </section>
    </>
  );
}
