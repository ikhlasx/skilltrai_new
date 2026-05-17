"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Brain,
  BarChart3,
  TrendingUp,
  Palette,
  Video,
  Bot,
  Users,
  BookOpen,
  GraduationCap,
  Calendar,
  CheckCircle2,
  ArrowRight,
  PlayCircle,
  Award,
  Target,
} from "lucide-react";

export default function ProgramsPage() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = React.useState("all");

  const handleRegister = React.useCallback(() => {
    router.push("/register");
  }, [router]);

  const handleJoinStap = React.useCallback(() => {
    router.push("/stap");
  }, [router]);

  const handleBecomeTrainer = React.useCallback(() => {
    router.push("/events");
  }, [router]);

  const handleApplyPrograms = React.useCallback(() => {
    router.push("/register");
  }, [router]);

  const navItems = React.useMemo(
    () => [
      { label: "About", href: "/about" },
      { label: "Programs", href: "/programs" },
      { label: "Careers", href: "/careers" },
      { label: "Events", href: "/events" },
    ],
    []
  );

  const categories = [
    { id: "all", label: "All Programs" },
    { id: "skill-discovery", label: "Skill Discovery Programs" },
    { id: "freelance", label: "Freelance Programs" },
    { id: "ai-tech", label: "AI & Tech Programs" },
    { id: "trainer-pathway", label: "Trainer Pathway" },
  ];

  const programs = [
    {
      id: "ai-ml-foundations",
      title: "AI & Machine Learning Foundations",
      description:
        "Learn core AI concepts, real-world use cases, and hands-on projects designed to prepare you for freelance and trainer roles.",
      category: "ai-tech",
      icon: Brain,
      color: "bg-purple-100",
      iconColor: "text-purple-600",
      trainers: ["Ikhlas", "Akshay"],
    },
    {
      id: "data-analytics",
      title: "Data Analytics & Visualization",
      description:
        "Turn raw data into insights using real business datasets and analytics tools used in the industry.",
      category: "ai-tech",
      icon: BarChart3,
      color: "bg-blue-100",
      iconColor: "text-blue-600",
      trainers: ["Fuad", "Afnan"],
    },
    {
      id: "digital-marketing",
      title: "Digital Marketing & Growth",
      description:
        "Master performance marketing, branding, and analytics with practical campaigns and real client simulations.",
      category: "freelance",
      icon: TrendingUp,
      color: "bg-green-100",
      iconColor: "text-green-600",
      trainers: ["Ajvad", "Hanoon"],
    },
    {
      id: "ui-ux-design",
      title: "UI/UX Design",
      description:
        "Design user-centric digital experiences with hands-on design sprints and portfolio-building projects.",
      category: "freelance",
      icon: Palette,
      color: "bg-pink-100",
      iconColor: "text-pink-600",
      trainers: ["Shareef", "Jasim"],
    },
    {
      id: "video-editing",
      title: "Video Editing & Content Creation",
      description:
        "Learn industry-standard editing workflows and content strategies to monetize creative skills.",
      category: "freelance",
      icon: Video,
      color: "bg-orange-100",
      iconColor: "text-orange-600",
      trainers: ["Ikhlas", "Akshay"],
    },
    {
      id: "ai-robotics",
      title: "AI Robotics & Emerging Tech",
      description:
        "Explore robotics, automation, and AI-powered systems through practical labs and demos.",
      category: "ai-tech",
      icon: Bot,
      color: "bg-indigo-100",
      iconColor: "text-indigo-600",
      trainers: ["Fuad", "Afnan"],
    },
    {
      id: "skill-discovery-bootcamp",
      title: "Skill Discovery Bootcamp",
      description:
        "Identify your strengths, map your learning path, and discover which skills align with your interests and career goals.",
      category: "skill-discovery",
      icon: Target,
      color: "bg-yellow-100",
      iconColor: "text-yellow-600",
      trainers: ["Ajvad", "Hanoon"],
    },
    {
      id: "trainer-certification",
      title: "Skilltrainer Certification Program",
      description:
        "Complete your journey from learner to certified trainer. Get certified, start teaching, and earn while you study.",
      category: "trainer-pathway",
      icon: Award,
      color: "bg-purple-100",
      iconColor: "text-purple-600",
      trainers: ["Shareef", "Jasim"],
    },
  ];

  const events = [
    {
      id: "skill-discovery-bootcamp",
      title: "Skill Discovery Bootcamp",
      description: "Hands-on sessions to identify your strengths and map your learning path.",
      date: "January 22, 2025",
      image: "bootcamp",
    },
    {
      id: "ai-freelancing-workshop",
      title: "AI & Freelancing Workshop",
      description: "Learn how to convert skills into freelance income using AI tools.",
      date: "February 15, 2025",
      image: "workshop",
    },
    {
      id: "trainer-onboarding",
      title: "Trainer Onboarding Session",
      description: "Exclusive sessions for students entering the Skilltrainer Community.",
      date: "March 10, 2025",
      image: "onboarding",
    },
  ];

  const filteredPrograms =
    activeCategory === "all"
      ? programs
      : programs.filter((p) => p.category === activeCategory);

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
            Explore <span className="text-purple-600">Skilltrai Programs</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover industry-ready programs designed to help students discover their skills, become AI-first freelancers, and grow into certified trainers—while still studying.
          </p>
        </div>
      </section>

      {/* Program Category Tabs */}
      <section className="container py-6 md:py-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4 border-b border-border pb-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`
                  px-4 py-2 text-sm md:text-base font-medium transition-colors
                  ${
                    activeCategory === category.id
                      ? "text-purple-600 border-b-2 border-purple-600"
                      : "text-muted-foreground hover:text-foreground"
                  }
                `}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Program Cards Grid */}
      <section className="container py-8 md:py-12 lg:py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filteredPrograms.map((program) => {
              const Icon = program.icon;
              return (
                <div
                  key={program.id}
                  className="group relative bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300"
                >
                  <div className={`${program.color} h-48 flex items-center justify-center relative overflow-hidden`}>
                    <Icon className={`w-16 h-16 ${program.iconColor} z-10`} />
                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent" />
                  </div>
                  <div className="p-6 space-y-4">
                    <h3 className="text-xl font-bold text-foreground group-hover:text-purple-600 transition-colors">
                      {program.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {program.description}
                    </p>
                    {program.trainers && program.trainers.length > 0 && (
                      <div className="pt-2 border-t border-border">
                        <div className="flex items-center gap-2 mb-2">
                          <Users className="w-4 h-4 text-purple-600" />
                          <span className="text-xs font-medium text-foreground">Expert Trainers:</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {program.trainers.map((trainer, idx) => (
                            <Badge
                              key={idx}
                              variant="secondary"
                              className="text-xs bg-purple-50 text-purple-700 border-purple-200"
                            >
                              {trainer}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-purple-600 hover:text-purple-700 p-0"
                    >
                      Learn More <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Program Outcome Metrics Section */}
      <section className="container py-12 md:py-16 lg:py-20 bg-card rounded-lg">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold text-purple-600 mb-3">
                60+
              </div>
              <div className="text-base md:text-lg text-muted-foreground">
                Practical Modules
              </div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-purple-600 mb-3">
                120+
              </div>
              <div className="text-base md:text-lg text-muted-foreground">
                Real-World Projects & Assignments
              </div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-purple-600 mb-3">
                AI-First
              </div>
              <div className="text-base md:text-lg text-muted-foreground">
                Curriculum Built for 21st Century Skills
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Virtual Learning Experience Section */}
      <section className="container py-12 md:py-16 lg:py-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight">
                Skilltrai <span className="text-purple-600">Virtual Learning Experience</span>
              </h2>
              <p className="text-base md:text-lg text-foreground/90 leading-relaxed">
                Experience Skilltrai's blended learning model combining live sessions, recorded modules, mentor guidance, and community learning—all accessible from anywhere.
              </p>
              <p className="text-base md:text-lg text-foreground/90 leading-relaxed">
                Our programs are designed to be flexible, practical, and outcome-driven.
              </p>
              <div className="flex items-center gap-3 pt-4">
                <PlayCircle className="w-6 h-6 text-purple-600" />
                <span className="text-sm font-medium text-purple-600">
                  Watch Virtual Tour
                </span>
              </div>
            </div>
            <div className="relative aspect-video rounded-lg overflow-hidden border border-border group cursor-pointer">
              <Image
                src="/virtual_learning.png"
                alt="Skilltrai Virtual Learning Experience"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center transition-colors group-hover:bg-black/40">
                <PlayCircle className="w-20 h-20 text-white opacity-85 drop-shadow-md hover:scale-110 transition-transform" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trainer Pathway Highlight Section */}
      <section className="container py-12 md:py-16 lg:py-20 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="relative aspect-square rounded-lg overflow-hidden border border-border">
              <Image
                src="/trainer_pathway.png"
                alt="From Learner to Skilltrainer"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="space-y-6">
              <div>
                <Badge className="mb-4 bg-purple-600 text-white">
                  Key Differentiator
                </Badge>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4">
                  From Learner to <span className="text-purple-600">Skilltrainer</span>
                </h2>
              </div>
              <p className="text-base md:text-lg text-foreground/90 leading-relaxed">
                Skilltrai is not just about learning skills—it's about becoming a trainer and earning from your expertise.
              </p>
              <p className="text-base md:text-lg text-foreground/90 leading-relaxed">
                After successful course completion, eligible students can enter the Skilltrainer Pathway, receive certification, and start teaching or freelancing within the Skilltrai ecosystem.
              </p>
              <ul className="space-y-3 pt-4">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-purple-600 shrink-0 mt-1" />
                  <span className="text-base text-foreground/90">
                    Guaranteed ₹5,000 on successful completion
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-purple-600 shrink-0 mt-1" />
                  <span className="text-base text-foreground/90">
                    Opportunity to earn ₹15,000+ per month
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-purple-600 shrink-0 mt-1" />
                  <span className="text-base text-foreground/90">
                    Priority access to freelance and teaching opportunities
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events & Activities Section */}
      <section className="container py-12 md:py-16 lg:py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4">
              Workshops, Bootcamps & <span className="text-purple-600">Community Events</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {events.map((event) => (
              <div
                key={event.id}
                className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={
                      event.image === "bootcamp"
                        ? "/event_bootcamp.png"
                        : event.image === "workshop"
                        ? "/event_workshop.png"
                        : "/event_onboarding.png"
                    }
                    alt={event.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-6 space-y-3">
                  <div className="text-sm font-medium text-purple-600">
                    {event.date}
                  </div>
                  <h3 className="text-xl font-bold text-foreground">
                    {event.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {event.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button
              variant="outline"
              size="lg"
              className="border-purple-600 text-purple-600 hover:bg-purple-50"
            >
              View All Events
            </Button>
          </div>
        </div>
      </section>

      {/* Call-to-Action Banner */}
      <section className="container py-12 md:py-16 lg:py-20">
        <div className="max-w-6xl mx-auto">
          <div className="bg-gradient-to-r from-purple-600 to-purple-800 rounded-2xl p-8 md:p-12 text-center text-white relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4">
                Ready to Start Your Skilltrai Journey?
              </h2>
              <p className="text-lg md:text-xl mb-8 text-purple-100">
                Join a growing community of students, freelancers, and trainers shaping the future of work.
              </p>
              <Button
                onClick={handleApplyPrograms}
                size="lg"
                className="bg-white text-purple-600 hover:bg-purple-50 font-semibold"
              >
                Apply for Programs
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

