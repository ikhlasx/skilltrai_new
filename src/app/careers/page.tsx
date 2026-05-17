"use client";

import * as React from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Briefcase, Clock, MapPin, CheckCircle2, ArrowRight, Palette, Video } from "lucide-react";

const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSemyxKU7V0RShElFDQyt5YQX-udag0JLOfkWzE05qWoX0qo_A/viewform?usp=publish-editor";

type JobListing = {
  id: string;
  title: string;
  icon: React.ElementType;
  iconColor: string;
  iconBg: string;
  type: string;
  location: string;
  experience: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  skills: string[];
};

const JOB_LISTINGS: JobListing[] = [
  {
    id: "graphic-designer",
    title: "Graphic Designer",
    icon: Palette,
    iconColor: "text-purple-600",
    iconBg: "bg-purple-100",
    type: "Full-time",
    location: "Remote / Bengaluru",
    experience: "1+ Year Experience",
    description:
      "We're looking for a creative Graphic Designer to join the Skilltrai team and help shape our brand visuals across digital and print media. You'll work closely with marketing to create stunning assets that communicate our mission.",
    responsibilities: [
      "Design social media graphics, banners, and promotional materials",
      "Create brand-consistent visual assets for digital campaigns",
      "Develop course thumbnails, infographics, and presentation decks",
      "Collaborate with the content team to bring ideas to life visually",
      "Maintain and evolve Skilltrai's brand identity guidelines",
    ],
    requirements: [
      "Minimum 1 year of professional graphic design experience",
      "Proficiency in Adobe Creative Suite (Photoshop, Illustrator, InDesign)",
      "Strong portfolio demonstrating creative and brand-aligned work",
      "Understanding of UI principles and digital-first design",
      "Excellent attention to detail and time management",
    ],
    skills: ["Photoshop", "Illustrator", "Figma", "Canva Pro", "Brand Design", "Typography"],
  },
  {
    id: "video-editor",
    title: "Video Editor",
    icon: Video,
    iconColor: "text-pink-600",
    iconBg: "bg-pink-100",
    type: "Full-time",
    location: "Remote / Bengaluru",
    experience: "1+ Year Experience",
    description:
      "Join Skilltrai as a Video Editor and help us produce high-quality educational and marketing video content. You'll be responsible for crafting engaging video stories that inspire students and showcase our programs.",
    responsibilities: [
      "Edit raw footage into polished videos for courses, social media, and campaigns",
      "Add motion graphics, captions, transitions, and sound design",
      "Produce short-form reels and long-form educational content",
      "Collaborate with trainers and content creators on video production",
      "Ensure all videos meet Skilltrai's quality and branding standards",
    ],
    requirements: [
      "Minimum 1 year of professional video editing experience",
      "Proficiency in Premiere Pro, DaVinci Resolve, or Final Cut Pro",
      "Experience with motion graphics (After Effects preferred)",
      "Strong understanding of pacing, storytelling, and visual flow",
      "Ability to deliver high-quality content under tight deadlines",
    ],
    skills: ["Premiere Pro", "After Effects", "DaVinci Resolve", "Motion Graphics", "Color Grading", "Sound Design"],
  },
];

export default function CareersPage() {
  const handleRegister = React.useCallback(() => {
    window.location.href = "/register";
  }, []);

  const navItems = React.useMemo(
    () => [
      { label: "About", href: "/about" },
      { label: "Programs", href: "/programs" },
      { label: "Careers", href: "/careers" },
      { label: "Events", href: "/events" },
    ],
    []
  );

  return (
    <main className="min-h-dvh bg-background text-foreground">
      <Navigation
        navItems={navItems}
        onRegister={handleRegister}
      />

      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-purple-700 via-purple-600 to-pink-500 py-20 md:py-28">
        {/* Background decorative blobs */}
        <div
          aria-hidden="true"
          className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-white/10 blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-pink-300/20 blur-3xl pointer-events-none"
        />

        <div className="container max-w-4xl mx-auto px-6 text-center relative z-10">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/20 text-white px-4 py-1.5 text-sm font-medium mb-6 backdrop-blur-sm">
            <Briefcase className="w-4 h-4" />
            We&apos;re Hiring!
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
            Build Your Career<br />
            <span className="text-yellow-300">at Skilltrai</span>
          </h1>
          <p className="text-lg md:text-xl text-white/85 max-w-2xl mx-auto leading-relaxed">
            Join a passionate team shaping India&apos;s next generation of AI-first freelancers and skilled creators.
            Grow with us, create impact, and love what you do.
          </p>
        </div>
      </section>

      {/* Open Positions */}
      <section className="container max-w-5xl mx-auto px-6 py-16 md:py-24">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">Open Positions</h2>
          <p className="text-foreground/60 text-base md:text-lg max-w-xl mx-auto">
            We&apos;re looking for passionate, talented individuals ready to make a difference.
          </p>
        </div>

        <div className="space-y-10">
          {JOB_LISTINGS.map((job) => {
            const Icon = job.icon;
            return (
              <article
                key={job.id}
                id={job.id}
                className="rounded-3xl border border-gray-100 bg-white shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden"
              >
                {/* Job Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-7 md:p-9 border-b border-gray-100">
                  <div className="flex items-center gap-4">
                    <div className={`flex-shrink-0 w-14 h-14 rounded-2xl ${job.iconBg} flex items-center justify-center`}>
                      <Icon className={`w-7 h-7 ${job.iconColor}`} />
                    </div>
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-foreground">{job.title}</h3>
                      <div className="flex flex-wrap items-center gap-3 mt-1.5">
                        <span className="inline-flex items-center gap-1.5 text-sm text-foreground/60">
                          <Briefcase className="w-3.5 h-3.5" /> {job.type}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-sm text-foreground/60">
                          <MapPin className="w-3.5 h-3.5" /> {job.location}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-purple-600">
                          <Clock className="w-3.5 h-3.5" /> {job.experience}
                        </span>
                      </div>
                    </div>
                  </div>

                  <a
                    href={GOOGLE_FORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Apply for ${job.title}`}
                    className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md group flex-shrink-0"
                  >
                    Apply Here
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>

                {/* Job Body */}
                <div className="p-7 md:p-9 grid md:grid-cols-2 gap-8">
                  {/* Left: Description + Responsibilities */}
                  <div className="space-y-7">
                    <div>
                      <h4 className="text-sm font-semibold uppercase tracking-widest text-foreground/40 mb-3">
                        About the Role
                      </h4>
                      <p className="text-foreground/75 text-sm leading-relaxed">{job.description}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold uppercase tracking-widest text-foreground/40 mb-3">
                        Responsibilities
                      </h4>
                      <ul className="space-y-2">
                        {job.responsibilities.map((r) => (
                          <li key={r} className="flex items-start gap-2.5 text-sm text-foreground/75">
                            <CheckCircle2 className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                            {r}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Right: Requirements + Skills */}
                  <div className="space-y-7">
                    <div>
                      <h4 className="text-sm font-semibold uppercase tracking-widest text-foreground/40 mb-3">
                        Requirements
                      </h4>
                      <ul className="space-y-2">
                        {job.requirements.map((req) => (
                          <li key={req} className="flex items-start gap-2.5 text-sm text-foreground/75">
                            <CheckCircle2 className="w-4 h-4 text-pink-500 mt-0.5 flex-shrink-0" />
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold uppercase tracking-widest text-foreground/40 mb-3">
                        Key Skills
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {job.skills.map((skill) => (
                          <span
                            key={skill}
                            className="inline-block rounded-full bg-gray-100 text-foreground/70 text-xs font-medium px-3 py-1"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mobile Apply CTA */}
                <div className="md:hidden px-7 pb-7">
                  <a
                    href={GOOGLE_FORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Apply for ${job.title}`}
                    className="flex w-full items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-200"
                  >
                    Apply Here
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="container max-w-5xl mx-auto px-6 pb-16 md:pb-24">
        <div className="rounded-3xl bg-gradient-to-r from-purple-600 to-pink-500 p-10 md:p-14 text-center text-white relative overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute -top-12 -right-12 w-60 h-60 rounded-full bg-white/10 blur-2xl pointer-events-none"
          />
          <h2 className="text-2xl md:text-3xl font-bold mb-3">Don&apos;t see your role?</h2>
          <p className="text-white/80 mb-7 max-w-lg mx-auto">
            We&apos;re always on the lookout for exceptional talent. Send us your portfolio or resume and we&apos;ll reach out when the right opportunity opens up.
          </p>
          <a
            href={GOOGLE_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-purple-700 font-bold px-8 py-3.5 rounded-xl hover:bg-purple-50 transition-colors shadow-md group"
          >
            Submit Your Profile
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
