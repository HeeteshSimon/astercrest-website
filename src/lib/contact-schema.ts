import { z } from "zod";
import { serviceOptions } from "@/content/services";

export const budgetRanges = {
  USD: ["Under $5,000", "$5,000 – $15,000", "$15,000 – $50,000", "$50,000+", "Not sure yet"],
  INR: ["Under ₹4 lakh", "₹4 – 12 lakh", "₹12 – 40 lakh", "₹40 lakh+", "Not sure yet"],
} as const;

export type BudgetCurrency = keyof typeof budgetRanges;

export const budgetOptions = [
  ...budgetRanges.USD,
  ...budgetRanges.INR.filter((o) => o !== "Not sure yet"),
] as const;

/** Shared between the client form and the server route so rules never drift. */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .max(254, "Email address is too long.")
    .pipe(z.email("Please enter a valid business email address.")),
  company: z.string().trim().max(120, "Company must be 120 characters or fewer.").optional().or(z.literal("")),
  service: z.enum(serviceOptions, { error: "Please choose the service you are interested in." }),
  budget: z.enum(budgetOptions).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(20, "Please share a little more detail (at least 20 characters).")
    .max(5000, "Please keep your description under 5,000 characters."),
  // Spam protection: honeypot field (must stay empty) and form render time.
  website: z.string().max(0).optional().or(z.literal("")),
  startedAt: z.number().int().positive(),
});

export type ContactInput = z.infer<typeof contactSchema>;

/** Client-side rules: the timing field is attached at submit time. */
export const contactFormSchema = contactSchema.omit({ startedAt: true });
export type ContactFormValues = z.infer<typeof contactFormSchema>;
