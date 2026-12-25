import Link from "next/link";
import { ArrowRight, Cpu, Search, UserRoundCheck, UsersRound } from "lucide-react";
import Coaching from "@/components/home/Coaching";
import { Art, ButtonLink, Label, buttonClass, wrap } from "@/components/site/ui";
import { AUDIT_HREF, CONTACT_EMAIL } from "@/lib/site";
import { cn } from "@/lib/utils";

const mailto = (subject: string) => `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;

const steps = [
  { Icon: Search, title: "Free AI consultation & workflow audit", text: "In 45 minutes we map where your team loses time and which fixes are worth doing first." },
  { Icon: Cpu, title: "Custom AI & IoT deployment", text: "We build the solution and connect it to the tools and machines you already have." },
  { Icon: UserRoundCheck, title: "1-on-1 resource person coaching", text: "Each key person is trained personally, using their real daily work." },
  { Icon: UsersRound, title: "Community support & project sandbox", text: "Your team gets a place to ask questions and safely try the next improvement." },
];

export function ProcessAndCoaching() {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <Art name="mark" />
      <div className="absolute inset-0 bg-ink/55" aria-hidden="true" />
      <div className="relative h-10 rounded-b-[24px] bg-white md:h-14 md:rounded-b-[40px]" />

      <div className={cn(wrap, "relative py-20 md:py-28")}>
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-10">
          <div>
            <Label>How it works</Label>
            <h2 className="mt-10 max-w-xl text-[clamp(2.4rem,4.2vw,3.7rem)] leading-[1.05]">
              From first call to <span className="sk-accent-light whitespace-nowrap">daily habit</span>
            </h2>
            <ButtonLink href={AUDIT_HREF} className="mt-8">Start with an audit</ButtonLink>
          </div>
          <ol className="space-y-12">
            {steps.map(({ Icon, title, text }) => (
              <li key={title} className="max-w-xl">
                <h3 className="flex items-start gap-3 text-2xl font-normal md:text-[1.7rem]">
                  <Icon className="mt-0.5 size-6 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  {title}
                </h3>
                <p className="mt-3 text-lg leading-snug text-white/85">{text}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-32 md:mt-52">
          <Coaching />
        </div>
      </div>
    </section>
  );
}

const options = [
  { id: "community", title: "Join the community", who: "You want to do it yourself, with guidance.", gets: ["Guided projects to use at work", "Help from coaches when you’re stuck", "A sandbox to test ideas"], cta: "Ask about joining", href: mailto("Business AI Community") },
  { id: "team-coaching", title: "Team coaching", who: "You have the tools, but your team isn’t using them.", gets: ["Personal coaching by role", "Practice on real daily tasks", "Community access afterwards"], cta: "Book an audit", href: AUDIT_HREF },
  { id: "build", title: "Build + coaching", who: "You want it built, connected and running.", gets: ["Custom AI or IoT build", "Connected to your current tools", "Coaching for everyone who uses it"], cta: "Book an audit", href: AUDIT_HREF },
];

export function WaysToWork() {
  return (
    <section className="relative -mt-10 rounded-t-[24px] bg-mist text-plum md:-mt-14 md:rounded-t-[40px]">
      <div className={cn(wrap, "py-20 md:py-28")}>
        <h2 className="max-w-5xl text-[clamp(2.4rem,5vw,4.5rem)] leading-[1.05]">
          Three ways to <span className="sk-accent">work with us</span>
        </h2>
        <ul className="mt-14 grid gap-4 md:mt-20 lg:grid-cols-3">
          {options.map((o) => (
            <li key={o.id} id={o.id} className="flex scroll-mt-28 flex-col rounded-[10px] bg-haze p-6 md:p-8 lg:min-h-[500px]">
              <h3 className="text-3xl md:text-4xl">{o.title}</h3>
              <p className="mt-3 text-lg leading-snug">{o.who}</p>
              <ul className="mt-12 divide-y divide-plum/15 border-y border-plum/15 lg:mt-auto">
                {o.gets.map((g) => <li key={g} className="py-3.5">{g}</li>)}
              </ul>
              <Link href={o.href} className={cn(buttonClass("light"), "mt-8 self-start")}>{o.cta}</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const faqs = [
  ["What happens in the free AI audit?", "We spend 45 minutes going through how your team works today, find the manual tasks that cost the most time, and suggest what to automate first."],
  ["Do I have to buy anything afterwards?", "No. You can act on the advice yourself, join the community, book team coaching, or ask us to build it for you."],
  ["My team isn’t technical. Will this work for us?", "Yes. Coaching is one-to-one and uses each person’s own daily tasks, so no coding background is needed."],
  ["Do we need to hire new people?", "The aim is to train the staff you already have, so they can run the new workflows themselves."],
  ["Can you connect older factory machines?", "Often, by adding sensors or a gateway. It depends on the machine, so we check this during the audit before recommending anything."],
];

export function Faq() {
  return (
    <section className="bg-mist text-plum">
      <div className={cn(wrap, "grid gap-10 pb-20 md:pb-28 lg:grid-cols-[1fr_2fr]")}>
        <h2 className="text-3xl leading-tight md:text-4xl">Questions business owners ask</h2>
        <div className="border-t border-plum-faint">
          {faqs.map(([q, a]) => (
            <details key={q} className="group border-b border-plum-faint">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-xl leading-snug transition-colors hover:text-[#8a2be8] focus-visible:outline-2 focus-visible:outline-volt md:text-[1.6rem] md:tracking-tight [&::-webkit-details-marker]:hidden">
                {q}
                <ArrowRight className="size-5 shrink-0 transition-transform duration-300 group-open:rotate-90" aria-hidden="true" />
              </summary>
              <p className="max-w-2xl pb-7 text-lg leading-relaxed">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AiCoachStrip() {
  return (
    <section id="ai-pros" className="scroll-mt-24 bg-mist text-plum">
      <div className={cn(wrap, "pb-10 md:pb-16")}>
        <div className="grid overflow-hidden rounded-[15px] bg-white md:grid-cols-2">
          <div className="relative min-h-56 bg-ink"><Art name="card" /></div>
          <div className="p-7 md:p-12">
            <h2 className="text-3xl leading-tight md:text-4xl">Build AI for a living? Become an AI Coach.</h2>
            <p className="mt-4 text-lg leading-relaxed">
              Our Train-the-Trainer program prepares AI engineers, automation builders and IoT specialists to consult and
              coach businesses.
            </p>
            <a href={mailto("AI Coach application")} className={cn(buttonClass("volt"), "mt-8 hover:bg-plum hover:text-white")}>
              Apply by email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
