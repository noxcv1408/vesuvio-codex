export type ServiceItem = {
  slug: string;
  title: string;
  summary: string;
  outcomes: string[];
  timeline: string;
};

export const services: ServiceItem[] = [
  {
    slug: "web-development",
    title: "Sviluppo Siti Web",
    summary: "Siti ad alta conversione costruiti per velocita, chiarezza e crescita.",
    outcomes: [
      "Caricamento piu rapido e Core Web Vitals migliori",
      "UX e struttura copy orientate alla conversione",
      "Deploy stabile e setup analytics completo",
    ],
    timeline: "3-8 settimane",
  },
  {
    slug: "seo",
    title: "SEO",
    summary: "Sistemi SEO tecnici e contenutistici per aumentare la domanda organica qualificata.",
    outcomes: [
      "Migliore posizionamento su keyword commerciali",
      "Traffico organico piu qualificato",
      "Report mensili su visibilita e lead",
    ],
    timeline: "8-12 settimane per la prima trazione",
  },
  {
    slug: "automation",
    title: "Automazione",
    summary: "Workflow connessi che riducono lavoro manuale e tempi di risposta.",
    outcomes: [
      "Follow-up lead piu rapido",
      "Meno colli di bottiglia operativi",
      "CRM e flussi di comunicazione integrati",
    ],
    timeline: "2-6 settimane",
  },
  {
    slug: "lead-generation",
    title: "Lead Generation",
    summary: "Motori di acquisizione che trasformano attenzione in pipeline in modo costante.",
    outcomes: [
      "Piu opportunita inbound qualificate",
      "Riduzione progressiva del costo per lead",
      "Visibilita chiara sul ROI delle campagne",
    ],
    timeline: "2-4 settimane al lancio",
  },
];
