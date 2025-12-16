"use client"

import Link from "next/link"
import { useMemo } from "react"
import type { ComponentProps, ReactNode } from "react"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { LucideIcon } from "lucide-react"
import {
  Code,
  LayoutGrid,
  MonitorSmartphone,
  Columns3,
  MonitorPlay,
  SquarePilcrow,
} from "lucide-react"
import { cn } from "@/lib/utils"

type Skill = {
  id: string
  title: string
  slug: string
  intro: string
  areas: string[]
  icon: LucideIcon
}

export type SkillsCatalogProps = {
  className?: string
  title?: ReactNode
  description?: ReactNode
  skills?: Skill[]
  onBrowseAllHref?: string
} & ComponentProps<"section">

const defaultSkills: Skill[] = [
  {
    id: "ai-tech-robotics",
    title: "AI Technologies & Robotics",
    slug: "ai-technologies-robotics",
    intro:
      "Build intelligent systems and automate the world with practical AI and hands-on robotics.",
    areas: ["Machine Learning basics", "Python for AI", "Robotics kits & sensors", "Computer Vision"],
    icon: Code,
  },
  {
    id: "data-analytics",
    title: "Data Analytics",
    slug: "data-analytics",
    intro:
      "Turn raw data into decisions using modern analytics tools and storytelling with insights.",
    areas: ["Excel & Google Sheets", "SQL queries", "Data visualization", "Intro to statistics"],
    icon: LayoutGrid,
  },
  {
    id: "ui-ux-design",
    title: "UI/UX & Design",
    slug: "ui-ux-design",
    intro:
      "Design intuitive interfaces and delightful experiences with a user-first mindset.",
    areas: ["Design fundamentals", "Wireframes & prototypes", "Design systems", "Accessibility basics"],
    icon: MonitorSmartphone,
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    slug: "digital-marketing",
    intro:
      "Grow brands online with SEO, social media, and performance-focused campaigns.",
    areas: ["SEO & keywords", "Social media strategy", "Paid ads basics", "Analytics & funnels"],
    icon: Columns3,
  },
  {
    id: "video-editing",
    title: "Video Editing",
    slug: "video-editing",
    intro:
      "Create compelling videos from storyboard to polished edits that capture attention.",
    areas: ["Editing workflows", "Motion graphics", "Sound & color", "Short-form content"],
    icon: MonitorPlay,
  },
  {
    id: "content-writing",
    title: "Content Writing",
    slug: "content-writing",
    intro:
      "Write clear, engaging copy for blogs, websites, and campaigns that converts.",
    areas: ["Content strategy", "Copywriting essentials", "Research & outlines", "SEO writing"],
    icon: SquarePilcrow,
  },
]

export default function SkillsCatalog({
  className,
  title,
  description,
  skills,
  onBrowseAllHref = "/skills",
  ...props
}: SkillsCatalogProps) {
  const items = useMemo(() => skills ?? defaultSkills, [skills])

  return (
    <section
      aria-labelledby="skills-catalog-heading"
      className={cn("w-full bg-background", className)}
      itemScope
      itemType="https://schema.org/ItemList"
      {...props}
    >
      <div className="w-full max-w-6xl mx-auto">
        <header className="mb-8 sm:mb-10">
          <h2
            id="skills-catalog-heading"
            className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight"
            itemProp="name"
          >
            {title ?? "Explore In‑Demand Skills"}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-muted-foreground max-w-3xl">
            {description ??
              "Discover practical skill paths designed for students. Learn the fundamentals, build real projects, and get career‑ready."}
          </p>
        </header>

        <ul
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
          itemProp="itemListElement"
        >
          {items.map((skill, index) => (
            <li
              key={skill.id}
              className="min-w-0"
              itemScope
              itemProp="itemListElement"
              itemType="https://schema.org/ListItem"
            >
              <meta itemProp="position" content={String(index + 1)} />
              <Card
                asChild
                className={cn(
                  "bg-card border-border rounded-[var(--radius)] h-full transition-all",
                  "hover:shadow-sm hover:-translate-y-0.5",
                  "focus-within:shadow-sm"
                )}
              >
                <article
                  aria-labelledby={`${skill.id}-title`}
                  itemScope
                  itemProp="item"
                  itemType="https://schema.org/Thing"
                >
                  <CardHeader className="flex flex-row items-start gap-4">
                    <span
                      aria-hidden="true"
                      className="inline-flex size-11 items-center justify-center rounded-xl bg-accent text-foreground ring-1 ring-border shrink-0"
                    >
                      <skill.icon className="size-5" />
                    </span>
                    <div className="min-w-0">
                      <CardTitle
                        id={`${skill.id}-title`}
                        className="text-base sm:text-lg md:text-xl truncate"
                        itemProp="name"
                      >
                        {skill.title}
                      </CardTitle>
                      <CardDescription className="mt-1 break-words" itemProp="description">
                        {skill.intro}
                      </CardDescription>
                    </div>
                  </CardHeader>

                  <CardContent className="pt-0">
                    <div className="mt-2">
                      <p className="text-xs uppercase tracking-wide text-muted-foreground mb-2">
                        Key learning areas
                      </p>
                      <ul className="space-y-1.5">
                        {skill.areas.map((area) => (
                          <li
                            key={area}
                            className="flex items-start gap-2 text-sm text-foreground"
                          >
                            <span
                              aria-hidden
                              className="mt-1 size-1.5 rounded-full bg-foreground/70"
                            />
                            <span className="min-w-0 break-words">{area}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>

                  <CardFooter className="mt-auto">
                    <Button asChild className="w-full sm:w-auto">
                      <Link
                        href={`/skills/${skill.slug}`}
                        aria-label={`Learn more about ${skill.title}`}
                      >
                        Learn more
                      </Link>
                    </Button>
                  </CardFooter>
                </article>
              </Card>
            </li>
          ))}
        </ul>

        <div className="mt-8 sm:mt-10">
          <Button asChild variant="secondary" className="w-full sm:w-auto">
            <Link href={onBrowseAllHref} aria-label="Browse all skills on Skilltrai">
              Browse All Skills
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}