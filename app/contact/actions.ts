"use server";

import { redirect } from "next/navigation";
import { contactSchema } from "@/lib/validators";
import { sendLeadEmail } from "@/lib/email";

export type ContactActionState = {
  success: boolean;
  error?: string;
};

export async function submitContactForm(
  _prevState: ContactActionState,
  formData: FormData,
): Promise<ContactActionState> {
  const payload = {
    name: formData.get("name"),
    email: formData.get("email"),
    company: formData.get("company"),
    message: formData.get("message"),
    serviceInterest: formData.get("serviceInterest"),
    budget: formData.get("budget"),
    website: formData.get("website"),
  };

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    return { success: false, error: "Controlla i campi e riprova." };
  }

  if (parsed.data.website) {
    return { success: false, error: "Protezione anti-spam attivata." };
  }

  await sendLeadEmail(parsed.data);
  redirect("/contact?success=1");
}
