"use client";

import * as React from "react";
import {
  Blocks,
  ChartGantt,
  Clapperboard,
  Goal,
  BookType,
  FileVideo,
  NotebookTabs,
  GraduationCap,
  University,
  SquareChartGantt,
  Laptop,
  SquareActivity,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type Track = {
  id: string;
  title: string;
  tagline: string;
  timeline: string;
  icon:
    | typeof Blocks
    | typeof ChartGantt
    | typeof Clapperboard
    | typeof Goal
    | typeof BookType
    | typeof FileVideo
    | typeof NotebookTabs;
  components: string[];
  outcomes: string[];
};

export interface AcademySectionProps {
  className?: string;
  style?: React.CSSProperties;
  onViewCurriculum?: () => void;
  layout?: "compact" | "full";
}

const tracks: Track[] = [
  {
    id: "ai-robotics",
    title: "AI & Robotics",
    tagline: "Build intelligent systems and autonomous bots",
    timeline: "3–6 months",
    icon: Blocks,
    components: ["Python + ML foundations", "Microcontrollers & sensors", "Computer vision basics", "Deployment & testing"],
    outcomes: ["3 portfolio builds", "Model training experience", "Hardware integration practice"],
  },
  {
    id: "data-analytics",
    title: "Data Analytics",
    tagline: "Turn raw data into decisions",
    timeline: "3–6 months",
    icon: SquareChartGantt,
    components: ["SQL & data wrangling", "Dashboards & BI tools", "Statistics for insight", "Storytelling with data"],
    outcomes: ["2 case studies", "Interactive dashboards", "Real datasets analysis"],
  },
  {
    id: "uiux-design",
    title: "UI/UX & Design",
    tagline: "Design products users love",
    timeline: "3–6 months",
    icon: NotebookTabs,
    components: ["Research & user flows", "Wireframes to high-fidelity", "Design systems", "Prototyping & testing"],
    outcomes: ["Usability-tested prototypes", "Systemized Figma library", "Portfolio case study"],
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    tagline: "Acquire and grow audiences",
    timeline: "3–6 months",
    icon: Goal,
    components: ["SEO & content strategy", "Paid ads & funnels", "Email & lifecycle", "Analytics & attribution"],
    outcomes: ["Channel playbooks", "Live campaign experiments", "Reporting & ROI framing"],
  },
  {
    id: "video-editing",
    title: "Video Editing",
    tagline: "Craft compelling stories on screen",
    timeline: "3–6 months",
    icon: Clapperboard,
    components: ["Editing workflows", "Motion graphics basics", "Sound design", "Platform optimization"],
    outcomes: ["Content series (3–5 videos)", "Brand-ready reels", "Export presets & pipeline"],
  },
  {
    id: "content-writing",
    title: "Content Writing",
    tagline: "Write pieces that convert and inform",
    timeline: "3–6 months",
    icon: BookType,
    components: ["Research & outlines", "Voice & style", "SEO & structure", "Editing & publication"],
    outcomes: ["Editorial portfolio", "Distribution checklist", "Analytics-driven edits"],
  },
];

function TrackCard(props: { track: Track }) {
  const { track } = props;
  const Icon = track.icon;
  return (
    <Card className="group relative h-full bg-card border-border transition-all duration-200 hover:shadow-sm hover:-translate-y-0.5 focus-within:shadow-sm">
      <CardHeader className="space-y-3">
        <div className="flex items-center gap-2">
          <span aria-hidden className="inline-flex size-9 items-center justify-center rounded-lg bg-accent text-foreground ring-1 ring-border">
            <Icon className="size-5" />
          </span>
          <Badge className="bg-secondary text-foreground hover:bg-secondary">
            {track.timeline}
          </Badge>
        </div>
        <CardTitle className="text-lg sm:text-xl">{track.title}</CardTitle>
        <p className="text-sm text-muted-foreground">{track.tagline}</p>
      </CardHeader>
      <CardContent className="space-y-5">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-medium">
            <SquareActivity className="size-4" aria-hidden />
            Key learning components
          </div>
          <ul className="grid grid-cols-1 gap-2">
            {track.components.map((c) => (
              <li key={c} className="flex items-start gap-2 text-sm text-foreground">
                <span className="mt-1.5 inline-block size-1.5 rounded-full bg-foreground/60" aria-hidden />
                <span className="min-w-0 break-words">{c}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-medium">
            <GraduationCap className="size-4" aria-hidden />
            What you&#39;ll ship
          </div>
          <ul className="grid grid-cols-1 gap-2">
            {track.outcomes.map((o) => (
              <li key={o} className="flex items-start gap-2 text-sm text-foreground">
                <span className="mt-1.5 inline-block size-1.5 rounded-full bg-foreground/60" aria-hidden />
                <span className="min-w-0 break-words">{o}</span>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
      <CardFooter className="flex items-center justify-between border-t border-border/70 pt-4">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Laptop className="size-4" aria-hidden />
          <span>Project-first • Mentor-reviewed</span>
        </div>
        <div className="text-xs text-muted-foreground">Weekly sprints</div>
      </CardFooter>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1.5 scale-x-0 bg-foreground/80 opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:scale-x-100"
      />
    </Card>
  );
}

export default function AcademySection({
  className,
  style,
  onViewCurriculum,
  layout = "full",
}: AcademySectionProps) {
  return (
    <section
      className={["w-full bg-background", className].filter(Boolean).join(" ")}
      style={style}
      aria-labelledby="academy-heading"
    >
      <div className="w-full max-w-full">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 sm:mb-10">
            <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
              <Badge className="bg-accent text-foreground hover:bg-accent">
                Learn by doing
              </Badge>
              <div className="inline-flex items-center gap-1 text-muted-foreground">
                <University className="size-3.5" aria-hidden />
                <span>Structured, mentor-led practice</span>
              </div>
            </div>
            <h2
              id="academy-heading"
              className="text-2xl sm:text-3xl md:text-4xl"
            >
              Learn by doing — real projects, real feedback
            </h2>
            <p className="mt-3 max-w-2xl text-sm sm:text-base text-muted-foreground">
              Six skill tracks designed for outcomes. Ship portfolio pieces, get
              actionable mentor reviews, and grow job-ready skills in 3–6 months.
            </p>
          </div>

          <div
            className={
              layout === "compact"
                ? "grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6"
                : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
            }
          >
            {tracks.map((t) => (
              <TrackCard key={t.id} track={t} />
            ))}
          </div>

          <div className="mt-6 sm:mt-8 grid gap-4">
            <Card className="bg-card border-border">
              <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-sm font-medium">
                    <FileVideo className="size-4" aria-hidden />
                    Portfolio-building emphasis
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground break-words">
                    Every sprint ends with a tangible artifact: case studies,
                    dashboards, prototypes, campaigns, or videos—curated into a
                    hire-ready portfolio.
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <div className="hidden sm:flex items-center gap-2 text-xs text-muted-foreground">
                    <ChartGantt className="size-4" aria-hidden />
                    <span>Weekly demos • Public progress</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-sm font-medium">
                    <Goal className="size-4" aria-hidden />
                    Real feedback that levels you up
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground break-words">
                    Bi‑weekly mentor critiques, async comments, and rubric-based
                    scoring so you learn fast and ship better work.
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <GraduationCap className="size-4" aria-hidden />
                  <span>Industry mentors • Actionable next steps</span>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-6 sm:mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-sm text-muted-foreground">
              Cohorts start monthly • Flexible schedules • Scholarships available
            </div>
            <div className="flex items-center gap-3">
              <Button
                aria-label="See Curriculum and Schedules"
                onClick={onViewCurriculum}
                className="inline-flex items-center gap-2 bg-foreground text-primary-foreground hover:bg-foreground/90"
              >
                <NotebookTabs className="size-4" aria-hidden />
                See Curriculum & Schedules
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}