export type CaseStudy = {
  slug: string;
  title: string;
  industry: string;
  summary: string;
  challenge: string;
  solution: string;
  results: string[];
  note: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "naples-dental-group-growth-site",
    title: "Naples Dental Group: rifacimento sito + SEO",
    industry: "Servizi healthcare",
    summary:
      "Il rilancio completo del sito e della SEO locale ha migliorato visibilita e richieste appuntamento.",
    challenge:
      "Il sito precedente era lento, poco usabile da mobile e non si posizionava su keyword locali.",
    solution:
      "Vesuvio ha ridisegnato l'architettura informativa, rilasciato un sito Next.js ad alte prestazioni, implementato schema locale e landing orientate alla conversione.",
    results: [
      "Lead organici +68% in 4 mesi",
      "Tempo medio di caricamento da 3.8s a 1.4s",
      "Conversione form appuntamenti da 1.9% a 4.7%",
    ],
    note: "Case study di esempio a scopo dimostrativo.",
  },
  {
    slug: "saas-automation-revenue-ops",
    title: "B2B SaaS: automazione per Revenue Ops",
    industry: "Software",
    summary:
      "Routing lead e follow-up automatico hanno eliminato colli di bottiglia e aumentato la velocita SQL.",
    challenge:
      "I lead da canali diversi venivano gestiti manualmente, con ritardi e qualificazione incoerente.",
    solution:
      "Abbiamo integrato form, CRM, enrichment e trigger email con logiche di scoring e routing per team.",
    results: [
      "Tempo di risposta lead da 14 ore a 25 minuti",
      "Opportunita sales-qualified +31% in 8 settimane",
      "Riduzione lavoro operativo manuale di circa 11 ore/settimana",
    ],
    note: "Case study di esempio a scopo dimostrativo.",
  },
  {
    slug: "ecommerce-lead-acquisition-playbook",
    title: "Brand ecommerce regionale: motore di acquisizione",
    industry: "Ecommerce",
    summary:
      "Landing dedicate e strategia paid+SEO hanno creato una pipeline di acquisizione piu sana.",
    challenge:
      "Le campagne portavano traffico, ma con intento debole e conversione bassa dai canali paid.",
    solution:
      "Vesuvio ha ricostruito la struttura funnel, migliorato il posizionamento dell'offerta e implementato reporting per eventi.",
    results: [
      "Costo per lead -29% in 10 settimane",
      "Conversione landing da 2.6% a 6.1%",
      "Fatturato clienti di ritorno +18% trimestre su trimestre",
    ],
    note: "Case study di esempio a scopo dimostrativo.",
  },
];

export function getCaseStudyBySlug(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}
