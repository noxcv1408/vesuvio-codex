export const siteConfig = {
  name: "Vesuvio Digital Studio",
  shortName: "Vesuvio",
  description:
    "Sviluppo siti web, SEO, automazione e acquisizione clienti orientati a risultati misurabili.",
  locale: "it_IT",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  email: "hello@vesuviodigital.studio",
  phone: "+39 081 000 0000",
  city: "Napoli",
  country: "Italia",
  social: {
    linkedin: "https://www.linkedin.com",
    instagram: "https://www.instagram.com",
  },
  nav: [
    { label: "Servizi", href: "/services" },
    { label: "Case Study", href: "/case-studies" },
    { label: "Chi siamo", href: "/about" },
    { label: "Contatti", href: "/contact" },
  ],
};

export const calendarUrl =
  process.env.NEXT_PUBLIC_CALENDAR_URL || "https://cal.com/vesuvio";
