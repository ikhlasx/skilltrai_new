"use client";

import React from "react";
import { Blocks, TrainTrack, Building2, Grid3x2, Briefcase } from "lucide-react";
import { BentoGrid, BentoCard } from "@/components/ui/bento-grid";

export type ValuePropositionProps = {
  className?: string;
  title?: string;
  description?: string;
  style?: React.CSSProperties;
};

const features = [
  {
    key: "discovery",
    title: "Skill Discovery",
    Icon: Blocks,
    description:
      "Uncover your strengths with guided assessments and real feedback.",
    href: "#skills",
    cta: "Explore Skills",
    background: (
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-950/20 dark:to-indigo-950/20" />
    ),
    className: "col-span-1 md:col-span-1",
  },
  {
    key: "trainer-dev",
    title: "Trainer Development",
    Icon: TrainTrack,
    description:
      "Grow with mentors who are trained to coach through real work.",
    href: "#trainers",
    cta: "Meet Trainers",
    background: (
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50 to-pink-100 dark:from-purple-950/20 dark:to-pink-950/20" />
    ),
    className: "col-span-1 md:col-span-1",
  },
  {
    key: "community",
    title: "Community Building",
    Icon: Building2,
    description:
      "Learn and collaborate in a supportive, high-trust community.",
    href: "#about",
    cta: "Join Community",
    background: (
      <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-emerald-100 dark:from-green-950/20 dark:to-emerald-950/20" />
    ),
    className: "col-span-1 md:col-span-1",
  },
  {
    key: "projects",
    title: "Real Projects",
    Icon: Grid3x2,
    description:
      "Build a portfolio through hands-on, production-grade work.",
    href: "#stap",
    cta: "View Projects",
    background: (
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50 to-amber-100 dark:from-orange-950/20 dark:to-amber-950/20" />
    ),
    className: "col-span-1 md:col-span-2",
  },
  {
    key: "career",
    title: "Career Empowerment",
    Icon: Briefcase,
    description:
      "Translate your progress into opportunities and outcomes.",
    href: "#pricing",
    cta: "Get Started",
    background: (
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-50 to-teal-100 dark:from-cyan-950/20 dark:to-teal-950/20" />
    ),
    className: "col-span-1 md:col-span-1",
  },
] as const;

export default function ValueProposition({
  className,
  title = "We don't just train — we discover, mentor, and place you on real work",
  description = "Skilltrai blends guided discovery, mentor development, and a community-first approach to connect learning with delivery. You grow through projects that matter—and build the momentum to reach your next role with confidence.",
  style,
}: ValuePropositionProps) {
  const sectionId = "value-proposition-title";

  return (
    <section
      aria-labelledby={sectionId}
      className={`w-full bg-background ${className ?? ""}`}
      style={style}
    >
      <div className="w-full max-w-5xl mx-auto px-6 sm:px-8">
        <header className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-sm font-medium text-foreground">
            <span className="leading-none">Features</span>
          </div>
          <h2
            id={sectionId}
            className="mt-4 font-display text-2xl sm:text-3xl md:text-4xl tracking-tight text-foreground"
          >
            Designed to Help You Learn Smarter and Build Faster
          </h2>
        </header>

        <div className="mt-10">
          <BentoGrid className="md:auto-rows-[20rem]">
            {features.map(({ key, title, Icon, description, href, cta, background, className }) => (
              <BentoCard
                key={key}
                name={title}
                Icon={Icon}
                description={description}
                href={href}
                cta={cta}
                background={background}
                className={className}
              />
            ))}
          </BentoGrid>
        </div>
      </div>
    </section>
  );
}