import type { Metadata } from "next";
import { PageHero, SectionCtaRow, ServicePageBody } from "@/components/sections";
import { makeMetadata } from "@/lib/seo";
import { serviceSchema } from "@/lib/schema";
import { JsonLd } from "@/components/json-ld";

const title = "Automazione";
const description = "Automazione dei workflow per gestione lead, operations e customer lifecycle.";

export const metadata: Metadata = makeMetadata({
  title,
  description,
  path: "/services/automation",
});

export default function AutomationPage() {
  return (
    <>
      <JsonLd data={serviceSchema(title, description, "/services/automation")} />
      <PageHero
        title="Automazione"
        description="Automatizza processi ripetitivi e riduci i ritardi dalla lead capture alla delivery interna."
      />
      <ServicePageBody
        outcomes={[
          "Risposta e routing lead piu rapidi",
          "Riduzione errori manuali e overhead operativo",
          "Flussi di comunicazione cliente piu coerenti",
        ]}
        deliverables={[
          "Mappatura workflow e analisi opportunita",
          "Architettura integrazione CRM, form ed email",
          "Sviluppo automazioni e QA",
          "Documentazione e handover",
        ]}
      />
      <section className="mx-auto max-w-6xl px-4 pb-20 md:px-6">
        <SectionCtaRow />
      </section>
    </>
  );
}
