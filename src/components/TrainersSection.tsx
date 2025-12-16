"use client";

import * as React from "react";
import { UsersRound, UserSearch, ListChecks, DiamondPlus, FolderKey, UserRoundCheck, MessagesSquare, ShieldPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";

export interface TrainersSectionProps {
  className?: string;
  style?: React.CSSProperties;
  onAttemptTest?: () => void;
}

const Feature: React.FC<{
  icon: React.ReactNode;
  title: string;
  description: string;
}> = ({ icon, title, description }) => {
  return (
    <div className="group relative rounded-[var(--radius)] bg-card ring-1 ring-border transition-colors hover:bg-white">
      <div className="absolute inset-0 rounded-[var(--radius)] bg-gradient-to-b from-transparent to-accent/40 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
      <div className="relative p-5 sm:p-6">
        <div className="flex items-start gap-4">
          <div className="shrink-0 rounded-xl bg-accent text-foreground/90 ring-1 ring-border p-2.5">
            <div className="h-5 w-5">{icon}</div>
          </div>
          <div className="min-w-0">
            <h4 className="text-base sm:text-lg font-semibold tracking-[-0.01em]">{title}</h4>
            <p className="mt-1 text-sm text-muted-foreground leading-relaxed break-words">
              {description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function TrainersSection({ className, style, onAttemptTest }: TrainersSectionProps) {
  return (
    <section
      aria-labelledby="skilltrainer-community-heading"
      className={`w-full bg-secondary/70 ${className ? className : ""}`}
      style={style}
    >
      <div className="w-full max-w-6xl mx-auto px-6 py-14 sm:py-16">
        <div className="rounded-[calc(var(--radius)+8px)] bg-card ring-1 ring-border overflow-hidden">
          {/* Header */}
          <div className="relative px-6 sm:px-8 pt-8 pb-6 sm:pb-8 bg-gradient-to-b from-white to-secondary/40">
            <div className="flex items-center gap-2">
              <Badge className="bg-accent text-foreground hover:bg-accent" aria-label="Exclusive trainer pathway">
                <ShieldPlus className="mr-1.5 h-3.5 w-3.5" />
                Exclusive pathway
              </Badge>
              <span className="text-xs text-muted-foreground">Invite-only after assessment</span>
            </div>
            <h2
              id="skilltrainer-community-heading"
              className="mt-3 text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-[-0.02em]"
            >
              The Skilltrainer Community — teach, earn, and grow
            </h2>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-muted-foreground">
              Join a select group of trainers shaping how people learn. Get priority access to projects, mentorship, and real earning opportunities when you qualify.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={onAttemptTest}
                aria-label="Attempt the Skilltrainer Test"
              >
                Attempt the Skilltrainer Test
              </Button>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
                <UsersRound className="h-4 w-4" aria-hidden="true" />
                <span>Limited seats. High standards. Big impact.</span>
              </div>
            </div>
          </div>

          <Separator />

          {/* Content */}
          <div className="px-6 sm:px-8 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left: Entry requirements and steps */}
              <Card className="col-span-1 bg-card ring-1 ring-border">
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-2">
                    <ListChecks className="h-5 w-5 text-foreground" aria-hidden="true" />
                    <CardTitle className="text-lg">How to qualify</CardTitle>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Demonstrate skill depth, clarity of explanation, and a learner-first mindset.
                  </p>
                </CardHeader>
                <CardContent className="pt-2">
                  <ol className="space-y-4">
                    <li className="flex items-start gap-3">
                      <div className="mt-0.5 shrink-0 rounded-md bg-accent ring-1 ring-border p-1.5">
                        <UserSearch className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium">Attempt the Skilltrainer Test</p>
                        <p className="text-sm text-muted-foreground">
                          A timed assessment that gauges expertise, communication, and lesson design.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="mt-0.5 shrink-0 rounded-md bg-accent ring-1 ring-border p-1.5">
                        <FolderKey className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium">Submit a sample lesson</p>
                        <p className="text-sm text-muted-foreground">
                          Share a concise walkthrough on a topic you know well—structure, depth, and clarity matter.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="mt-0.5 shrink-0 rounded-md bg-accent ring-1 ring-border p-1.5">
                        <UserRoundCheck className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium">Get verified and onboard</p>
                        <p className="text-sm text-muted-foreground">
                          Successful applicants receive mentor feedback, onboarding materials, and project briefings.
                        </p>
                      </div>
                    </li>
                  </ol>

                  <div className="mt-6 rounded-[var(--radius)] bg-secondary p-4 ring-1 ring-border">
                    <div className="flex items-start gap-3">
                      <DiamondPlus className="h-5 w-5 text-success" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="font-semibold">Guaranteed entry stipend</p>
                        <p className="text-sm text-muted-foreground">
                          Qualify and earn a starter stipend on your first accepted project as you begin contributing.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5">
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={onAttemptTest}
                      aria-label="Begin Skilltrainer Test from requirements section"
                    >
                      Start the test
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Middle + Right: Benefits */}
              <div className="col-span-1 lg:col-span-2 min-w-0">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <Feature
                    icon={<DiamondPlus className="h-5 w-5" aria-hidden="true" />}
                    title="Priority project access"
                    description="Get matched first to high-impact learning projects aligned with your strengths and availability."
                  />
                  <Feature
                    icon={<MessagesSquare className="h-5 w-5" aria-hidden="true" />}
                    title="Mentorship and feedback"
                    description="Access 1:1 feedback from senior trainers and program mentors to accelerate your growth."
                  />
                  <Feature
                    icon={<ShieldPlus className="h-5 w-5" aria-hidden="true" />}
                    title="Reliable earning potential"
                    description="Earn per project with transparent scopes and timelines. Scale up as your reputation grows."
                  />
                  <Feature
                    icon={<UsersRound className="h-5 w-5" aria-hidden="true" />}
                    title="A community that elevates"
                    description="Collaborate with top practitioners, share playbooks, and celebrate wins with peers."
                  />
                </div>

                {/* Earning highlight */}
                <div className="mt-5 sm:mt-6 rounded-[var(--radius)] bg-card ring-1 ring-border p-5 sm:p-6">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-sm uppercase tracking-wide text-muted-foreground">Earning highlight</p>
                      <h3 className="mt-1 text-xl sm:text-2xl font-bold tracking-[-0.01em]">
                        Grow your income with consistent, meaningful work
                      </h3>
                      <p className="mt-2 text-sm text-muted-foreground">
                        Trainers earn based on project complexity and performance, with opportunities to increase rates as you build proven impact.
                      </p>
                    </div>
                    <div className="shrink-0 w-full sm:w-auto">
                      <Button
                        size="lg"
                        className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90"
                        onClick={onAttemptTest}
                        aria-label="Attempt the Skilltrainer Test from earning highlight"
                      >
                        Attempt the Skilltrainer Test
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Community perks small list */}
                <div className="mt-5 sm:mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="rounded-[var(--radius)] bg-secondary p-4 ring-1 ring-border">
                    <p className="text-sm font-medium">Portfolio credibility</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Verified trainer badge to showcase your expertise.
                    </p>
                  </div>
                  <div className="rounded-[var(--radius)] bg-secondary p-4 ring-1 ring-border">
                    <p className="text-sm font-medium">Flexible commitments</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Choose projects that fit your schedule and goals.
                    </p>
                  </div>
                  <div className="rounded-[var(--radius)] bg-secondary p-4 ring-1 ring-border">
                    <p className="text-sm font-medium">Learning stipends</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Occasional stipends for upskilling in priority areas.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom note */}
            <div className="mt-8 sm:mt-10 rounded-[var(--radius)] bg-secondary px-5 sm:px-6 py-4 ring-1 ring-border">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2 min-w-0">
                  <ShieldPlus className="h-4 w-4 text-foreground" aria-hidden="true" />
                  <p className="text-sm text-muted-foreground">
                    Admission is competitive and selective. If you resonate with teaching excellence and real-world impact, we’d love to see you apply.
                  </p>
                </div>
                <Button variant="ghost" onClick={onAttemptTest} aria-label="Attempt the Skilltrainer Test from bottom note">
                  Begin now
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}