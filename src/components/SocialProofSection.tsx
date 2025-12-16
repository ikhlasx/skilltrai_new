"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { MorphingCardStack, type CardData } from "@/components/ui/morphing-card-stack";
import {
  GraduationCap,
  BadgeCheck,
  Goal,
  School,
  BookOpenCheck,
  TextQuote,
  Frame,
  Presentation,
  ChartNoAxesCombined,
  PanelsTopLeft,
  ReceiptText,
  CheckCheck,
  SquareChartGantt,
} from "lucide-react";
import { toast } from "sonner";

type Spotlight = {
  name: string;
  avatarUrl?: string;
  before: {
    title: string;
    summary: string;
    metrics: { label: string; value: string }[];
  };
  after: {
    title: string;
    summary: string;
    metrics: { label: string; value: string }[];
  };
};

type Project = {
  title: string;
  subtitle: string;
  image: string;
  tags: string[];
};

type Testimonial = {
  role: "student" | "mentor" | "partner";
  name: string;
  org?: string;
  quote: string;
  avatar?: string;
};

export interface SocialProofSectionProps {
  className?: string;
  onCtaClick?: () => void;
  spotlights?: Spotlight[];
  projects?: Project[];
  testimonials?: Testimonial[];
}

const defaultSpotlights: Spotlight[] = [
  {
    name: "Aisha Khan",
    before: {
      title: "Before STAP",
      summary:
        "Struggled to showcase skills beyond certificates. Unsure how to map strengths to real projects.",
      metrics: [
        { label: "Weekly Practice", value: "1–2 hrs" },
        { label: "Portfolio Projects", value: "1" },
        { label: "Confidence", value: "Low" },
      ],
    },
    after: {
      title: "After STAP",
      summary:
        "Built a proof-backed portfolio with Skill Taste Report. Landed internship in 6 weeks.",
      metrics: [
        { label: "Weekly Practice", value: "6–8 hrs" },
        { label: "Portfolio Projects", value: "5" },
        { label: "Interview Invites", value: "+6" },
      ],
    },
  },
  {
    name: "Diego Morales",
    before: {
      title: "Before STAP",
      summary:
        "Good theoretical knowledge but lacked project scope and mentor feedback to progress.",
      metrics: [
        { label: "Completion Rate", value: "28%" },
        { label: "Code Reviews", value: "0" },
        { label: "Network", value: "Limited" },
      ],
    },
    after: {
      title: "After STAP",
      summary:
        "Climbed leaderboard, received mentor reviews, and secured first freelance client.",
      metrics: [
        { label: "Completion Rate", value: "92%" },
        { label: "Code Reviews", value: "12" },
        { label: "Clients", value: "1st won" },
      ],
    },
  },
];

const defaultProjects: Project[] = [
  {
    title: "Personal Finance Dashboard",
    subtitle: "Data viz & auth flow",
    image:
      "https://images.unsplash.com/photo-1553729459-efe14ef6055d?q=80&w=1470&auto=format&fit=crop",
    tags: ["Next.js", "Charts", "Auth"],
  },
  {
    title: "AI Study Planner",
    subtitle: "Prompting + scheduling",
    image:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1470&auto=format&fit=crop",
    tags: ["OpenAI", "UX", "Automation"],
  },
  {
    title: "Course Review Aggregator",
    subtitle: "Scraping + ranking",
    image:
      "https://images.unsplash.com/photo-1556075798-4825dfaaf498?q=80&w=1470&auto=format&fit=crop",
    tags: ["Scraping", "API", "Ranking"],
  },
];

const defaultTestimonials: Testimonial[] = [
  {
    role: "student",
    name: "Mei Lin",
    org: "CS Undergrad",
    quote:
      "Skilltrai turned my scattered practice into a focused climb. The Skill Taste Report showed exactly what to showcase.",
    avatar:
      "https://images.unsplash.com/photo-1544006659-f0b21884ce1d?q=80&w=1280&auto=format&fit=crop",
  },
  {
    role: "mentor",
    name: "Arjun Patel",
    org: "Senior Engineer, Orbit",
    quote:
      "The proof-first approach makes mentoring efficient—clear rubrics, meaningful progress, and practical outcomes.",
    avatar:
      "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=1280&auto=format&fit=crop",
  },
  {
    role: "partner",
    name: "Sara Williams",
    org: "Talent Lead, Nova Labs",
    quote:
      "We hired directly from leaderboards. Candidates came with transparent proof and mentor feedback attached.",
    avatar:
      "https://images.unsplash.com/photo-1546525848-3ce03ca516f6?q=80&w=1280&auto=format&fit=crop",
  },
  {
    role: "student",
    name: "Owen Hart",
    org: "Bootcamp Grad",
    quote:
      "Badges and milestones kept me moving daily. The moment I published my report, interviews followed.",
  },
];

function BadgePill({
  icon,
  label,
  tone = "default",
}: {
  icon: React.ReactNode;
  label: string;
  tone?: "default" | "success" | "soft";
}) {
  const tones = {
    default: "bg-secondary text-foreground",
    success: "bg-[var(--color-success-soft)] text-[var(--color-success)]",
    soft: "bg-accent text-foreground",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
        "border border-[var(--color-border)]",
        tones[tone]
      )}
    >
      <span className="size-3.5 text-[var(--color-foreground)]">{icon}</span>
      {label}
    </span>
  );
}

function MetricItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center gap-2">
      <CheckCheck className="size-4 text-[var(--color-chart-2)]" aria-hidden="true" />
      <div className="min-w-0">
        <div className="text-xs text-muted-foreground">{label}</div>
        <div className="text-sm font-medium truncate">{value}</div>
      </div>
    </div>
  );
}

export default function SocialProofSection({
  className,
  onCtaClick,
  spotlights = defaultSpotlights,
  projects = defaultProjects,
  testimonials = defaultTestimonials,
}: SocialProofSectionProps) {
  const handleCta = () => {
    if (onCtaClick) {
      onCtaClick();
      return;
    }
    toast.success("Great choice! We'll get you started with STAP.", {
      description: "Create your Skill Taste Report and begin your climb.",
    });
  };

  // Convert content to cards
  const cards: CardData[] = React.useMemo(() => {
    const cardList: CardData[] = [];

    // Student Spotlights
    spotlights.forEach((spotlight, idx) => {
      cardList.push({
        id: `spotlight-${idx}`,
        title: `${spotlight.name} - Student Transformation`,
        description: `Before: ${spotlight.before.summary.substring(0, 80)}...`,
        icon: <School className="size-5" />,
        content: (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-md bg-muted/50 p-3 border border-border">
                <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                  {spotlight.before.title}
                </div>
                <p className="text-sm text-muted-foreground mb-3">{spotlight.before.summary}</p>
                <div className="space-y-2">
                  {spotlight.before.metrics.map((m) => (
                    <MetricItem key={m.label} label={m.label} value={m.value} />
                  ))}
                </div>
              </div>
              <div className="rounded-md bg-accent p-3 border border-border">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    {spotlight.after.title}
                  </div>
                  <BadgeCheck className="size-4 text-[var(--color-success)]" />
                </div>
                <p className="text-sm mb-3">{spotlight.after.summary}</p>
                <div className="space-y-2">
                  {spotlight.after.metrics.map((m) => (
                    <MetricItem key={m.label} label={m.label} value={m.value} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        ),
      });
    });

    // Skill Taste Report
    cardList.push({
      id: "skill-taste-report",
      title: "Skill Taste Report",
      description: "Proof-backed skill profile with detailed analytics and mentor feedback",
      icon: <Frame className="size-5" />,
      content: (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium bg-[var(--color-success-soft)] text-[var(--color-success)] border border-border">
              <ChartNoAxesCombined className="size-3.5" />
              Skill delta +36%
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium bg-accent text-foreground border border-border">
              <PanelsTopLeft className="size-3.5" />
              Projects linked
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium bg-secondary text-foreground border border-border">
              <Presentation className="size-3.5" />
              Mentor notes
            </span>
          </div>
          <p className="text-sm">
            <span className="font-semibold">Highlights:</span> Portfolio depth, problem-solving, collaboration
          </p>
        </div>
      ),
    });

    // Leaderboard
    cardList.push({
      id: "leaderboard",
      title: "Leaderboard Momentum",
      description: "Recognizing consistency and impact with weekly streaks and mentor feedback",
      icon: <SquareChartGantt className="size-5" />,
      content: (
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-2">
            {["1", "2", "3"].map((rank, i) => (
              <div
                key={rank}
                className={cn(
                  "rounded-lg border border-border p-2 text-center",
                  i === 0 ? "bg-brand-soft" : "bg-muted/50"
                )}
              >
                <div className="text-xs text-muted-foreground">Rank</div>
                <div className="text-xl font-extrabold">{rank}</div>
                <div className="mt-1 text-xs font-medium truncate">
                  {i === 0 ? "Aisha K." : i === 1 ? "Diego M." : "Mei L."}
                </div>
              </div>
            ))}
          </div>
          <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
            <div className="h-full bg-chart-2" style={{ width: "74%" }} />
          </div>
          <p className="text-xs text-muted-foreground">+18% avg growth per week</p>
        </div>
      ),
    });

    // Projects
    projects.forEach((project, idx) => {
      cardList.push({
        id: `project-${idx}`,
        title: project.title,
        description: project.subtitle,
        icon: <Presentation className="size-5" />,
        content: (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-card/90 backdrop-blur px-2 py-0.5 text-[11px] border border-border"
                >
                  {tag}
                </span>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">Linked to report</p>
          </div>
        ),
      });
    });

    // Testimonials
    testimonials.forEach((testimonial, idx) => {
      cardList.push({
        id: `testimonial-${idx}`,
        title: `${testimonial.name} - ${testimonial.role[0].toUpperCase() + testimonial.role.slice(1)}`,
        description: testimonial.quote.substring(0, 100) + "...",
        icon: <TextQuote className="size-5" />,
        content: (
          <div className="space-y-2">
            <blockquote className="text-sm italic">"{testimonial.quote}"</blockquote>
            {testimonial.org && <p className="text-xs text-muted-foreground">{testimonial.org}</p>}
          </div>
        ),
      });
    });

    return cardList;
  }, [spotlights, projects, testimonials]);

  return (
    <section
      className={cn(
        "w-full rounded-[var(--radius)] bg-card text-card-foreground",
        "shadow-sm border border-[var(--color-border)]",
        "p-6 sm:p-8 md:p-10",
        className
      )}
      aria-label="Outcomes and social proof"
    >
      <div className="space-y-8">
        {/* Heading */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="min-w-0">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold">
              Outcomes you can show, not just tell
            </h2>
            <p className="mt-2 text-sm sm:text-base text-muted-foreground max-w-prose">
              Real student transformations, proof-backed reports, project portfolios, and
              leaderboards that hiring partners trust.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <BadgePill
                icon={<BadgeCheck aria-hidden="true" className="size-3.5" />}
                label="92% project completion"
                tone="success"
              />
              <BadgePill
                icon={<Goal aria-hidden="true" className="size-3.5" />}
                label="Leaderboards + milestones"
                tone="soft"
              />
              <BadgePill
                icon={<GraduationCap aria-hidden="true" className="size-3.5" />}
                label="Mentor-backed reviews"
              />
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <Button
              variant="default"
              className="bg-foreground text-primary-foreground hover:opacity-90"
              onClick={handleCta}
              aria-label="Start with STAP"
            >
              <BookOpenCheck className="mr-2 size-4" aria-hidden="true" />
              Start with STAP
            </Button>
          </div>
        </div>

        {/* Morphing Card Stack */}
        <div className="w-full max-w-4xl mx-auto">
          <MorphingCardStack
            cards={cards}
            defaultLayout="stack"
            className="w-full"
            onCardClick={(card) => {
              toast.info(`Viewing ${card.title}`, {
                description: "Explore more details about this outcome.",
              });
            }}
          />
        </div>

        {/* CTA Footer */}
        <div className="mt-8 rounded-xl border border-[var(--color-border)] bg-[var(--color-brand-soft)] p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <BookOpenCheck className="size-5 text-foreground" aria-hidden="true" />
                <h3 className="text-lg font-semibold">Start with STAP</h3>
              </div>
              <p className="mt-1 text-sm text-muted-foreground max-w-prose">
                Generate your Skill Taste Report in minutes. Build momentum with badges, projects,
                and leaderboards that hiring partners recognize.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <BadgePill
                  icon={<BadgeCheck className="size-3.5" aria-hidden="true" />}
                  label="Verified outcomes"
                  tone="success"
                />
                <BadgePill
                  icon={<Goal className="size-3.5" aria-hidden="true" />}
                  label="Gamified milestones"
                />
                <BadgePill
                  icon={<GraduationCap className="size-3.5" aria-hidden="true" />}
                  label="Mentor reviews"
                  tone="soft"
                />
              </div>
            </div>
            <div className="shrink-0">
              <Button
                size="lg"
                className="bg-foreground text-primary-foreground hover:opacity-90"
                onClick={handleCta}
                aria-label="Get started with STAP"
              >
                <BookOpenCheck className="mr-2 size-4" aria-hidden="true" />
                Get started
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}