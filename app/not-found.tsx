import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-24 text-center md:px-6">
      <h1 className="text-4xl font-semibold">Pagina non trovata</h1>
      <p className="mt-4 text-muted-foreground">La pagina richiesta non esiste.</p>
      <Link href="/" className="mt-6 inline-block text-primary underline">
        Torna alla home
      </Link>
    </section>
  );
}
