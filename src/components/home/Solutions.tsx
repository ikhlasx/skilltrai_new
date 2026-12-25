"use client";

import * as React from "react";
import { Art, Label, Tabs, wrap } from "@/components/site/ui";
import { cn } from "@/lib/utils";

const tag = "w-fit rounded-[5px] px-2.5 py-1.5 font-label text-xs uppercase tracking-tight";

function ExampleTag({ className }: { className?: string }) {
  return <p className={cn(tag, "bg-haze text-plum", className)}>Example data</p>;
}

const messages = [
  {
    tab: "New order",
    text: "Need 40 boxes of the 5 kg pack by Friday. Same address.",
    record: [["Type", "Order"], ["Item", "5 kg pack × 40"], ["Deliver by", "Friday"], ["Next step", "Draft invoice"]],
  },
  {
    tab: "Price enquiry",
    text: "What’s your rate for 200 units? We’re opening a second shop.",
    record: [["Type", "New lead"], ["Interest", "200 units"], ["Reason", "Second shop"], ["Next step", "Call today, 4 pm"]],
  },
];

function LeadsPanel() {
  const [i, setI] = React.useState(0);
  const m = messages[i];
  return (
    <div className="relative overflow-hidden rounded-[15px] bg-ink p-5 md:p-10">
      <Art name="card" />
      <div className="relative">
        <div className="flex justify-center">
          <Tabs label="Example message" options={messages.map((x) => x.tab)} value={i} onChange={setI} />
        </div>
        <div className="mt-14 md:mx-6 md:mt-24" aria-live="polite">
          <p className="max-w-[85%] rounded-[12px] rounded-bl-[3px] bg-white p-4 text-lg leading-snug text-plum">{m.text}</p>
          <div className="mt-4 rounded-[10px] bg-mist p-5 text-plum">
            <p className="font-label text-xs uppercase tracking-tight">Saved to your CRM</p>
            <dl className="mt-3 divide-y divide-plum-faint">
              {m.record.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 py-2.5">
                  <dt className="text-plum-soft">{k}</dt>
                  <dd className="text-right">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <ExampleTag className="mt-8" />
      </div>
    </div>
  );
}

function InvoicePanel() {
  return (
    <div className="rounded-[15px] bg-mist p-5 md:p-10">
      <p className={cn(tag, "bg-plum text-white")}>Draft, waiting for approval</p>
      <div className="mt-8 rounded-[10px] bg-white p-5 md:p-8">
        <p className="text-2xl font-light tracking-tight">Invoice</p>
        <dl className="mt-6 space-y-3 tabular-nums">
          <div className="flex justify-between gap-4"><dt>5 kg pack, 40 × ₹450</dt><dd>₹18,000</dd></div>
          <div className="flex justify-between gap-4 text-plum-soft"><dt>GST at 18%</dt><dd>₹3,240</dd></div>
          <div className="flex justify-between gap-4 border-t border-plum-faint pt-4 text-2xl font-light tracking-tight"><dt>Total</dt><dd>₹21,240</dd></div>
        </dl>
      </div>
      <ExampleTag className="mt-8" />
    </div>
  );
}

function KnowledgePanel() {
  return (
    <div className="rounded-[15px] bg-ink p-5 md:p-10">
      <p className={cn(tag, "bg-panel text-white")}>Internal assistant</p>
      <div className="mt-8 rounded-[10px] bg-mist p-5 md:p-8">
        <p className="text-plum-soft">A new hire asks</p>
        <p className="mt-1 text-xl leading-snug">A customer wants to return an opened pack. What do I do?</p>
        <p className="mt-7 text-plum-soft">The assistant answers</p>
        <p className="mt-1 text-lg leading-relaxed">
          Opened packs can be exchanged within 7 days if the batch label is intact. Take a photo of the label and log it
          before you accept the return.
        </p>
        <p className={cn(tag, "mt-6 bg-white")}>Source: Returns policy, page 3</p>
      </div>
      <ExampleTag className="mt-8" />
    </div>
  );
}

const readings = [
  { tab: "Temperature", unit: "°C", limit: 80, max: 100, points: [58, 60, 59, 62, 61, 64, 66, 71, 78, 86], alert: "Motor 2 passed 80 °C. Maintenance has been messaged." },
  { tab: "Vibration", unit: "mm/s", limit: 7, max: 10, points: [2.6, 2.8, 2.7, 3.1, 3, 3.4, 4.3, 5.2, 6.4, 7.6], alert: "Motor 2 passed 7 mm/s. Maintenance has been messaged." },
];

function MachinePanel() {
  const [i, setI] = React.useState(0);
  const r = readings[i];
  const y = (v: number) => 200 - (v / r.max) * 180;
  const line = r.points.map((v, n) => `${50 + n * 48},${y(v)}`).join(" ");
  return (
    <div className="rounded-[15px] bg-mist p-5 md:p-10">
      <div className="flex justify-center">
        <Tabs label="Sensor reading" options={readings.map((x) => x.tab)} value={i} onChange={setI} />
      </div>
      <svg viewBox="0 0 500 215" role="img" aria-label={`${r.tab} rising past the ${r.limit} ${r.unit} limit`} className="mt-10 w-full">
        {[0, 0.5, 1].map((f) => (
          <g key={f}>
            <line x1="50" x2="490" y1={y(f * r.max)} y2={y(f * r.max)} className="stroke-plum-faint" strokeDasharray="4 4" />
            <text x="40" y={y(f * r.max) + 4} textAnchor="end" className="fill-plum-soft text-[13px]">{f * r.max}</text>
          </g>
        ))}
        <line x1="50" x2="490" y1={y(r.limit)} y2={y(r.limit)} className="stroke-plum" strokeWidth="1.5" />
        <text x="54" y={y(r.limit) - 7} className="fill-plum text-[13px]">Limit {r.limit} {r.unit}</text>
        <polyline points={line} fill="none" stroke="#9a2fe8" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        <circle cx={50 + 9 * 48} cy={y(r.points[9])} r="6" fill="#d23fc0" />
      </svg>
      <p className="mt-6 rounded-[7px] bg-plum p-4 text-white" aria-live="polite">{r.alert}</p>
      <ExampleTag className="mt-8" />
    </div>
  );
}

const items = [
  { id: "leads", nav: "WhatsApp & CRM leads", title: "Every enquiry gets answered.", text: "Messages no longer sit unread in someone’s phone. AI reads each one, creates the record and sets the follow-up, so your team only handles the conversation.", Panel: LeadsPanel },
  { id: "invoicing", nav: "Automated invoicing", title: "Type the order once.", text: "Invoices are drafted straight from the order instead of being typed in two or three times. Your team checks them and presses send.", Panel: InvoicePanel },
  { id: "knowledge", nav: "AI knowledge agents", title: "Answers without asking the boss.", text: "Staff ask an assistant that replies from your own policies, manuals and price lists, and shows where the answer came from.", Panel: KnowledgePanel },
  { id: "machines", nav: "IoT machine monitoring", title: "Know before the line stops.", text: "Sensors send live machine data over MQTT. When a reading passes your limit, the right person gets an alert.", Panel: MachinePanel },
];

export default function Solutions() {
  const [active, setActive] = React.useState(items[0].id);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    items.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <section id="solutions" className="relative -mt-10 scroll-mt-10 rounded-t-[24px] bg-white text-plum md:-mt-14 md:rounded-t-[40px]">
      <div className={cn(wrap, "py-20 md:py-28")}>
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-10">
          <p className="order-last max-w-md text-xl leading-snug md:text-2xl lg:order-first">
            AI projects stall when a tool is bought, or a freelancer builds something and leaves, and nobody on the team
            knows how to use it.
          </p>
          <h2 className="text-[clamp(2.4rem,5vw,4.5rem)] leading-[1.05]">
            Built for your work, <span className="sk-accent">adopted by your people</span>
          </h2>
        </div>

        <div className="mt-20 grid gap-10 md:mt-32 lg:grid-cols-2">
          <div className="hidden lg:block">
            <nav aria-label="Solutions" className="sticky top-32">
              <Label>What we automate</Label>
              <ul className="mt-10">
                {items.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={active === item.id ? "true" : undefined}
                      className={cn(
                        "inline-block text-[2.6rem] leading-tight font-light tracking-[-0.045em] transition-colors duration-300 hover:text-plum focus-visible:outline-2 focus-visible:outline-volt",
                        active === item.id ? "text-plum" : "text-plum-faint"
                      )}
                    >
                      {item.nav}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <ul className="min-w-0 space-y-20 md:space-y-28">
            {items.map(({ id, nav, title, text, Panel }) => (
              <li key={id} id={id} className="scroll-mt-28">
                <Label className="mb-5 lg:hidden">{nav}</Label>
                <Panel />
                <h3 className="mt-8 text-2xl font-normal md:text-[1.7rem]">{title}</h3>
                <p className="mt-4 max-w-xl text-lg leading-relaxed">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
