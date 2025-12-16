"use client";

import * as React from "react";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import ValueProposition from "@/components/ValueProposition";
import HowItWorksSection from "@/components/HowItWorksSection";
import SocialProofSection from "@/components/SocialProofSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";

type Notice = {
  message: string;
  tone?: "success" | "info" | "warning";
};

export default function Page() {
  const [notice, setNotice] = React.useState<Notice | null>(null);

  const sections = {
    about: React.useRef<HTMLElement | null>(null),
    how: React.useRef<HTMLElement | null>(null),
    social: React.useRef<HTMLElement | null>(null),
    faq: React.useRef<HTMLElement | null>(null),
  };

  const scrollTo = React.useCallback((key: keyof typeof sections) => {
    const el = sections[key].current;
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [sections]);

  const handleRegister = React.useCallback(() => {
    window.location.href = "/register";
  }, []);

  const handleJoinStap = React.useCallback(() => {
    window.location.href = "/stap";
  }, []);

  const handleBecomeTrainer = React.useCallback(() => {
    window.location.href = "/events";
  }, []);


  const handleDiscover = React.useCallback(() => {
    window.location.href = "/stap";
  }, []);

  const handleLearn = React.useCallback(() => {
    window.location.href = "/programs";
  }, []);

  const handleEarn = React.useCallback(() => {
    window.location.href = "/register";
  }, []);

  const handleViewCurriculum = React.useCallback(() => {
    window.location.href = "/programs";
  }, []);

  const handleSocialCta = React.useCallback(() => {
    window.location.href = "/stap";
  }, []);


  const navItems = React.useMemo(
    () => [
      { label: "About", href: "/about" },
      { label: "Programs", href: "/programs" },
      { label: "Workplace", href: "#workplace" },
      { label: "Events", href: "/events" },
    ],
    []
  );

  return (
    <main className="min-h-dvh bg-background text-foreground">
      <Navigation
        navItems={navItems}
        onRegister={handleRegister}
        onJoinStap={handleJoinStap}
        onBecomeTrainer={handleBecomeTrainer}
      />

      {/* Page-level notice banner */}
      {notice && (
        <div
          role="status"
          aria-live="polite"
          className={[
            "sticky top-16 md:top-20 z-40 border-b",
            notice.tone === "success"
              ? "bg-[var(--color-success-soft)]/60 border-[var(--color-success)]/30"
              : notice.tone === "warning"
              ? "bg-yellow-100/70 border-yellow-300/60"
              : "bg-accent/70 border-border/80",
          ].join(" ")}
        >
          <div className="container">
            <div className="flex items-center justify-between gap-3 py-2.5">
              <p className="text-sm">{notice.message}</p>
              <button
                type="button"
                onClick={() => setNotice(null)}
                className="inline-flex items-center rounded-md px-2 py-1 text-xs text-foreground/80 hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-label="Dismiss notification"
              >
                Dismiss
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hero */}
      <section id="about" ref={sections.about} className="container pt-0 pb-4 md:pb-8">
        <HeroSection
          onPrimaryClick={handleJoinStap}
          onSecondaryClick={handleBecomeTrainer}
        />
      </section>

      {/* Value Proposition */}
      <section className="container py-8 md:py-12 lg:py-16">
        <ValueProposition />
      </section>

      {/* How it Works */}
      <section id="how" ref={sections.how} className="container py-8 md:py-12 lg:py-16">
        <HowItWorksSection
          onDiscover={handleDiscover}
          onLearn={handleLearn}
          onEarn={handleEarn}
        />
      </section>

      {/* Social Proof */}
      <section id="social" ref={sections.social} className="container py-8 md:py-12 lg:py-16">
        <SocialProofSection onCtaClick={handleSocialCta} />
      </section>

      {/* FAQs */}
      <section id="faq" ref={sections.faq} className="container py-8 md:py-12 lg:py-16">
        <FAQSection />
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}