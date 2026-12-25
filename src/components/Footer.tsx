import Link from "next/link";
import { Instagram, Linkedin, Twitter, Youtube } from "lucide-react";
import { Art, ButtonLink, wrap } from "@/components/site/ui";
import { AUDIT_HREF, CONTACT_EMAIL, footerNav } from "@/lib/site";
import { cn } from "@/lib/utils";

const social = [
  { label: "Instagram", href: "https://www.instagram.com/skilltrai?igsh=MXZraWN2ZGF4NGFxaQ==", Icon: Instagram },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/skilltrai/", Icon: Linkedin },
  { label: "Twitter", href: "https://twitter.com/skilltrai", Icon: Twitter },
  { label: "YouTube", href: "https://m.youtube.com/@skilltrai", Icon: Youtube },
];

const linkClass = "inline-block py-1 transition-colors hover:text-volt focus-visible:outline-2 focus-visible:outline-volt";

/** The rounded strip at the top continues the page above it, so it takes that page's background. */
export default function Footer({ edgeClassName = "bg-background" }: { edgeClassName?: string }) {
  return (
    <footer className="sk relative overflow-hidden bg-ink text-white">
      <Art name="foot" className="object-[70%_100%]" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/40 to-ink/70" aria-hidden="true" />
      <div className={cn("relative h-10 rounded-b-[24px] md:h-14 md:rounded-b-[40px]", edgeClassName)} />

      <div className={cn(wrap, "relative")}>
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 pt-14 md:grid-cols-4">
          <ul className="col-span-2 flex gap-2 md:col-span-1">
            {social.map(({ label, href, Icon }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={cn(linkClass, "-ml-2.5 p-2.5")}>
                  <Icon className="size-6" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          {footerNav.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="text-base font-normal tracking-normal text-white/70">{column.title}</h2>
              <ul className="mt-3 space-y-1">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className={linkClass}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="col-span-2 md:col-span-1">
            <h2 className="text-base font-normal tracking-normal text-white/70">Contact</h2>
            <ul className="mt-3 space-y-1">
              <li><a href="tel:+918129688355" className={linkClass}>+91 8129688355</a></li>
              <li><a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>{CONTACT_EMAIL}</a></li>
              <li className="py-1">India</li>
            </ul>
          </div>
        </div>

        <div className="mt-24 md:mt-44">
          <p className="max-w-2xl text-3xl leading-tight font-light tracking-tight md:text-4xl">
            Find out what to automate first, and what to leave alone.
          </p>
          <ButtonLink href={AUDIT_HREF} className="mt-7">Book a free AI audit</ButtonLink>
        </div>

        <p className="mt-20 border-t border-white/20 py-7">{new Date().getFullYear()} © Skilltrai</p>
      </div>
    </footer>
  );
}
