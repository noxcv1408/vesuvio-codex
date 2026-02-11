import Link from "next/link";
import { ArrowRight, Gauge, Rocket, Sparkles, Target } from "lucide-react";
import { services } from "@/content/services";
import { caseStudies } from "@/content/case-studies";
import { faqItems } from "@/content/faq";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { calendarUrl } from "@/lib/site";

export function HeroSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-20 pt-20 md:px-6 md:pt-28">
      <Badge className="mb-5 border-[#d4522f]/60 bg-[#2e1a18] text-[#ffc9b7]">Agenzia digitale con base a Napoli</Badge>
      <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-balance md:text-6xl">
        Web, SEO e Automazione che acquisiscono clienti <span className="text-primary">da Napoli al mondo.</span>
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-[#f7f7f4] md:text-xl">
        Vesuvio Digital Studio crea siti orientati alla conversione, sistemi SEO e automazioni che trasformano
        il traffico in opportunita commerciali.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/contact" className={buttonVariants({ size: "lg" })}>
          Richiedi preventivo
        </Link>
        <a href={calendarUrl} className={buttonVariants({ variant: "outline", size: "lg" })} target="_blank" rel="noreferrer">
          Prenota una call conoscitiva
        </a>
      </div>
      <div className="mt-10 grid max-w-3xl gap-3 sm:grid-cols-3">
        {[
          { label: "Tempo medio di lancio", value: "3-8 settimane" },
          { label: "Programmi SEO", value: "8-12 settimane per trazione" },
          { label: "Workflow di automazione", value: "2-6 settimane" },
        ].map((item) => (
          <div key={item.label} className="rounded-lg border border-border/80 bg-[#0f141f]/80 p-4">
            <p className="text-xl font-semibold">{item.value}</p>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function LogoStripSection() {
  const logos = ["Studio North", "Mercato Labs", "Bluestone", "Nexa Health", "Futura AI"];
  return (
    <section className="mx-auto max-w-6xl px-4 pb-20 md:px-6">
      <p className="mb-4 text-xs uppercase tracking-[0.2em] text-muted-foreground">Team con cui abbiamo collaborato</p>
      <div className="grid gap-3 sm:grid-cols-3 md:grid-cols-5">
        {logos.map((logo) => (
          <div key={logo} className="rounded-md border border-border/60 bg-[#111826]/70 px-4 py-3 text-center text-sm">
            {logo}
          </div>
        ))}
      </div>
    </section>
  );
}

export function ServicesSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Servizi</p>
          <h2 className="mt-2 text-3xl font-semibold">Sistemi progettati per risultati concreti</h2>
        </div>
        <Link href="/services" className="text-sm text-primary">
          Vedi tutti i servizi
        </Link>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {services.map((service) => (
          <Card key={service.slug}>
            <CardHeader>
              <CardTitle>{service.title}</CardTitle>
              <CardDescription>{service.summary}</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {service.outcomes.map((item) => (
                  <li key={item} className="flex gap-2">
                    <ArrowRight className="mt-0.5 h-4 w-4 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link href={`/services/${service.slug}`} className={buttonVariants({ variant: "outline", size: "sm" }) + " mt-5"}>
                Scopri di piu
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

export function ProcessSection() {
  const steps = [
    { icon: Target, title: "Diagnosi", copy: "Analizziamo funnel, performance operative e colli di bottiglia." },
    { icon: Sparkles, title: "Strategia", copy: "Definiamo una strategia focalizzata con KPI misurabili." },
    { icon: Rocket, title: "Consegna", copy: "Rilasciamo siti, campagne e automazioni in tempi rapidi." },
    { icon: Gauge, title: "Ottimizzazione", copy: "Iteriamo ogni mese su conversioni e impatto sul fatturato." },
  ];

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
      <h2 className="mb-8 text-3xl font-semibold">Come lavoriamo</h2>
      <div className="grid gap-4 md:grid-cols-4">
        {steps.map((step) => (
          <Card key={step.title}>
            <CardHeader>
              <step.icon className="h-6 w-6 text-primary" />
              <CardTitle className="mt-3">{step.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">{step.copy}</CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  const testimonials = [
    {
      quote: "Vesuvio ci ha dato un sito che finalmente riflette il nostro posizionamento e converte.",
      author: "Head of Marketing, gruppo healthcare",
    },
    {
      quote: "Con le loro automazioni abbiamo eliminato settimane di lavoro manuale dal nostro reparto revenue ops.",
      author: "COO, azienda B2B SaaS",
    },
  ];
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
      <h2 className="mb-8 text-3xl font-semibold">Feedback clienti</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {testimonials.map((item) => (
          <Card key={item.author}>
            <CardContent className="space-y-4 p-6">
              <p className="text-lg">&ldquo;{item.quote}&rdquo;</p>
              <p className="text-sm text-muted-foreground">{item.author}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

export function FeaturedCaseStudies() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
      <div className="mb-8 flex items-end justify-between gap-4">
        <h2 className="text-3xl font-semibold">Case study</h2>
        <Link href="/case-studies" className="text-sm text-primary">
          Vedi tutti
        </Link>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {caseStudies.slice(0, 3).map((study) => (
          <Card key={study.slug}>
            <CardHeader>
              <CardTitle className="text-xl">{study.title}</CardTitle>
              <CardDescription>{study.summary}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="mb-3 text-xs uppercase tracking-wide text-muted-foreground">{study.industry}</p>
              <ul className="space-y-1 text-sm text-muted-foreground">
                {study.results.slice(0, 2).map((result) => (
                  <li key={result}>• {result}</li>
                ))}
              </ul>
              <Link href={`/case-studies/${study.slug}`} className={buttonVariants({ variant: "outline", size: "sm" }) + " mt-5"}>
                Leggi il caso
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

export function FaqSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
      <h2 className="mb-8 text-3xl font-semibold">Domande frequenti</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {faqItems.map((item) => (
          <Card key={item.q}>
            <CardHeader>
              <CardTitle className="text-lg">{item.q}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">{item.a}</CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

export function FinalCtaSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-24 pt-16 md:px-6">
      <Card className="bg-gradient-to-r from-[#1c0d0b] via-[#211826] to-[#1a2330]">
        <CardContent className="flex flex-col gap-4 p-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-semibold md:text-3xl">Pronto a costruire il tuo prossimo motore di crescita?</h2>
            <p className="mt-2 text-muted-foreground">
              Parti da una call conoscitiva. Definiremo il percorso piu rapido verso il risultato.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className={buttonVariants({ size: "lg" })}>
              Invia un messaggio
            </Link>
            <a href={calendarUrl} className={buttonVariants({ variant: "outline", size: "lg" })} target="_blank" rel="noreferrer">
              Prenota una call
            </a>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}

export function PageHero({ title, description }: { title: string; description: string }) {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-8 pt-16 md:px-6 md:pt-20">
      <h1 className="max-w-3xl text-4xl font-semibold text-balance md:text-5xl">{title}</h1>
      <p className="mt-4 max-w-2xl text-lg text-[#f3f4f7]">{description}</p>
    </section>
  );
}

export function SectionCtaRow() {
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      <Link href="/contact" className={buttonVariants()}>
        Avvia il progetto
      </Link>
      <a href={calendarUrl} className={buttonVariants({ variant: "outline" })} target="_blank" rel="noreferrer">
        Prenota una call conoscitiva
      </a>
    </div>
  );
}

export function ServicePageBody({ outcomes, deliverables }: { outcomes: string[]; deliverables: string[] }) {
  return (
    <section className="mx-auto grid max-w-6xl gap-6 px-4 pb-20 md:grid-cols-2 md:px-6">
      <Card>
        <CardHeader>
          <CardTitle>Risultati attesi</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          {outcomes.map((outcome) => (
            <p key={outcome}>• {outcome}</p>
          ))}
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Deliverable tipici</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          {deliverables.map((deliverable) => (
            <p key={deliverable}>• {deliverable}</p>
          ))}
          <Button className="mt-4">Richiedi una proposta personalizzata</Button>
        </CardContent>
      </Card>
    </section>
  );
}
