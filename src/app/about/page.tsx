"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import FAQSection from "@/components/FAQSection";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  GraduationCap, 
  UserCheck, 
  DollarSign,
  Target,
  BookOpen,
  Briefcase,
  Heart,
  CheckCircle2,
  Sparkles
} from "lucide-react";

export default function AboutPage() {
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

  const handleExplorePrograms = React.useCallback(() => {
    router.push("/programs");
  }, [router]);

  const handleContactUs = React.useCallback(() => {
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

  const coreValues = [
    {
      title: "Skill Discovery First",
      description: "We begin by identifying each learner's unique strengths before assigning any training path.",
      icon: Target,
      bgColor: "bg-purple-100",
      iconColor: "text-purple-600",
    },
    {
      title: "Train to Teach",
      description: "Our programs are designed to create trainers, not just learners.",
      icon: GraduationCap,
      bgColor: "bg-pink-100",
      iconColor: "text-pink-600",
    },
    {
      title: "Real-World Focus",
      description: "Every skill is backed by practical projects, live use cases, and market relevance.",
      icon: Briefcase,
      bgColor: "bg-green-100",
      iconColor: "text-green-600",
    },
    {
      title: "Community Growth",
      description: "Skilltrai grows as a community where students, trainers, and mentors rise together.",
      icon: Users,
      bgColor: "bg-yellow-100",
      iconColor: "text-yellow-600",
    },
  ];

  const stats = [
    { value: "1,000+", label: "Students Trained", icon: Users },
    { value: "100+", label: "Active Skilltrainers", icon: UserCheck },
    { value: "20+", label: "Industry Mentors", icon: GraduationCap },
    { value: "₹15,000+", label: "Average Trainer Earnings", icon: DollarSign },
  ];

  const journeyHighlights = [
    "Personalized skill discovery & training roadmap",
    "Mentor-guided trainer development",
    "Real-world projects and teaching exposure",
    "Earn-while-learning opportunities",
  ];

  const whyChoosePoints = [
    "Learn skills aligned with real market demand",
    "Get trained to become a certified Skilltrainer",
    "Teach, freelance, and earn while studying",
    "Build long-term career confidence",
  ];

  const aboutFAQs = [
    {
      id: "what-is-skilltrai",
      question: "What is Skilltrai?",
      answer: (
        <div className="space-y-3 text-[15px] leading-7 text-foreground/90">
          <p>
            Skilltrai is an EdTech and freelance training community that helps students discover skills, become trainers, and earn while studying.
          </p>
        </div>
      ),
    },
    {
      id: "who-is-skilltrainer",
      question: "Who is a Skilltrainer?",
      answer: (
        <div className="space-y-3 text-[15px] leading-7 text-foreground/90">
          <p>
            A Skilltrainer is a certified student trainer who teaches, freelances, and earns through Skilltrai.
          </p>
        </div>
      ),
    },
    {
      id: "beginners-join",
      question: "Can beginners join Skilltrai?",
      answer: (
        <div className="space-y-3 text-[15px] leading-7 text-foreground/90">
          <p>
            Yes. Skilltrai is designed for beginners, students, and early learners.
          </p>
        </div>
      ),
    },
    {
      id: "skilltrainers-earn",
      question: "Do Skilltrainers earn money?",
      answer: (
        <div className="space-y-3 text-[15px] leading-7 text-foreground/90">
          <p>
            Yes. Certified Skilltrainers can earn from ₹5,000 to ₹15,000+ per month based on engagement.
          </p>
        </div>
      ),
    },
    {
      id: "college-students",
      question: "Is this suitable for college students?",
      answer: (
        <div className="space-y-3 text-[15px] leading-7 text-foreground/90">
          <p>
            Absolutely. Skilltrai is built specifically for students who want to learn and earn together.
          </p>
        </div>
      ),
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
            About <span className="text-purple-600">Skilltrai</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Skilltrai builds India's youngest community of AI-first freelancers and skilled trainers, helping students discover their strengths, master real-world skills, and start earning while they study.
          </p>
        </div>
      </section>

      {/* Intro Image Section */}
      <section className="container py-8 md:py-12 lg:py-16">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="space-y-4">
              <p className="text-base md:text-lg text-foreground/90 leading-relaxed">
                Skilltrai is a freelance training academy and EdTech community startup focused on one mission:
                <strong className="text-foreground"> discovering skills, building trainers, and enabling real earning opportunities.</strong>
              </p>
              <p className="text-base md:text-lg text-foreground/90 leading-relaxed">
                We don't believe in one-size-fits-all learning. We identify individual talent first, then design practical, mentor-driven training paths that turn students into confident freelance trainers.
              </p>
            </div>
            <div className="relative aspect-video rounded-lg overflow-hidden border border-border">
              <Image
                src="/about_intro.png"
                alt="Skilltrai Mission & Vision"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Impact Numbers Section */}
      <section className="container py-12 md:py-16 lg:py-20 bg-card rounded-lg">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="flex justify-center mb-3">
                    <Icon className="w-8 h-8 text-purple-600" />
                  </div>
                  <div className="text-3xl md:text-4xl font-bold text-purple-600 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm md:text-base text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="container py-12 md:py-16 lg:py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4">
              Our Core <span className="text-purple-600">Values</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className={`${value.bgColor} rounded-lg p-6 space-y-4 transition-transform hover:scale-105`}
                >
                  <div className={`${value.iconColor}`}>
                    <Icon className="w-10 h-10" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground">
                    {value.title}
                  </h3>
                  <p className="text-sm text-foreground/80">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Inspiring Journey Section */}
      <section className="container py-12 md:py-16 lg:py-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4">
                  <span className="text-purple-600">Inspiring Journey of</span>{" "}
                  <span className="text-foreground">Skilltrai's Growth</span>
                </h2>
              </div>
              <div className="space-y-4 text-base md:text-lg text-foreground/90 leading-relaxed">
                <p>
                  Skilltrai was born from a simple observation:
                  <strong className="text-foreground"> students have skills, but they lack direction, confidence, and earning pathways.</strong>
                </p>
                <p>
                  Traditional education teaches theory. Skilltrai bridges the gap between skill, confidence, and income by transforming students into trainers and freelancers while they are still in college.
                </p>
                <p>
                  What started as an idea is now evolving into India's first dedicated freelance trainer ecosystem.
                </p>
              </div>
            </div>
            <div className="relative aspect-square rounded-lg overflow-hidden border border-border">
              <Image
                src="/about_journey.png"
                alt="Inspiring Journey of Skilltrai's Growth"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Bullet Highlights Section */}
      <section className="container py-12 md:py-16 lg:py-20 bg-card rounded-lg">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-6">
                Your Path to Success
              </h2>
              <ul className="space-y-4">
                {journeyHighlights.map((highlight, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-purple-600 shrink-0 mt-0.5" />
                    <span className="text-base md:text-lg text-foreground/90">
                      {highlight}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="pt-4">
                <Button
                  onClick={handleExplorePrograms}
                  size="lg"
                  className="bg-purple-600 hover:bg-purple-700 text-white"
                >
                  Explore Programs
                </Button>
              </div>
            </div>
            <div className="relative aspect-video rounded-lg overflow-hidden border border-border">
              <Image
                src="/about_success.png"
                alt="Your Path to Success"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Skilltrai Section */}
      <section className="container py-12 md:py-16 lg:py-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="relative aspect-video rounded-lg overflow-hidden border border-border">
              <Image
                src="/about_why_choose.png"
                alt="Why Choose Skilltrai"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4">
                  Why Choose <span className="text-purple-600">Skilltrai</span>
                </h2>
              </div>
              <p className="text-base md:text-lg text-foreground/90 leading-relaxed">
                Skilltrai is different because we don't just train — we discover, build, and empower.
              </p>
              <p className="text-base md:text-lg text-foreground/90 leading-relaxed">
                Our AI-first learning approach, trainer-focused pathways, and strong community support help students grow into professionals who can teach, freelance, and earn sustainably.
              </p>
              <ul className="space-y-3 pt-4">
                {whyChoosePoints.map((point, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-purple-600 shrink-0 mt-1" />
                    <span className="text-base text-foreground/90">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Team Section */}
      <section className="container py-12 md:py-16 lg:py-20 bg-card rounded-lg">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4">
            Built by <span className="text-purple-600">Educators, Engineers & Mentors</span>
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Skilltrai is led by professionals passionate about education, AI, and building future-ready careers for students through practical learning and community-driven growth.
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="container py-12 md:py-16 lg:py-20">
        <FAQSection
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about Skilltrai, Skilltrainers, and earning opportunities."
          items={aboutFAQs}
        />
      </section>

      {/* Final CTA Section */}
      <section className="container py-12 md:py-16 lg:py-20">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-purple-600 to-purple-800 rounded-2xl p-8 md:p-12 text-center text-white relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4">
                Take the First Step Towards Your Trainer Journey
              </h2>
              <p className="text-lg md:text-xl mb-8 text-purple-100">
                Discover your skill. Become a trainer. Start earning while you study.
              </p>
              <Button
                onClick={handleContactUs}
                size="lg"
                className="bg-white text-purple-600 hover:bg-purple-50 font-semibold"
              >
                Contact Us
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

