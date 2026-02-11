import type { Metadata } from "next";
import { makeMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = makeMetadata({
  title: "Informativa Privacy",
  description: "Informativa privacy di base in ottica GDPR.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        title="Informativa Privacy"
        description="Trattiamo solo i dati necessari per fornire i servizi e rispondere alle richieste."
      />
      <section className="mx-auto max-w-4xl space-y-4 px-4 pb-20 md:px-6">
        {[
          "Raccogliamo i dati di contatto inseriti nei moduli (nome, email, azienda, messaggio).",
          "Usiamo i dati per rispondere alle richieste, valutare il progetto e fornire i servizi.",
          "Non vendiamo dati personali a terze parti.",
          "Possiamo usare strumenti analytics per analisi aggregate sull'uso del sito.",
          "Puoi richiedere accesso, rettifica o cancellazione dei dati scrivendo a hello@vesuviodigital.studio.",
          "Nelle chat non devono essere inseriti dati personali sensibili.",
        ].map((item) => (
          <Card key={item}>
            <CardContent className="p-4 text-sm text-muted-foreground">{item}</CardContent>
          </Card>
        ))}
      </section>
    </>
  );
}
