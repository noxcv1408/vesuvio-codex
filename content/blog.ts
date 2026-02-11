export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  readTime: string;
  content: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "how-to-align-website-and-sales-team",
    title: "Come allineare il sito al team sales",
    excerpt:
      "Una guida pratica per trasformare il sito in un sistema pre-sales affidabile.",
    publishedAt: "2026-01-12",
    readTime: "6 min",
    content: [
      "Molti siti aziendali falliscono perche vengono trattati come progetti di branding e non come infrastruttura commerciale.",
      "Il risultato piu veloce arriva mappando ogni obiezione di vendita su una sezione o pagina dedicata.",
      "Traccia i segnali di intento con analytics a eventi per far prioritizzare i lead ad alto fit al team.",
    ],
  },
  {
    slug: "seo-roadmap-first-90-days",
    title: "Roadmap SEO: cosa succede nei primi 90 giorni",
    excerpt: "Cosa aspettarsi da fix tecnici, contenuti e primi segnali di performance.",
    publishedAt: "2025-11-22",
    readTime: "5 min",
    content: [
      "Le settimane 1-3 sono di solito diagnostiche e fondamentali.",
      "Le settimane 4-8 sono focalizzate su implementazione e fiducia di indicizzazione.",
      "Entro il giorno 90 dovresti vedere trend piu chiari e un piano successivo affidabile.",
    ],
  },
];

export function getBlogBySlug(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
