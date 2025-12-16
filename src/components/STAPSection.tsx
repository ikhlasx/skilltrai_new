"use client";

import * as React from "react";
import { Map as MapIcon, MessageCircle, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

type Format = "online" | "offline";

export interface STAPSectionProps {
  className?: string;
  title?: string;
  subtitle?: string;
  defaultFormat?: Format;
  onBook?: (format: Format) => Promise<void> | void;
}

const formatOptions: Array<{ key: Format; label: string; detail: string }> = [
  { key: "online", label: "Live Online", detail: "Join from anywhere" },
  { key: "offline", label: "In-Person", detail: "City hubs, limited seats" },
];

export default function STAPSection({
  className,
  title = "Find your passion in a single day",
  subtitle = "A focused, 1‑day Skill-Trait-Aptitude Program (STAP) that helps you discover what energizes you—then turns it into a practical plan you can act on immediately.",
  defaultFormat = "online",
  onBook,
}: STAPSectionProps) {
  const [format, setFormat] = React.useState<Format>(defaultFormat);
  const [loading, setLoading] = React.useState(false);

  async function handleBook() {
    try {
      setLoading(true);
      if (onBook) {
        await onBook(format);
      } else {
        toast.success("STAP slot requested", {
          description: `Format: ${format === "online" ? "Live Online" : "In-Person"}. We'll follow up with available dates.`,
        });
      }
    } catch (e) {
      toast.error("Something went wrong", {
        description: "Please try again or choose a different format.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      aria-labelledby="stap-title"
      className={`px-4 py-16 md:py-32 ${className || ""}`}
    >
      <div className="mx-auto grid max-w-5xl border md:grid-cols-2">
        <div>
          <div className="p-6 sm:p-12">
            <span className="text-muted-foreground flex items-center gap-2">
              <MapIcon className="size-4" />
              STAP Workshop • 1 day • high impact
            </span>

          <h2
            id="stap-title"
              className="mt-8 text-2xl font-semibold"
          >
            {title}
          </h2>

            <p className="mt-4 text-muted-foreground">
            {subtitle}
          </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
            {formatOptions.map((opt) => (
              <button
                type="button"
                key={opt.key}
                onClick={() => setFormat(opt.key)}
                aria-pressed={format === opt.key}
                  className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm transition-colors ${
                  format === opt.key
                    ? "bg-foreground text-primary-foreground border-foreground"
                    : "bg-secondary text-foreground border-border hover:bg-muted"
                  }`}
              >
                <span className="font-medium">{opt.label}</span>
                <span className="text-muted-foreground">{opt.detail}</span>
              </button>
            ))}
          </div>
        </div>
                        </div>

        <div className="overflow-hidden border-t bg-zinc-50 p-6 sm:p-12 md:border-0 md:border-l dark:bg-transparent">
          <div className="relative z-10">
            <span className="text-muted-foreground flex items-center gap-2">
              <MessageCircle className="size-4" />
              What you'll get
            </span>

            <p className="my-8 text-2xl font-semibold">
              Personal STAP Report, Mini Portfolio, and Learning Roadmap.
            </p>

            <div className="flex flex-col gap-4">
              <div className="rounded-[--radius] bg-background border p-4 text-sm">
                <p className="font-medium">Personal STAP Report</p>
                <p className="mt-1 text-muted-foreground">
                  Clear snapshot of your top pathways with next actions.
                </p>
          </div>

              <div className="rounded-[--radius] bg-background border p-4 text-sm">
                <p className="font-medium">Mini Portfolio</p>
                <p className="mt-1 text-muted-foreground">
                  Evidence you can share—small projects and artifacts from the day.
                  </p>
                </div>

              <div className="rounded-[--radius] bg-background border p-4 text-sm">
                <p className="font-medium">Learning Roadmap</p>
                <p className="mt-1 text-muted-foreground">
                  90-day plan with resources aligned to your strengths.
                  </p>
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-full border-y p-12">
          <p className="text-center text-4xl font-semibold lg:text-7xl">1 Day Intensive</p>
        </div>

        <div className="relative col-span-full">
          <div className="absolute z-10 max-w-lg px-6 pr-12 pt-6 md:px-12 md:pt-12">
            <span className="text-muted-foreground flex items-center gap-2">
              <Activity className="size-4" />
              Workshop structure
                </span>

            <p className="my-8 text-2xl font-semibold">
              Morning: Exploration + Stations • Afternoon: Peer Review + Scoring • Wrap: Report + Roadmap
            </p>

              <Button
                type="button"
                onClick={handleBook}
                aria-label="Book your STAP slot"
              className="mt-4 bg-foreground text-primary-foreground hover:opacity-90"
                disabled={loading}
              >
                {loading ? (
                  <span className="relative flex h-5 w-5">
                    <span className="animate-spin absolute inset-0 rounded-full border-2 border-primary-foreground/60 border-t-transparent" />
                  </span>
                ) : null}
                <span className="font-semibold">Book Your STAP Slot</span>
              </Button>
          </div>
        </div>
      </div>
    </section>
  );
}