import { z } from "zod";

export const serviceInterests = [
  "web-development",
  "seo",
  "automation",
  "lead-generation",
  "other",
] as const;

export const budgetRanges = [
  "<5k",
  "5k-15k",
  "15k-30k",
  "30k+",
  "not-sure",
] as const;

export const contactSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.email(),
  company: z.string().max(120).optional().or(z.literal("")),
  message: z.string().min(20).max(1500),
  serviceInterest: z.enum(serviceInterests),
  budget: z.enum(budgetRanges).optional().or(z.literal("")),
  website: z.string().max(0).optional().or(z.literal("")), // honeypot
});

export const chatMessageSchema = z.object({
  sessionId: z.string().min(8).max(120),
  message: z.string().min(1).max(800),
  quickAction: z.string().max(50).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ChatMessageInput = z.infer<typeof chatMessageSchema>;
