"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Calendar,
  Users,
  Award,
  Lightbulb,
  TrendingUp,
  Globe,
  ArrowRight,
  PlayCircle,
  CheckCircle2,
} from "lucide-react";

export default function EventsPage() {
  const router = useRouter();

  const handleRegister = React.useCallback(() => {
    router.push("/register");
  }, [router]);

  const handleJoinStap = React.useCallback(() => {
    router.push("/stap");
  }, [router]);

  const handleBecomeTrainer = React.useCallback(() => {
    router.push("/events");
  }, [router]);

  const handleRegisterEvents = React.useCallback(() => {
    router.push("/register");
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

  const featuredEvent = {
    title: "Skilltrai Live Virtual Learning & Trainer Orientation",
    date: "Upcoming Month | Online",
    description:
      "Join our live virtual session where we introduce Skilltrai's learning ecosystem, trainer pathways, and earning opportunities. Get clarity on how students can transition from learners to certified Skilltrainers.",
  };

  const primaryEvents = [
    {
      id: "skill-discovery-bootcamp",
      title: "Skill Discovery Bootcamp",
      date: "January 22",
      description:
        "A hands-on bootcamp to identify your strengths, interests, and career-ready skills using guided frameworks and mentor feedback.",
      image: "bootcamp",
    },
    {
      id: "ai-freelancing-orientation",
      title: "AI & Freelancing Orientation",
      date: "May 22",
      description:
        "Learn how AI-powered skills can be converted into freelance income and long-term career opportunities.",
      image: "orientation",
    },
    {
      id: "skilltrai-excellence-awards",
      title: "Skilltrai Excellence Awards",
      date: "May 22",
      description:
        "Celebrating outstanding Skilltrainers, student mentors, and community contributors who made real impact.",
      image: "awards",
    },
  ];

  const secondaryEvents = [
    {
      id: "product-innovation-meetup",
      title: "Product & Innovation Meetup",
      date: "June 15",
      description:
        "A focused meetup on building real-world AI and tech products with industry-style thinking.",
      image: "meetup",
    },
    {
      id: "trainer-community-roundtable",
      title: "Trainer Community Roundtable",
      date: "August 10",
      description:
        "An exclusive discussion for certified Skilltrainers on teaching methods, freelancing growth, and scaling income.",
      image: "roundtable",
    },
    {
      id: "sustainable-tech-expo",
      title: "Sustainable Tech & AI Expo",
      date: "October 6",
      description:
        "Explore how AI, automation, and emerging technologies are shaping sustainable businesses and careers.",
      image: "expo",
    },
  ];

  return (
    <main className="min-h-dvh bg-background text-foreground">
      <Navigation
        navItems={navItems}
        onRegister={handleRegister}
        onJoinStap={handleJoinStap}
        onBecomeTrainer={handleBecomeTrainer}
      />

      {/* Hero Section */}
      <section className="container py-12 md:py-16 lg:py-20">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
            Skilltrai <span className="text-purple-600">Events & Community Updates</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Stay updated with workshops, bootcamps, competitions, and community events designed to help students discover skills, build expertise, and grow into AI-first freelancers and trainers.
          </p>
        </div>
      </section>

      {/* Featured Event Section */}
      <section className="container py-8 md:py-12 lg:py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="relative aspect-video rounded-lg overflow-hidden bg-gradient-to-br from-purple-100 to-pink-100 order-2 md:order-1">
              <div className="absolute inset-0 flex items-center justify-center">
                <PlayCircle className="w-24 h-24 text-purple-400 opacity-50" />
              </div>
            </div>
            <div className="space-y-6 order-1 md:order-2">
              <div>
                <Badge className="mb-4 bg-purple-600 text-white">
                  Featured Event
                </Badge>
                <div className="text-sm font-medium text-purple-600 mb-2">
                  {featuredEvent.date}
                </div>
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tight mb-4">
                  {featuredEvent.title}
                </h2>
              </div>
              <p className="text-base md:text-lg text-foreground/90 leading-relaxed">
                {featuredEvent.description}
              </p>
              <Button
                size="lg"
                className="bg-white border-2 border-purple-600 text-purple-600 hover:bg-purple-50 font-semibold"
              >
                Read More <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Primary Events Grid */}
      <section className="container py-8 md:py-12 lg:py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {primaryEvents.map((event) => (
              <div
                key={event.id}
                className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300"
              >
                <div className="h-48 bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center relative">
                  {event.id === "skill-discovery-bootcamp" && (
                    <Lightbulb className="w-16 h-16 text-purple-400 opacity-50" />
                  )}
                  {event.id === "ai-freelancing-orientation" && (
                    <TrendingUp className="w-16 h-16 text-purple-400 opacity-50" />
                  )}
                  {event.id === "skilltrai-excellence-awards" && (
                    <Award className="w-16 h-16 text-purple-400 opacity-50" />
                  )}
                </div>
                <div className="p-6 space-y-3">
                  <div className="text-sm font-medium text-purple-600">
                    {event.date}
                  </div>
                  <h3 className="text-xl font-bold text-foreground">
                    {event.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {event.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Secondary Events Grid */}
      <section className="container py-8 md:py-12 lg:py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {secondaryEvents.map((event) => (
              <div
                key={event.id}
                className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300"
              >
                <div className="h-48 bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center relative">
                  {event.id === "product-innovation-meetup" && (
                    <Lightbulb className="w-16 h-16 text-blue-400 opacity-50" />
                  )}
                  {event.id === "trainer-community-roundtable" && (
                    <Users className="w-16 h-16 text-blue-400 opacity-50" />
                  )}
                  {event.id === "sustainable-tech-expo" && (
                    <Globe className="w-16 h-16 text-blue-400 opacity-50" />
                  )}
                </div>
                <div className="p-6 space-y-3">
                  <div className="text-sm font-medium text-purple-600">
                    {event.date}
                  </div>
                  <h3 className="text-xl font-bold text-foreground">
                    {event.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {event.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Learning Emphasis Section */}
      <section className="container py-12 md:py-16 lg:py-20 bg-card rounded-lg">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tight mb-6">
            Beyond Lectures: <span className="text-purple-600">Interactive Learning</span>
          </h2>
          <p className="text-base md:text-lg text-foreground/90 leading-relaxed">
            Skilltrai events are designed to go beyond lectures. Each session focuses on interaction, application, and community growth, ensuring students gain clarity, confidence, and career direction.
          </p>
          <div className="grid md:grid-cols-3 gap-6 mt-10">
            <div className="space-y-3">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-semibold">Interactive Sessions</h3>
              <p className="text-sm text-muted-foreground">
                Engage with mentors and peers in real-time discussions
              </p>
            </div>
            <div className="space-y-3">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-semibold">Practical Application</h3>
              <p className="text-sm text-muted-foreground">
                Apply skills through hands-on projects and real-world scenarios
              </p>
            </div>
            <div className="space-y-3">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-semibold">Community Growth</h3>
              <p className="text-sm text-muted-foreground">
                Build connections that support your learning and career journey
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call-to-Action Banner */}
      <section className="container py-12 md:py-16 lg:py-20">
        <div className="max-w-6xl mx-auto">
          <div className="bg-gradient-to-r from-purple-600 to-purple-800 rounded-2xl p-8 md:p-12 text-center text-white relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4">
                Ready to Join the Skilltrai Community?
              </h2>
              <p className="text-lg md:text-xl mb-8 text-purple-100">
                Participate in events, learn from mentors, and begin your journey toward becoming a skilled freelancer or trainer.
              </p>
              <Button
                onClick={handleRegisterEvents}
                size="lg"
                className="bg-white text-purple-600 hover:bg-purple-50 font-semibold"
              >
                Register for Events
              </Button>
            </div>
            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

