import type { Metadata } from "next";
import { Check } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Art, wrap } from "@/components/site/ui";
import { cn } from "@/lib/utils";
import AuditForm from "./AuditForm";

const title = "Free 45-Minute AI Audit";
const description =
  "Tell us your biggest manual bottleneck and book a free 45-minute AI and automation audit for your business.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/free-audit" },
  openGraph: { title, description, url: "/free-audit" },
};

const outcomes = [
  "A review of how your team works today",
  "The manual tasks that are costing you the most time",
  "What to automate first, and what to leave alone",
];

export default function FreeAuditPage() {
  return (
    <div className="min-h-dvh bg-ink">
      <Navigation />
      <main className="sk relative overflow-hidden bg-ink text-white">
        <Art name="hero" priority className="object-[80%_50%]" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/65 to-ink" aria-hidden="true" />
        <div className={cn(wrap, "relative grid gap-12 pt-14 pb-28 md:pt-24 md:pb-40 lg:grid-cols-2 lg:gap-16")}>
          <div>
            <h1 className="text-[clamp(2.6rem,5.2vw,4.8rem)] leading-none">
              Book your <span className="sk-accent-light">free</span>{" "}
              <span className="sk-accent-light whitespace-nowrap">45-minute</span> AI audit
            </h1>
            <p className="mt-7 max-w-lg text-xl leading-snug">
              Tell us about your business and the work that slows you down. We’ll use the call to find the fixes worth
              making.
            </p>
            <ul className="mt-10 max-w-lg divide-y divide-white/20 border-y border-white/20 text-lg">
              {outcomes.map((item) => (
                <li key={item} className="flex gap-3 py-4">
                  <Check className="mt-1 size-5 shrink-0 text-volt" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <AuditForm />
        </div>
      </main>
      <Footer edgeClassName="hidden" />
    </div>
  );
}
