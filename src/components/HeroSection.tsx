import { Art, ButtonLink, wrap } from "@/components/site/ui";
import { AUDIT_HREF } from "@/lib/site";
import { cn } from "@/lib/utils";

const stats = [
  { value: "1,000+", label: "People trained" },
  { value: "100+", label: "Active trainers" },
  { value: "20+", label: "Industry mentors" },
];

export default function HeroSection() {
  return (
    <section aria-labelledby="hero-heading" className="relative bg-ink text-white">
      <Art name="hero" priority className="object-[72%_50%]" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/10" aria-hidden="true" />

      <div className={cn(wrap, "relative flex min-h-[calc(100svh-80px)] flex-col justify-end pt-48 pb-12 md:pb-16")}>
        <div className="grid items-end gap-8 lg:grid-cols-[1.9fr_1fr] lg:gap-12">
          <h1 id="hero-heading" className="sk-rise text-[clamp(2.6rem,6vw,5.6rem)] leading-none">
            Scale your business with AI <span className="sk-accent-light">your team uses</span>
          </h1>
          <div className="sk-rise [animation-delay:120ms]">
            <p className="max-w-md text-lg leading-snug">
              We build practical AI and IoT automation, then coach your existing staff personally until it’s part of
              their day.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href={AUDIT_HREF}>Book a free AI audit</ButtonLink>
              <ButtonLink href="/#solutions" variant="dark">See solutions</ButtonLink>
            </div>
          </div>
        </div>
      </div>

      <div className={cn(wrap, "relative")}>
        <dl className="grid grid-cols-3 gap-4 border-t border-white/20 pt-8 pb-28 md:pb-44">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end gap-2">
              <dt className="font-label text-[11px] uppercase tracking-tight text-white/80 sm:text-sm">{s.label}</dt>
              <dd className="text-3xl font-light tracking-tight md:text-5xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
