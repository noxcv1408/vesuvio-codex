import type { Metadata } from "next";
import { PageHero, SectionCtaRow, ServicePageBody } from "@/components/sections";
import { makeMetadata } from "@/lib/seo";
import { serviceSchema } from "@/lib/schema";
import { JsonLd } from "@/components/json-ld";

const title = "SEO";
const description = "Programmi SEO tecnici e contenutistici focalizzati sulla crescita della domanda qualificata.";

export const metadata: Metadata = makeMetadata({
  title,
  description,
  path: "/services/seo",
});

export default function SeoPage() {
  return (
    <>
      <JsonLd data={serviceSchema(title, description, "/services/seo")} />
      <PageHero
        title="SEO"
        description="Un sistema SEO pratico che copre basi tecniche, contenuti ad alto intento e visibilita locale/internazionale."
      />
      <ServicePageBody
        outcomes={[
          "Crescita della visibilita su keyword ad alto intento",
          "Lead organici piu qualificati e costanti",
          "Performance SEO legata a metriche di business",
        ]}
        deliverables={[
          "Audit SEO tecnico e roadmap prioritaria",
          "Mappatura keyword e intento pagina",
          "Ottimizzazione on-page e strategia schema",
          "Reporting mensile e cicli di iterazione",
        ]}
      />
      <section className="mx-auto max-w-6xl px-4 pb-20 md:px-6">
        <SectionCtaRow />
      </section>
    </>
  );
}
