import { z } from "zod";

export const INDUSTRIES = [
  "Manufacturing",
  "Retail & Distribution",
  "Healthcare",
  "Education",
  "Hospitality & Food",
  "Logistics & Transport",
  "Construction & Real Estate",
  "Professional Services",
  "Other",
] as const;

export const TEAM_SIZES = ["1–10", "11–50", "51–200", "200+"] as const;

export const auditSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(100),
  email: z.string().trim().max(200).pipe(z.email("Enter a valid email address")),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s()-]{8,20}$/, "Enter a valid phone number"),
  business: z.string().trim().min(2, "Enter your business name").max(150),
  industry: z.enum(INDUSTRIES, "Choose your industry"),
  teamSize: z.enum(TEAM_SIZES, "Choose your team size"),
  bottleneck: z.string().trim().min(10, "Tell us a little more (at least 10 characters)").max(2000),
});

export type AuditRequest = z.infer<typeof auditSchema>;
