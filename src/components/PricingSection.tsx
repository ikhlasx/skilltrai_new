"use client"

import * as React from "react"
import { CircleDollarSign, DiamondPercent, Presentation, WalletMinimal, CreditCard, TicketPercent, ReceiptEuro, IdCard } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

type PricingValues = {
  stap?: string
  academy?: {
    level1?: string
    level2?: string
    level3?: string
    paymentPlanNote?: string
  }
  skilltrainer?: string
}

export interface PricingSectionProps {
  className?: string
  style?: React.CSSProperties
  onRegister?: () => void
  onAdvisorContact?: () => void
  pricing?: PricingValues
}

function cx(...cls: Array<string | undefined | false>) {
  return cls.filter(Boolean).join(" ")
}

const defaultPricing: Required<PricingValues> = {
  stap: "USD 49",
  academy: {
    level1: "USD 99",
    level2: "USD 149",
    level3: "USD 199",
    paymentPlanNote: "Monthly plans available from USD 29/month"
  },
  skilltrainer: "USD 129"
}

export default function PricingSection({
  className,
  style,
  onRegister,
  onAdvisorContact,
  pricing
}: PricingSectionProps) {
  const prices = {
    stap: pricing?.stap ?? defaultPricing.stap,
    academy: {
      level1: pricing?.academy?.level1 ?? defaultPricing.academy.level1,
      level2: pricing?.academy?.level2 ?? defaultPricing.academy.level2,
      level3: pricing?.academy?.level3 ?? defaultPricing.academy.level3,
      paymentPlanNote: pricing?.academy?.paymentPlanNote ?? defaultPricing.academy.paymentPlanNote
    },
    skilltrainer: pricing?.skilltrainer ?? defaultPricing.skilltrainer
  }

  const handleRegister = () => {
    if (onRegister) return onRegister()
    toast.success("Registration flow coming up next", {
      description: "We’ll guide you through account setup and payment securely."
    })
  }

  const handleAdvisor = () => {
    if (onAdvisorContact) return onAdvisorContact()
    toast.info("Advisor contact", {
      description: "Choose WhatsApp or Phone below to talk with our team."
    })
  }

  return (
    <section
      className={cx(
        "w-full max-w-full rounded-[var(--radius)] bg-card p-4 sm:p-6 md:p-8 shadow-sm border border-border",
        className
      )}
      style={style}
      aria-labelledby="pricing-title"
    >
      <header className="w-full max-w-full space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1">
          <DiamondPercent className="h-4 w-4 text-foreground" aria-hidden="true" />
          <span className="text-xs font-medium text-foreground">Transparent & student-friendly</span>
        </div>
        <h2
          id="pricing-title"
          className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight"
        >
          Simple, transparent pricing
        </h2>
        <p className="max-w-2xl text-sm sm:text-base text-muted-foreground">
          Choose the pathway that fits you. No hidden fees. Flexible plans available for students.
        </p>

        <div className="flex flex-wrap gap-3 pt-2">
          <Button
            onClick={handleRegister}
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground hover:opacity-90"
            aria-label="Register now"
          >
            <CircleDollarSign className="h-4 w-4" aria-hidden="true" />
            Register Now
          </Button>
          <div className="inline-flex items-center gap-3">
            <Button
              variant="outline"
              onClick={handleAdvisor}
              className="inline-flex items-center gap-2"
              aria-label="Talk to an advisor"
            >
              <WalletMinimal className="h-4 w-4" aria-hidden="true" />
              Talk to an Advisor
            </Button>
            <div className="inline-flex gap-2">
              <a
                href="https://wa.me/15551234567"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium underline underline-offset-4 hover:opacity-80"
                aria-label="Chat with an advisor on WhatsApp"
              >
                WhatsApp
              </a>
              <span aria-hidden="true" className="text-muted-foreground">•</span>
              <a
                href="tel:+15551234567"
                className="text-sm font-medium underline underline-offset-4 hover:opacity-80"
                aria-label="Call an advisor by phone"
              >
                Phone
              </a>
            </div>
          </div>
        </div>
      </header>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3">
        {/* STAP */}
        <Card className="flex flex-col border-border rounded-[var(--radius)] hover:shadow-md transition-shadow">
          <CardHeader className="space-y-1">
            <div className="flex items-center gap-2">
              <Presentation className="h-5 w-5" aria-hidden="true" />
              <CardTitle className="text-lg sm:text-xl">STAP</CardTitle>
            </div>
            <CardDescription className="text-sm">
              1-day skills assessment to benchmark your strengths.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-semibold tracking-tight">{prices.stap}</span>
              <span className="text-muted-foreground text-sm">one-time</span>
            </div>
            <ul className="space-y-2 text-sm text-foreground">
              <li className="flex gap-2">
                <IdCard className="mt-0.5 h-4 w-4 text-muted-foreground" aria-hidden="true" />
                Verified report and role-fit guidance
              </li>
              <li className="flex gap-2">
                <ReceiptEuro className="mt-0.5 h-4 w-4 text-muted-foreground" aria-hidden="true" />
                No hidden charges or add-ons
              </li>
              <li className="flex gap-2">
                <TicketPercent className="mt-0.5 h-4 w-4 text-muted-foreground" aria-hidden="true" />
                Student discounts where applicable
              </li>
            </ul>
          </CardContent>
          <CardFooter className="mt-auto">
            <Button
              className="w-full"
              onClick={handleRegister}
              aria-label="Register for STAP"
            >
              Get Assessed
            </Button>
          </CardFooter>
        </Card>

        {/* Academy */}
        <Card className="relative flex flex-col border-border rounded-[var(--radius)] ring-1 ring-brand/0 hover:shadow-md hover:ring-1 hover:ring-brand/20 transition-all">
          <div className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1">
            <CreditCard className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="text-[11px] font-semibold tracking-wide">Payment Plans</span>
          </div>
          <CardHeader className="space-y-1">
            <div className="flex items-center gap-2">
              <DiamondPercent className="h-5 w-5" aria-hidden="true" />
              <CardTitle className="text-lg sm:text-xl">Academy</CardTitle>
            </div>
            <CardDescription className="text-sm">
              Level-based fees with flexible monthly options.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-muted-foreground">Level 1</span>
                <span className="text-sm font-semibold">{prices.academy.level1}</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-muted-foreground">Level 2</span>
                <span className="text-sm font-semibold">{prices.academy.level2}</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-muted-foreground">Level 3</span>
                <span className="text-sm font-semibold">{prices.academy.level3}</span>
              </div>
            </div>

            <div className="rounded-md bg-accent px-3 py-2">
              <p className="text-xs text-foreground">
                {prices.academy.paymentPlanNote}
              </p>
            </div>

            <ul className="space-y-2 text-sm text-foreground">
              <li className="flex gap-2">
                <WalletMinimal className="mt-0.5 h-4 w-4 text-muted-foreground" aria-hidden="true" />
                Pay in full or spread over time
              </li>
              <li className="flex gap-2">
                <TicketPercent className="mt-0.5 h-4 w-4 text-muted-foreground" aria-hidden="true" />
                Student-friendly affordability
              </li>
              <li className="flex gap-2">
                <Presentation className="mt-0.5 h-4 w-4 text-muted-foreground" aria-hidden="true" />
                Project-based learning and mentorship
              </li>
            </ul>
          </CardContent>
          <CardFooter className="mt-auto">
            <Button
              className="w-full"
              onClick={handleRegister}
              aria-label="Register for Academy"
            >
              Join Academy
            </Button>
          </CardFooter>
        </Card>

        {/* Skilltrainer Path */}
        <Card className="flex flex-col border-border rounded-[var(--radius)] hover:shadow-md transition-shadow">
          <CardHeader className="space-y-1">
            <div className="flex items-center gap-2">
              <ReceiptEuro className="h-5 w-5" aria-hidden="true" />
              <CardTitle className="text-lg sm:text-xl">Skilltrainer Path</CardTitle>
            </div>
            <CardDescription className="text-sm">
              Assessment + onboarding to your earning pathway.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-semibold tracking-tight">{prices.skilltrainer}</span>
              <span className="text-muted-foreground text-sm">bundle</span>
            </div>
            <ul className="space-y-2 text-sm text-foreground">
              <li className="flex gap-2">
                <Presentation className="mt-0.5 h-4 w-4 text-muted-foreground" aria-hidden="true" />
                STAP assessment included
              </li>
              <li className="flex gap-2">
                <IdCard className="mt-0.5 h-4 w-4 text-muted-foreground" aria-hidden="true" />
                Personalized onboarding plan
              </li>
              <li className="flex gap-2">
                <TicketPercent className="mt-0.5 h-4 w-4 text-muted-foreground" aria-hidden="true" />
                Savings vs buying separately
              </li>
            </ul>
          </CardContent>
          <CardFooter className="mt-auto">
            <Button
              className="w-full"
              onClick={handleRegister}
              aria-label="Register for Skilltrainer Path"
            >
              Start Path
            </Button>
          </CardFooter>
        </Card>
      </div>

      <footer className="mt-8 rounded-[var(--radius)] border border-dashed border-border p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            Prices shown are examples. Local taxes and currency conversion may apply at checkout.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://wa.me/15551234567"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold underline underline-offset-4 hover:opacity-80"
              aria-label="Contact advisor via WhatsApp"
            >
              Message on WhatsApp
            </a>
            <span aria-hidden="true" className="text-muted-foreground">•</span>
            <a
              href="tel:+15551234567"
              className="text-sm font-semibold underline underline-offset-4 hover:opacity-80"
              aria-label="Call advisor"
            >
              Call +1 (555) 123-4567
            </a>
          </div>
        </div>
      </footer>
    </section>
  )
}