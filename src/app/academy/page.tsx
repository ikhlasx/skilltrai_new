"use client";

import * as React from "react";
import Navigation from "@/components/Navigation";
import AcademySection from "@/components/AcademySection";
import SkillsCatalog from "@/components/SkillsCatalog";
import Footer from "@/components/Footer";

export default function AcademyPage() {
  const handleViewCurriculum = React.useCallback(() => {
    // Scroll to skills section on the same page
    const skillsSection = document.getElementById("skills");
    if (skillsSection) {
      skillsSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <main className="min-h-dvh bg-background text-foreground">
      <Navigation />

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

