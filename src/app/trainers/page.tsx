"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Navigation from "@/components/Navigation";
import TrainersSection from "@/components/TrainersSection";
import Footer from "@/components/Footer";

export default function TrainersPage() {
  const router = useRouter();

  const handleAttemptTrainerTest = React.useCallback(() => {
    // Navigate to pricing page or handle test attempt
    router.push("/#pricing");
  }, [router]);

  const handleRegister = React.useCallback(() => {
    router.push("/#pricing");
  }, [router]);

  const handleJoinStap = React.useCallback(() => {
    router.push("/#stap");
  }, [router]);

  const handleBecomeTrainer = React.useCallback(() => {
    // Already on trainers page, just scroll to top
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const navItems = React.useMemo(
    () => [
      { label: "About", href: "/about" },
      { label: "Programs", href: "/programs" },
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

      {/* Trainers Section - Starting portion */}
      <section className="container pt-0 pb-4 md:pb-8">
        <TrainersSection onAttemptTest={handleAttemptTrainerTest} />
      </section>

      {/* Trainers Gallery */}
      <section className="container py-8 md:py-12 lg:py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">Our Expert Trainers</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Meet the skilled professionals who guide and mentor our students on their learning journey.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {[
              { name: "Ikhlas", image: "/ikhlas.jpg" },
              { name: "Akshay", image: "/akshay.jpg" },
              { name: "Fuad", image: "/fuad.jpg" },
              { name: "Afnan", image: "/afnan.jpg" },
              { name: "Ajvad", image: "/ajvad.jpg" },
              { name: "Hanoon", image: "/hanoon.jpg" },
              { name: "Shareef", image: "/shareef.jpg" },
              { name: "Jasim", image: "/jasim.jpg" },
            ].map((trainer, index) => (
              <div
                key={trainer.name}
                className="trainer-card group relative bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
                style={{
                  animation: `fadeIn 0.4s ease-out ${index * 0.1}s forwards`,
                  opacity: 0,
                }}
              >
                <div className="relative aspect-square overflow-hidden">
                  <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-105">
                    <Image
                      src={trainer.image}
                      alt={trainer.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 25vw"
                    />
                  </div>
                </div>
                <div className="p-4 text-center">
                  <h3 className="font-semibold text-gray-900">{trainer.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">Expert Trainer</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}

