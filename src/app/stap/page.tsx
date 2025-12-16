"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import Navigation from "@/components/Navigation";
import STAPSection from "@/components/STAPSection";
import Footer from "@/components/Footer";

export default function STAPPage() {
  const router = useRouter();

  const handleStapBook = React.useCallback(async (format: "online" | "offline") => {
    // Navigate to register page for booking
    router.push("/register");
  }, [router]);

  const handleRegister = React.useCallback(() => {
    router.push("/register");
  }, [router]);

  const handleJoinStap = React.useCallback(() => {
    // Already on STAP page, just scroll to top
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleBecomeTrainer = React.useCallback(() => {
    router.push("/events");
  }, [router]);

  const navItems = React.useMemo(
    () => [
      { label: "About", href: "/about" },
      { label: "Programs", href: "/programs" },
      { label: "Workplace", href: "/#workplace" },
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

      {/* STAP Section - Starting portion */}
      <section className="container pt-0 pb-4 md:pb-8">
        <STAPSection onBook={handleStapBook} />
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}

