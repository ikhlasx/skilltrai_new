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

  return (
    <main className="min-h-dvh bg-background text-foreground">
      <Navigation />

      {/* STAP Section - Starting portion */}
      <section className="container pt-0 pb-4 md:pb-8">
        <STAPSection onBook={handleStapBook} />
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}

