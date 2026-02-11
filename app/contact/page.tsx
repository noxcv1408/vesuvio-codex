import type { Metadata } from "next";
import Link from "next/link";
import { makeMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ContactForm } from "@/components/contact-form";
import { calendarUrl } from "@/lib/site";

type ContactPageProps = {
  searchParams: Promise<{ success?: string }>;
};

export const metadata: Metadata = makeMetadata({
  title: "Contatti",
  description: "Avvia il tuo progetto con un messaggio o prenota una call conoscitiva gratuita.",
  path: "/contact",
});

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const success = params.success === "1";

  return (
    <>
      <PageHero
        title="Parliamo dei tuoi obiettivi di crescita"
        description="Invia i dettagli del progetto e ti risponderemo rapidamente con il prossimo passo migliore."
      />
      <section className="mx-auto grid max-w-6xl gap-4 px-4 pb-20 md:grid-cols-3 md:px-6">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Modulo contatti</CardTitle>
          </CardHeader>
          <CardContent>
            {success ? (
              <div className="rounded-md border border-green-400/40 bg-green-950/20 p-4 text-sm text-green-100">
                Grazie, il tuo messaggio e stato inviato. Ti contatteremo presto.
              </div>
            ) : null}
            <ContactForm />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Call conoscitiva gratuita</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <p>Preferisci parlare prima? Prenota una call di 30 minuti.</p>
            <a href={calendarUrl} target="_blank" rel="noreferrer" className="text-primary underline">
              Apri calendario
            </a>
            <p>Email: hello@vesuviodigital.studio</p>
            <Link href="/privacy" className="underline">
              Leggi la privacy policy
            </Link>
          </CardContent>
        </Card>
      </section>
    </>
  );
}
