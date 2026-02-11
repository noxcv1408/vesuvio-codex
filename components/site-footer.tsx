import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/70 bg-[#0a0d16]">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3 md:px-6">
        <div className="space-y-2">
          <h2 className="font-semibold">{siteConfig.name}</h2>
          <p className="text-sm text-muted-foreground">
            Web, SEO, automazione e sistemi di acquisizione per una crescita misurabile.
          </p>
        </div>
        <div className="space-y-2 text-sm">
          <p className="font-medium">Navigazione</p>
          <div className="grid gap-1 text-muted-foreground">
            <Link href="/services">Servizi</Link>
            <Link href="/case-studies">Case Study</Link>
            <Link href="/about">Chi siamo</Link>
            <Link href="/contact">Contatti</Link>
            <Link href="/privacy">Privacy</Link>
          </div>
        </div>
        <div className="space-y-2 text-sm">
          <p className="font-medium">Contatti</p>
          <p className="text-muted-foreground">{siteConfig.city}, Italy</p>
          <p className="text-muted-foreground">{siteConfig.email}</p>
        </div>
      </div>
    </footer>
  );
}
