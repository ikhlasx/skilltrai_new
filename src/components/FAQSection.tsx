"use client";

import { MessageCircleQuestionMark } from "lucide-react";
import * as React from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export type FAQItem = {
  id: string;
  question: string;
  answer: React.ReactNode;
};

export interface FAQSectionProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  subtitle?: string;
  items?: FAQItem[];
  type?: "single" | "multiple";
  defaultValue?: string | string[];
}

const defaultItems: FAQItem[] = [
  {
    id: "stap-overview",
    question: "What is STAP and how does it work?",
    answer: (
      <div className="space-y-3 text-[15px] leading-7 text-foreground/90">
        <p>
          STAP (Skilltrai Apprenticeship Pathway) is our industry-aligned, learning-to-earning track. You progress through guided
          skill blocks, real projects, and mentorship, then transition into paid outcomes such as freelance projects,
          internships, or pre-placement opportunities.
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Learn with structured weekly milestones and practical assignments</li>
          <li>Build a verified portfolio with mentor feedback and reviews</li>
          <li>Graduate into the Skilltrai marketplace for paid work opportunities</li>
        </ul>
      </div>
    ),
  },
  {
    id: "track-selection",
    question: "How do I choose the right track for me?",
    answer: (
      <div className="space-y-3 text-[15px] leading-7 text-foreground/90">
        <p>
          We recommend picking a track that aligns with your current strengths and long-term goals. Each track includes a
          readiness checklist, sample lesson, and expected time commitment to help you decide.
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Beginner-friendly tracks include Web Dev Foundations and No-Code Automation</li>
          <li>For specialization, explore tracks like Frontend Pro, Data Analytics, or UI/UX</li>
          <li>Switching tracks is allowed during the first two weeks—no penalty</li>
        </ul>
      </div>
    ),
  },
  {
    id: "college-compatibility",
    question: "Can I manage STAP alongside college classes?",
    answer: (
      <div className="space-y-3 text-[15px] leading-7 text-foreground/90">
        <p>
          Yes. STAP is designed to be college-friendly with flexible schedules and focused weekly sprints. Most students dedicate
          6–10 hours per week to meet milestones without overwhelming their semester workload.
        </p>
        <p className="text-muted-foreground">
          Tip: Use the planner templates provided in your dashboard to map sessions around your timetable.
        </p>
      </div>
    ),
  },
  {
    id: "skilltrainer-qualification",
    question: "Who qualifies as a Skilltrainer (mentor) on the platform?",
    answer: (
      <div className="space-y-3 text-[15px] leading-7 text-foreground/90">
        <p>
          Skilltrainers are vetted practitioners with demonstrated expertise, strong portfolios, and a track record of teaching,
          mentoring, or shipping production-grade work.
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>2+ years of relevant industry experience (or equivalent portfolio)</li>
          <li>Evidence of shipped projects, case studies, or client outcomes</li>
          <li>Commitment to clear feedback and learner outcomes</li>
        </ul>
      </div>
    ),
  },
  {
    id: "freelancing-process",
    question: "How does the freelancing process work after I complete modules?",
    answer: (
      <div className="space-y-3 text-[15px] leading-7 text-foreground/90">
        <p>
          After you pass skill checks and portfolio reviews, you enter the Skilltrai marketplace. We match you to scoped gigs
          aligned to your skill profile and availability.
        </p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>Get matched to available gigs or propose to open briefs</li>
          <li>Deliver to spec with mentor oversight and QA checkpoints</li>
          <li>Receive payment on approval; accumulate ratings and repeat</li>
        </ol>
        <p className="text-muted-foreground">
          Note: We prioritize safety, clarity, and fair pay. All scopes are pre-vetted.
        </p>
      </div>
    ),
  },
  {
    id: "certifications",
    question: "Do I receive certifications or badges?",
    answer: (
      <div className="space-y-3 text-[15px] leading-7 text-foreground/90">
        <p>
          Yes. You earn verified Skilltrai badges for milestone completions, portfolio approvals, and client-rated deliveries.
          Completion certificates are issued per track and are shareable on LinkedIn.
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Milestone badges with skill metadata and verification links</li>
          <li>Track completion certificate and portfolio showcase</li>
          <li>Client-verified achievement badges after successful gigs</li>
        </ul>
      </div>
    ),
  },
  {
    id: "session-formats",
    question: "What session formats are available?",
    answer: (
      <div className="space-y-3 text-[15px] leading-7 text-foreground/90">
        <p>
          We offer a blend of self-paced modules, mentor-led live sessions, and async feedback loops to keep momentum while
          respecting your schedule.
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Self-paced lessons with checkpoints and quizzes</li>
          <li>Live group workshops and occasional 1:1 mentor clinics</li>
          <li>Async code/design reviews with actionable next steps</li>
        </ul>
      </div>
    ),
  },
];

export default function FAQSection({
  className,
  title = "Frequently Asked Questions",
  subtitle = "Everything you need to know about STAP, tracks, mentors, and getting paid work.",
  items = defaultItems,
  type = "single",
  defaultValue,
  ...props
}: FAQSectionProps) {
  const wrapperClass =
    "w-full bg-background rounded-none " +
    (className ? className : "");

  return (
    <section className={wrapperClass} {...props}>
      <div className="w-full max-w-full space-y-6">
        <header className="flex flex-col items-center text-center gap-3">
          <div
            aria-hidden="true"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-foreground"
          >
            <MessageCircleQuestionMark className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tight">
              {title}
            </h2>
            {subtitle ? (
              <p className="mt-1 text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
                {subtitle}
              </p>
            ) : null}
          </div>
        </header>

        <div className="flex justify-center">
        <Accordion
          type={type}
          collapsible={type === "single"}
          defaultValue={defaultValue as any}
            className="w-full max-w-2xl"
        >
          <ul className="w-full space-y-3">
            {items.map((item) => (
              <li key={item.id} className="w-full">
                <AccordionItem
                  value={item.id}
                  className="border border-border rounded-lg bg-card data-[state=open]:shadow-sm transition-shadow"
                >
                  <AccordionTrigger
                    className="
                      px-4 py-3 md:px-5 md:py-4
                      text-left
                      text-[15px] md:text-base font-medium
                      hover:no-underline
                      [&[data-state=open]>div>span]:text-foreground
                    "
                  >
                    <div className="flex w-full items-center gap-3">
                      <span className="min-w-0 flex-1 truncate">{item.question}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent
                    className="
                      px-4 pb-4 md:px-5 md:pb-5
                      text-sm md:text-[15px]
                      data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up
                    "
                  >
                    <div className="prose-sm max-w-full leading-relaxed break-words">
                      {item.answer}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </li>
            ))}
          </ul>
        </Accordion>
        </div>
      </div>
    </section>
  );
}