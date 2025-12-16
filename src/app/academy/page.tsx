"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import Navigation from "@/components/Navigation";
import AcademySection from "@/components/AcademySection";
import SkillsCatalog from "@/components/SkillsCatalog";
import Footer from "@/components/Footer";

export default function AcademyPage() {
  const router = useRouter();

  const handleViewCurriculum = React.useCallback(() => {
    // Scroll to skills section on the same page
    const skillsSection = document.getElementById("skills");
    if (skillsSection) {
      skillsSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleRegister = React.useCallback(() => {
    router.push("/#pricing");
  }, [router]);

  const handleJoinStap = React.useCallback(() => {
    router.push("/#stap");
  }, [router]);

  const handleBecomeTrainer = React.useCallback(() => {
    router.push("/trainers");
  }, [router]);

  const navItems = React.useMemo(
    () => [
      { label: "About", href: "/about" },
      { label: "Academy", href: "/academy" },
      { label: "Workplace", href: "/#workplace" },
      { label: "Trainers", href: "/trainers" },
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

      {/* Academy Section - Starting portion */}
      <section className="container pt-0 pb-4 md:pb-8">
        <AcademySection onViewCurriculum={handleViewCurriculum} />
      </section>

      {/* Skills Catalog */}
      <section id="skills" className="container py-8 md:py-12 lg:py-16">
        <SkillsCatalog />
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}

