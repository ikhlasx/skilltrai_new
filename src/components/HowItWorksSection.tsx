"use client"

import * as React from "react"
import { useEffect, useRef, useState } from "react"
import {
  useMotionValueEvent,
  useScroll,
  useTransform,
  motion,
} from "framer-motion"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ArrowUpRight, Search, GraduationCap, Briefcase, Users } from "lucide-react"

export interface HowItWorksSectionProps {
  className?: string
  style?: React.CSSProperties
  onDiscover?: () => void
  onLearn?: () => void
  onEarn?: () => void
  discoverCtaLabel?: string
  learnCtaLabel?: string
  earnCtaLabel?: string
}

type Step = {
  id: number
  title: string
  description: string
  onAction?: () => void
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>
  items?: string[]
  image?: string
  ctaLabel?: string
}

export default function HowItWorksSection({
  className,
  style,
  onDiscover,
  onLearn,
  onEarn,
  discoverCtaLabel = "Explore STAP",
  learnCtaLabel = "Start Learning",
  earnCtaLabel = "Begin Earning",
}: HowItWorksSectionProps) {
  const ref = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [height, setHeight] = useState(0)

  const steps: Step[] = [
    {
      id: 1,
      title: "Discover your skills",
      description:
        "Find your strengths through our Skill Discovery assessment. We identify what you're naturally good at and map it to the right tech field.",
      onAction: onDiscover,
      icon: Search,
      items: [
        "Personalized skills snapshot",
        "Market-aligned role suggestions",
        "Tailored next-step actions",
        "Adaptive question flow",
        "Role-fit matching",
      ],
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&auto=format&fit=crop&w=1200",
      ctaLabel: discoverCtaLabel,
    },
    {
      id: 2,
      title: "Start your personalized training",
      description:
        "Begin your journey with structured, mentor-guided learning in 21st-century technologies like AI, Data, UI/UX, Video Editing, Robotics, and more.",
      onAction: onLearn,
      icon: GraduationCap,
      items: [
        "Portfolio-worthy projects",
        "Confident client communication",
        "Operational playbooks",
        "Mentor reviews",
        "Practical templates",
        "Community support",
      ],
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&auto=format&fit=crop&w=1200",
      ctaLabel: learnCtaLabel,
    },
    {
      id: 3,
      title: "Build real projects",
      description:
        "Work on practical, real-world tasks that prepare you for freelancing and training roles. Every project you complete adds directly to your portfolio.",
      onAction: onLearn,
      icon: Briefcase,
      items: [
        "Hands-on project experience",
        "Real client briefs",
        "Portfolio development",
        "Peer collaboration",
        "Industry-standard workflows",
      ],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&auto=format&fit=crop&w=1200",
      ctaLabel: learnCtaLabel,
    },
    {
      id: 4,
      title: "Become a trainer & start earning",
      description:
        "After completing training, step into the Skilltrainer Community. Teach, freelance, and earn while you study—starting from ₹5,000 and growing up to ₹15,000+/month.",
      onAction: onEarn,
      icon: Users,
      items: [
        "Curated client opportunities",
        "Trainer onboarding track",
        "Compensation frameworks",
        "Proposal guidance",
        "Deal room access",
        "Quality standards",
      ],
      image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&auto=format&fit=crop&w=1200",
      ctaLabel: earnCtaLabel,
    },
  ]

  useEffect(() => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect()
      setHeight(rect.height)
    }
  }, [ref])

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 10%", "end 50%"],
  })

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height])
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1])

  return (
    <section
      className={cn(
        "w-full bg-background dark:bg-neutral-950 font-sans md:px-10",
        className
      )}
      style={style}
      aria-labelledby="how-it-works-heading"
      ref={containerRef}
    >
      <div className="max-w-7xl mx-auto py-20 px-4 md:px-8 lg:px-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-3 py-1 text-sm font-medium text-white mb-4">
            <span className="leading-none">Simple process</span>
          </div>
          <h2
            id="how-it-works-heading"
            className="text-lg md:text-4xl mb-4 text-black dark:text-white max-w-4xl"
          >
            <span className="text-foreground">How it</span>{" "}
            <span className="text-muted-foreground">works</span>
          </h2>
        </div>
      </div>

      <div ref={ref} className="relative max-w-7xl mx-auto pb-20">
        {steps.map((step, index) => {
          const Icon = step.icon

          return (
            <div
              key={step.id}
              className="flex justify-start pt-10 md:pt-40 md:gap-10"
            >
              {/* Sticky timeline column */}
              <div className="sticky flex flex-col md:flex-row z-40 items-center top-40 self-start max-w-xs lg:max-w-sm md:w-full">
                <div className="h-10 absolute left-3 md:left-3 w-10 rounded-full bg-background dark:bg-black flex items-center justify-center">
                  <div className="h-4 w-4 rounded-full bg-neutral-200 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 p-2 flex items-center justify-center">
                    <Icon className="h-3 w-3 text-neutral-600 dark:text-neutral-400" />
                  </div>
                </div>
                <h3 className="hidden md:block text-xl md:pl-20 md:text-5xl font-bold text-neutral-500 dark:text-neutral-500">
                  {step.title}
                </h3>
              </div>

              {/* Content column */}
              <div className="relative pl-20 pr-4 md:pl-4 w-full">
                <h3 className="md:hidden block text-2xl mb-4 text-left font-bold text-neutral-500 dark:text-neutral-500">
                  {step.title}
                </h3>

                <article className="flex flex-col rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-black p-6 transition-all duration-300 hover:shadow-lg">
                  {step.image && (
                    <img
                      src={step.image}
                      alt={`${step.title} visual`}
                      className="mb-4 w-full h-72 rounded-lg object-cover"
                      loading="lazy"
                    />
                  )}

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <p className="text-sm md:text-base leading-relaxed text-muted-foreground">
                        {step.description}
                      </p>
                    </div>

                    {step.items && step.items.length > 0 && (
                      <div className="rounded-lg border border-gray-200 dark:border-gray-800 bg-background dark:bg-neutral-900 p-4">
                        <ul className="space-y-2">
                          {step.items.map((item, itemIndex) => (
                            <li
                              key={itemIndex}
                              className="flex items-start gap-2 text-sm text-muted-foreground"
                            >
                              <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary/60 flex-shrink-0" />
                              <span className="leading-relaxed">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {step.ctaLabel && step.onAction && (
                      <div className="flex justify-end pt-2">
                        <Button
                          variant="default"
                          size="sm"
                          className="group hover:bg-primary hover:text-primary-foreground font-normal transition-all duration-200"
                          onClick={step.onAction}
                        >
                          {step.ctaLabel}
                          <ArrowUpRight className="ml-1.5 h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Button>
                      </div>
                    )}
                  </div>
                </article>
              </div>
            </div>
          )
        })}

        {/* Animated timeline line */}
        <div
          style={{
            height: height + "px",
          }}
          className="absolute md:left-8 left-8 top-0 overflow-hidden w-[2px] bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent from-[0%] via-neutral-200 dark:via-neutral-700 to-transparent to-[99%] [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)]"
        >
          <motion.div
            style={{
              height: heightTransform,
              opacity: opacityTransform,
            }}
            className="absolute inset-x-0 top-0 w-[2px] bg-gradient-to-t from-purple-500 via-blue-500 to-transparent from-[0%] via-[10%] rounded-full"
          />
        </div>
      </div>
    </section>
  )
}