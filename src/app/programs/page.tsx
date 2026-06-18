"use client";

import React, { useEffect, useCallback, useMemo } from "react";
import { useRouter } from "next/navigation";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ProgramsShaderBackground } from "@/components/ProgramsShaderBackground";
import { Sora, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { Palette, Video, Code, ShieldCheck, ChevronRight, Building, Briefcase, GraduationCap, Coins, Layers, Award, Search, FileText, ArrowRight, Brain, Zap, Lightbulb, User } from "lucide-react";

const sora = Sora({ subsets: ["latin"], weight: ["400", "600", "700", "800"] });
const plusJakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500"] });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], weight: ["500"] });

export default function ProgramsPage() {
  const router = useRouter();

  const handleRegister = useCallback(() => {
    router.push("/register");
  }, [router]);

  const handleJoinStap = useCallback(() => {
    router.push("/stap");
  }, [router]);

  const handleBecomeTrainer = useCallback(() => {
    router.push("/events");
  }, [router]);

  const navItems = useMemo(
    () => [
      { label: "About", href: "/about" },
      { label: "Programs", href: "/programs" },
      { label: "Careers", href: "/careers" },
      { label: "Events", href: "/events" },
    ],
    []
  );

  useEffect(() => {
    // Subtle scroll reveal logic
    const observerOptions = {
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
          entry.target.classList.remove('opacity-0', 'translate-y-10');
        }
      });
    }, observerOptions);

    const sections = document.querySelectorAll('section.reveal-section');
    sections.forEach(section => {
      section.classList.add('transition-all', 'duration-700', 'opacity-0', 'translate-y-10');
      observer.observe(section);
    });

    return () => {
      sections.forEach(section => observer.unobserve(section));
    };
  }, []);

  return (
    <div className={`min-h-dvh bg-[#131315] text-[#e5e1e4] overflow-x-hidden selection:bg-[#d2bbff]/30 ${plusJakarta.className}`}>
      <ProgramsShaderBackground />
      
      <div className="relative z-10">
        {/* We keep the global navigation */}
        <Navigation
          navItems={navItems}
          onRegister={handleRegister}
          onJoinStap={handleJoinStap}
          onBecomeTrainer={handleBecomeTrainer}
        />

        <main className="pt-32 pb-32 px-5 space-y-24 max-w-lg mx-auto md:max-w-4xl lg:max-w-6xl">
          
          {/* Hero Section */}
          <section className="reveal-section text-center space-y-6">
            <div className={`inline-block ${jetbrains.className} text-[#d2bbff] border border-[#d2bbff]/20 px-4 py-1 rounded-full bg-[#d2bbff]/5 uppercase tracking-widest mb-4 text-sm font-medium`}>
              The Freelance Academy
            </div>
            <h1 className={`${sora.className} text-4xl md:text-5xl lg:text-7xl font-bold text-[#e5e1e4] leading-tight tracking-tight`}>
              AI isn't the future. <br className="hidden md:block"/>
              <span className="text-[#d2bbff] italic">It's Already Working for Us.</span>
            </h1>
            <p className="text-base md:text-xl text-[#ccc3d8] max-w-2xl mx-auto">
              Ready to Build Your AI Agent? Applications Open.
            </p>
            <div className="relative group mt-8 md:mt-12 max-w-2xl mx-auto">
              <img 
                alt="Skilltrai illustration" 
                className="w-full h-auto rounded-2xl md:rounded-3xl shadow-2xl" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCRjq3XQzlYHgEZ1GR-EUNGZyGz-WzJgHmwh4x-3ch_9NPsycOQCnKI0tTNbBaFYDOnKYfzwoph4ntfq7bX8mbCPdnfg9e1qw5y3E7kHXVHujNrsIuK4tcMwOK67-cD6NAUa0wm75-jNyrzje4HJqWJEbgQoieYZTC0O_MUYj4kCAuOgbY_PZzqDUh1lGPqLIO7h6ZKqlOsvTD0J93awOEOHWusZqo_zMJ6-Kc7Oe-KwOY1kX2N0uLZY36ut-m8le3_DFgSLMPsLug"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#131315] to-transparent opacity-40 rounded-2xl md:rounded-3xl"></div>
            </div>
          </section>

          {/* Specializations Section */}
          <section className="reveal-section w-full max-w-3xl mx-auto rounded-[32px] overflow-hidden shadow-2xl flex flex-col">


            {/* Bottom Dark Half */}
            <div className="bg-[#1c1c1e] px-6 py-16 flex flex-col items-center bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] bg-opacity-20 relative border-t border-white/10">
              <div className="absolute inset-0 bg-gradient-to-b from-[#1c1c1e] to-[#131315] opacity-90"></div>
              
              <div className="relative z-10 flex flex-col items-center w-full">
                <p className={`${plusJakarta.className} text-[#ccc3d8] text-base md:text-lg mb-2 text-center`}>Choose your specialization.</p>
                <h2 className={`${sora.className} text-3xl md:text-5xl font-bold text-[#e5e1e4] mb-12 text-center tracking-tight leading-tight`}>
                  Every Role Gets <br /> An AI Superpower.
                </h2>

                <div className="w-full max-w-lg space-y-4">
                  {/* Creator Box */}
                  <div className="relative p-[1px] rounded-full bg-gradient-to-r from-gray-600 via-gray-400 to-gray-600 hover:from-[#00f4fe] hover:via-[#7c3aed] hover:to-[#fface8] transition-all duration-500 overflow-hidden cursor-pointer group">
                    <div className="relative rounded-full bg-[#1c1b1d] w-full h-full flex flex-col items-center justify-center py-5 px-6 group-hover:bg-[#1c1b1d]/90 transition-colors">
                      <h3 className={`${sora.className} font-bold text-lg md:text-xl text-white mb-1`}>Creators/ Designers</h3>
                      <p className="text-[#ccc3d8] text-xs md:text-sm text-center">UI/UX, Graphic Design, Branding for AI Agents</p>
                    </div>
                  </div>

                  {/* Video Editor Box */}
                  <div className="relative p-[1px] rounded-full bg-gradient-to-r from-gray-600 via-gray-400 to-gray-600 hover:from-[#fface8] hover:via-[#7c3aed] hover:to-[#d2bbff] transition-all duration-500 overflow-hidden cursor-pointer group">
                    <div className="relative rounded-full bg-[#1c1b1d] w-full h-full flex flex-col items-center justify-center py-5 px-6 group-hover:bg-[#1c1b1d]/90 transition-colors">
                      <h3 className={`${sora.className} font-bold text-lg md:text-xl text-white mb-1`}>Video Editors</h3>
                      <p className="text-[#ccc3d8] text-xs md:text-sm text-center">Motion Graphics, Video Production for AI Content</p>
                    </div>
                  </div>

                  {/* Programmers Box */}
                  <div className="relative p-[1px] rounded-full bg-gradient-to-r from-gray-600 via-gray-400 to-gray-600 hover:from-[#d2bbff] hover:via-[#7c3aed] hover:to-[#00f4fe] transition-all duration-500 overflow-hidden cursor-pointer group">
                    <div className="relative rounded-full bg-[#1c1b1d] w-full h-full flex flex-col items-center justify-center py-5 px-6 group-hover:bg-[#1c1b1d]/90 transition-colors">
                      <h3 className={`${sora.className} font-bold text-lg md:text-xl text-white mb-1`}>Programmers</h3>
                      <p className="text-[#ccc3d8] text-xs md:text-sm text-center">Web, App & Software Development</p>
                    </div>
                  </div>

                  {/* Cyber Security Box */}
                  <div className="relative p-[1px] rounded-full bg-gradient-to-r from-gray-600 via-gray-400 to-gray-600 hover:from-[#ffb4ab] hover:via-[#7c3aed] hover:to-[#fface8] transition-all duration-500 overflow-hidden cursor-pointer group">
                    <div className="relative rounded-full bg-[#1c1b1d] w-full h-full flex flex-col items-center justify-center py-5 px-6 group-hover:bg-[#1c1b1d]/90 transition-colors">
                      <h3 className={`${sora.className} font-bold text-lg md:text-xl text-white mb-1`}>Cyber Security</h3>
                      <p className="text-[#ccc3d8] text-xs md:text-sm text-center">AI Security, Data Protection, Ethical Hacking</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Curriculum */}
          <section className="reveal-section space-y-8 max-w-4xl mx-auto">
            <div className="flex items-center gap-4">
              <div className="h-px flex-1 bg-white/10"></div>
              <h2 className={`${sora.className} text-2xl md:text-4xl font-semibold text-[#e5e1e4] shrink-0`}>What You'll Learn</h2>
              <div className="h-px flex-1 bg-white/10"></div>
            </div>
            
            <div className="programs-glass-panel rounded-2xl md:rounded-3xl divide-y divide-white/5 border border-white/10">
              {[
                "Foundations of Agentic AI",
                "Prompt Engineering & AI Workflows",
                "Building AI Agents for Business",
                "Content Automation & Branding",
                "Data Analytics & BI",
                "Cybersecurity & AI Safety",
                "Team Projects & Portfolio",
                "Decentralized Business Systems"
              ].map((module, index) => (
                <div key={index} className="p-5 md:p-6 flex gap-4 md:gap-6 items-center group cursor-pointer hover:bg-white/5 transition-colors">
                  <span className={`${jetbrains.className} text-[#d2bbff] w-8 font-medium`}>0{index + 1}</span>
                  <span className="text-[#e5e1e4] text-base md:text-lg">{module}</span>
                  <ChevronRight className="w-5 h-5 ml-auto text-[#ccc3d8] opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              ))}
            </div>
          </section>

          {/* Benefits Section */}
          <section className="reveal-section space-y-8 relative max-w-4xl mx-auto">
            <div className="absolute -top-12 -right-12 w-64 h-64 bg-[#7c3aed]/10 blur-[100px] rounded-full -z-10"></div>
            <h2 className={`${sora.className} text-3xl md:text-4xl font-bold text-[#e5e1e4] text-center md:text-left`}>What You'll Get</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { icon: Building, text: "Industry-Standard Internship" },
                { icon: Briefcase, text: "Work on Real Business Projects" },
                { icon: GraduationCap, text: "Mentorship from Industry Pros" },
                { icon: Coins, text: "AI Tool Credits for Testing" },
                { icon: Layers, text: "Premium Software Access" },
                { icon: Award, text: "Employer-Valued Portfolio" }
              ].map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <div key={index} className="flex items-center gap-4 p-5 programs-glass-panel rounded-xl hover:bg-white/5 transition-colors">
                    <div className="p-3 bg-[#d2bbff]/10 rounded-lg">
                      <Icon className="w-6 h-6 text-[#d2bbff]" />
                    </div>
                    <span className="text-[#e5e1e4] text-base md:text-lg font-medium">{benefit.text}</span>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Urgency/CTA */}
          <section className="reveal-section py-16 px-6 md:px-12 rounded-3xl bg-[#7c3aed]/20 border border-[#7c3aed]/30 text-center space-y-8 relative overflow-hidden max-w-4xl mx-auto">
            {/* AI Agent Indicator (Pulsating Ring) */}
            <div className="absolute -top-10 -left-10 w-40 h-40 border-2 border-[#d2bbff]/40 rounded-full programs-ai-pulse hidden md:block"></div>
            
            <div className="space-y-3 relative z-10">
              <h2 className={`${sora.className} text-4xl md:text-6xl font-black text-white leading-tight`}>Student Spots.</h2>
              <p className="text-lg md:text-xl text-[#ede0ff] font-semibold">
                Selection is 100% Skill & Portfolio Based
              </p>
            </div>
            
            <div className="space-y-2 relative z-10 bg-black/20 p-4 rounded-xl inline-block backdrop-blur-sm border border-white/5">
              <p className="text-[#e6feff] text-base md:text-lg font-medium">Only 3 Students will be selected in Each!</p>
              <p className={`${jetbrains.className} text-white/70 text-sm`}>Deadline: 20TH June</p>
            </div>
            
            <div className="pt-4 relative z-10 max-w-sm mx-auto">
              <a 
                href="https://forms.gle/Dv7oy3BWRvzTfb9N9"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-5 md:py-6 bg-gradient-to-r from-[#7c3aed] to-[#bb00a8] rounded-2xl font-semibold text-lg md:text-xl text-white shadow-[0_0_30px_rgba(124,58,237,0.4)] hover:shadow-[0_0_40px_rgba(124,58,237,0.6)] active:scale-95 transition-all duration-200"
              >
                Apply Now
              </a>
            </div>
          </section>
          
        </main>

        <Footer />
      </div>
    </div>
  );
}
