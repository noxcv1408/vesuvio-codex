import { Resend } from "resend";
import type { ContactInput } from "@/lib/validators";

function makeEmailBody(input: ContactInput) {
  return `
Nuovo lead dal sito Vesuvio Digital Studio

Nome: ${input.name}
Email: ${input.email}
Azienda: ${input.company || "N/D"}
Servizio di interesse: ${input.serviceInterest}
Budget: ${input.budget || "N/D"}

Messaggio:
${input.message}
`;
}

export async function sendLeadEmail(input: ContactInput) {
  const to = process.env.CONTACT_TO_EMAIL;
  if (!to) {
    console.warn("CONTACT_TO_EMAIL non impostata. Invio email saltato.");
    return { skipped: true as const };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("RESEND_API_KEY non impostata. Invio email saltato.");
    return { skipped: true as const };
  }

  const resend = new Resend(apiKey);
  await resend.emails.send({
    from: "Vesuvio Leads <onboarding@resend.dev>",
    to,
    subject: `Nuovo lead: ${input.name} (${input.serviceInterest})`,
    text: makeEmailBody(input),
  });

  return { skipped: false as const };
}
