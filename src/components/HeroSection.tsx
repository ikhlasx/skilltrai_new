"use client"

import * as React from "react"
import { useEffect, useMemo, useState } from "react"
import { motion } from "framer-motion"
import { MoveRight, PhoneCall } from "lucide-react"
import { Button } from "@/components/ui/button"
import { GridPattern } from "@/components/ui/grid-pattern"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

export interface HeroSectionProps {
  className?: string
  onPrimaryClick?: () => void
  onSecondaryClick?: () => void
}

export default function HeroSection({
  className,
  onPrimaryClick,
  onSecondaryClick,
}: HeroSectionProps) {
  const [titleNumber, setTitleNumber] = useState(0)

  const titles = useMemo(
    () => ["freelancers", "skilled trainers"],
    []
  )

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (titleNumber === titles.length - 1) {
        setTitleNumber(0)
      } else {
        setTitleNumber(titleNumber + 1)
      }
    }, 2000)
    return () => clearTimeout(timeoutId)
  }, [titleNumber, titles])

  const handleJoin = React.useCallback(() => {
    if (onPrimaryClick) return onPrimaryClick()
    toast("Welcome to STAP", {
      description: "You're one step closer to earning while you learn.",
    })
  }, [onPrimaryClick])

  const handleTrainer = React.useCallback(() => {
    if (onSecondaryClick) return onSecondaryClick()
    toast("Apply as a Skilltrainer", {
      description: "Help learners grow and earn by mentoring real projects.",
    })
  }, [onSecondaryClick])

  return (
    <section
      className={cn(
        "w-full bg-background",
        "rounded-[--radius] relative overflow-hidden",
        className
      )}
      role="region"
      aria-labelledby="hero-heading"
    >
      {/* Purple gradient overlay at the bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-purple-500/20 via-purple-400/10 to-transparent pointer-events-none z-0" />
      
      {/* White gradient above purple gradient for smooth transition */}
      <div className="absolute bottom-0 left-0 right-0 h-1/4 bg-gradient-to-t from-background via-background/80 to-transparent pointer-events-none z-0" />
      
      {/* GridPattern - behind content but above background */}
      <div className="absolute inset-0 z-[1] pointer-events-none">
        <div className="container mx-auto h-full">
          <div className="relative h-full flex items-center justify-center">
            <GridPattern
              strokeDasharray="4 4"
              className="opacity-100"
            />
          </div>
        </div>
      </div>
      
      <div className="w-full relative z-10">
        <div className="container mx-auto">
          <div className="relative flex gap-8 py-12 md:py-16 lg:py-24 items-center justify-center flex-col">
            <div>
              <div className="inline-flex items-center rounded-full bg-gray-800 px-1 py-1">
                <div className="rounded-full bg-purple-400 px-3 py-1">
                  <span className="text-sm font-medium text-purple-1000">New</span>
                </div>
                <span className="px-4 text-sm font-medium text-gray-200">
                  Registrations are now open!
                </span>
              </div>
            </div>

            <div className="flex gap-4 flex-col">
              <h1
                id="hero-heading"
                className="text-5xl md:text-7xl max-w-2xl tracking-tighter text-center font-regular"
              >
                <span className="text-foreground">Train & Build AI First</span>
                <span className="relative flex w-full justify-center overflow-hidden text-center md:pb-4 md:pt-1">
                  &nbsp;
                  {titles.map((title, index) => (
                    <motion.span
                      key={index}
                      className="absolute font-semibold"
                      initial={{ opacity: 0, y: "-100" }}
                      transition={{ type: "spring", stiffness: 50 }}
                      animate={
                        titleNumber === index
                          ? {
                              y: 0,
                              opacity: 1,
                            }
                          : {
                              y: titleNumber > index ? -150 : 150,
                              opacity: 0,
                            }
                      }
                    >
                      {title}
                    </motion.span>
                  ))}
                </span>
              </h1>

              <p className="text-lg md:text-xl leading-relaxed tracking-tight text-muted-foreground max-w-2xl text-center">
                We cultivate 21st-century technology skills among youth and guide 
                them to become expert freelancers and professional trainers, empowering
                them to learn, earn, and lead in an AI-first future.
              </p>
            </div>

            <div className="flex flex-row gap-3">
              <Button
                size="lg"
                className="gap-4"
                variant="outline"
                onClick={handleTrainer}
              >
                Become a Trainer <PhoneCall className="w-4 h-4" />
              </Button>
              <Button
                size="lg"
                className="gap-4"
                onClick={handleJoin}
              >
                Find your passion <MoveRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}