"use client";

import * as React from "react";
import { Tabs } from "@/components/site/ui";

const tracks = [
  {
    tab: "Operations",
    tasks: [
      ["Daily reports", "Turn scattered sheets and messages into one summary each morning."],
      ["Stock updates", "Spot what is running low and prepare the reorder."],
      ["Scheduling", "Plan shifts and jobs, then adjust when something changes."],
      ["Checking AI’s work", "Know what to verify before acting on an answer."],
    ],
  },
  {
    tab: "Sales & Admin",
    tasks: [
      ["Lead follow-up", "Reply quickly and never lose track of who to call."],
      ["Quotes", "Prepare accurate quotes from your own price list."],
      ["Email & letters", "Draft clear messages in the right tone, then edit."],
      ["Paperwork", "Pull details out of forms and bills without retyping."],
    ],
  },
  {
    tab: "Factory Floor",
    tasks: [
      ["Reading live data", "Understand what each machine reading means."],
      ["Acting on alerts", "Know who does what when a limit is passed."],
      ["Shift handover", "Record issues by voice and pass on a clear summary."],
      ["Finding procedures", "Ask for the right manual page instead of searching."],
    ],
  },
];

export default function Coaching() {
  const [i, setI] = React.useState(0);
  return (
    <div id="coaching" className="scroll-mt-24">
      <h2 className="text-center text-4xl leading-tight md:text-[2.8rem]">We coach each person by role</h2>
      <div className="mt-8 flex justify-center">
        <Tabs label="Coaching track" options={tracks.map((t) => t.tab)} value={i} onChange={setI} />
      </div>
      <ul className="mx-auto mt-10 grid max-w-[1160px] gap-4 md:grid-cols-2 md:gap-5" aria-live="polite">
        {tracks[i].tasks.map(([title, text]) => (
          <li key={title} className="rounded-[10px] bg-mist p-6 text-plum md:p-8">
            <h3 className="text-xl font-normal md:text-2xl">{title}</h3>
            <p className="mt-2 text-lg leading-snug text-plum-soft">{text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
