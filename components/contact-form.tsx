"use client";

import { useActionState } from "react";
import { submitContactForm, type ContactActionState } from "@/app/contact/actions";
import { budgetRanges, serviceInterests } from "@/lib/validators";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const initialState: ContactActionState = { success: false };
const serviceLabels: Record<(typeof serviceInterests)[number], string> = {
  "web-development": "Sviluppo web",
  seo: "SEO",
  automation: "Automazione",
  "lead-generation": "Lead generation",
  other: "Altro",
};

export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContactForm, initialState);

  return (
    <form action={formAction} className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="name" className="text-sm">
            Nome
          </label>
          <Input id="name" name="name" required />
        </div>
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm">
            Email
          </label>
          <Input id="email" name="email" type="email" required />
        </div>
      </div>
      <div className="space-y-2">
        <label htmlFor="company" className="text-sm">
          Azienda
        </label>
        <Input id="company" name="company" />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="serviceInterest" className="text-sm">
            Servizio di interesse
          </label>
          <Select id="serviceInterest" name="serviceInterest" required defaultValue="">
            <option value="" disabled>
              Seleziona un servizio
            </option>
            {serviceInterests.map((item) => (
              <option key={item} value={item}>
                {serviceLabels[item]}
              </option>
            ))}
          </Select>
        </div>
        <div className="space-y-2">
          <label htmlFor="budget" className="text-sm">
            Budget (opzionale)
          </label>
          <Select id="budget" name="budget" defaultValue="">
            <option value="">Seleziona budget</option>
            {budgetRanges.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </Select>
        </div>
      </div>
      <div className="space-y-2">
        <label htmlFor="message" className="text-sm">
          Messaggio
        </label>
        <Textarea id="message" name="message" required />
      </div>

      <div className="hidden">
        <label htmlFor="website">Sito web</label>
        <Input id="website" name="website" autoComplete="off" tabIndex={-1} />
      </div>

      {state.error ? <p className="text-sm text-red-300">{state.error}</p> : null}

      <Button disabled={pending} type="submit">{pending ? "Invio in corso..." : "Invia messaggio"}</Button>
    </form>
  );
}
