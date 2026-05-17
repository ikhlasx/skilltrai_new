"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Instagram, Linkedin, Mail, Send, Youtube, Phone, Twitter } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { toast } from "sonner";

type LinkItem = {
  label: string;
  href?: string;
  external?: boolean;
  ariaLabel?: string;
};

export interface FooterProps {
  className?: string;
  companyName?: string;
  tagline?: string;
  address?: {
    line1?: string;
    line2?: string;
    city?: string;
    state?: string;
    postalCode?: string;
    country?: string;
  };
  website?: { label?: string; href?: string };
  phone?: { label?: string; href?: string };
  whatsapp?: { label?: string; href?: string };
  quickLinks?: LinkItem[];
  legalLinks?: LinkItem[];
  social?: {
    instagram?: string;
    linkedin?: string;
    youtube?: string;
  };
}

export default function Footer({
  className,
  companyName = "Skilltrai",
  address = {
    line1: "Skilltrai Learning Pvt. Ltd.",
    line2: "2nd Floor, Innovation Hub",
    city: "Bengaluru",
    state: "Karnataka",
    postalCode: "560001",
    country: "India",
  },
  website = { label: "skilltrai.com", href: "https://skilltrai.com" },
  phone = { label: "+91 8129688355", href: "tel:+918129688355" },
  whatsapp = { label: "+91 8129624615", href: "tel:+918129624615" },
  quickLinks = [
    { label: "About", href: "/about" },
    { label: "Programs", href: "/programs" },
    { label: "Events", href: "/events" },
    { label: "STAP", href: "/stap" },
    { label: "Register", href: "/register" },
  ],
  legalLinks = [
    { label: "Terms", href: undefined },
    { label: "Privacy", href: undefined },
    { label: "Refunds", href: undefined },
    { label: "FAQs", href: undefined },
  ],
  social = {
    instagram: "https://www.instagram.com/skilltrai?igsh=MXZraWN2ZGF4NGFxaQ==",
    linkedin: "https://www.linkedin.com/company/skilltrai/",
    youtube: "https://m.youtube.com/@skilltrai",
  },
}: FooterProps) {
  const year = new Date().getFullYear();
  const [email, setEmail] = React.useState("");

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast.error("Please enter your email address");
      return;
    }
    toast.success("Subscribed!", {
      description: "You'll receive updates about Skilltrai programs and opportunities.",
    });
    setEmail("");
  };

  return (
    <footer
      className={cn(
        "relative w-full",
        className
      )}
    >
      {/* Footer Box Container with all corners rounded */}
      <div className="bg-[#faf9f7] rounded-3xl pt-12 pb-8 px-4 md:px-6 lg:px-8 mx-4 mb-4">
        <div className="container mx-auto max-w-7xl">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 mb-12">
            {/* Brand Information - Left Column */}
            <div className="space-y-5">
              <Link href="/" aria-label="Skilltrai Home" className="inline-block">
                <Image
                  src="/logo.png"
                  alt="Skilltrai"
                  width={150}
                  height={60}
                  className="h-10 md:h-12 w-auto"
                />
              </Link>
              <div className="space-y-2">
                <p className="text-sm font-medium text-foreground leading-relaxed">
                  Train & build India's youngest community of AI-first freelancers and skilled trainers.
                </p>
                <p className="text-sm text-foreground/70 leading-relaxed">
                  Discover your skills, become a trainer, and start earning while you study.
                </p>
              </div>
              
              {/* Social Icons */}
              <div className="flex items-center gap-4 pt-2">
                <a
                  href={social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="text-foreground/70 hover:text-purple-600 transition-colors"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a
                  href={social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="text-foreground/70 hover:text-purple-600 transition-colors"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
                <a
                  href="https://twitter.com/skilltrai"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter"
                  className="text-foreground/70 hover:text-purple-600 transition-colors"
                >
                  <Twitter className="h-5 w-5" />
                </a>
                <a
                  href={social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="text-foreground/70 hover:text-purple-600 transition-colors"
                >
                  <Youtube className="h-5 w-5" />
                </a>
              </div>

              {/* Contact Us Button */}
              <div className="pt-2">
                <Button
                  onClick={() => window.location.href = "/register"}
                  className="bg-purple-600 hover:bg-purple-700 text-white rounded-md px-6 py-2 text-sm font-medium"
                >
                  Contact Us
                </Button>
              </div>
            </div>

            {/* Company Column */}
            <div>
              <h3 className="mb-4 text-base font-semibold text-foreground">Company</h3>
              <nav className="space-y-2.5 text-sm">
                <Link
                  href="/"
                  className="block text-foreground/70 hover:text-purple-600 transition-colors"
                >
                  Home
                </Link>
                <Link
                  href="/about"
                  className="block text-foreground/70 hover:text-purple-600 transition-colors"
                >
                  About Us
                </Link>
                <Link
                  href="/programs"
                  className="block text-foreground/70 hover:text-purple-600 transition-colors"
                >
                  Programs
                </Link>
                <Link
                  href="/careers"
                  className="block text-foreground/70 hover:text-purple-600 transition-colors"
                >
                  Careers
                </Link>
                <Link
                  href="/events"
                  className="block text-foreground/70 hover:text-purple-600 transition-colors"
                >
                  Events
                </Link>
                <Link
                  href="#"
                  className="block text-foreground/70 hover:text-purple-600 transition-colors"
                >
                  Blog
                </Link>
                <Link
                  href="/register"
                  className="block text-foreground/70 hover:text-purple-600 transition-colors"
                >
                  Contact
                </Link>
                <Link
                  href="#"
                  className="block text-foreground/70 hover:text-purple-600 transition-colors"
                >
                  404
                </Link>
              </nav>
            </div>

            {/* Programs Column */}
            <div>
              <h3 className="mb-4 text-base font-semibold text-foreground">Programs</h3>
              <nav className="space-y-2.5 text-sm">
                <Link
                  href="/programs"
                  className="block text-foreground/70 hover:text-purple-600 transition-colors"
                >
                  AI & Machine Learning
                </Link>
                <Link
                  href="/programs"
                  className="block text-foreground/70 hover:text-purple-600 transition-colors"
                >
                  Data Analytics
                </Link>
                <Link
                  href="/programs"
                  className="block text-foreground/70 hover:text-purple-600 transition-colors"
                >
                  Digital Marketing
                </Link>
                <Link
                  href="/programs"
                  className="block text-foreground/70 hover:text-purple-600 transition-colors"
                >
                  UI/UX Design
                </Link>
                <Link
                  href="/programs"
                  className="block text-foreground/70 hover:text-purple-600 transition-colors"
                >
                  Video Editing
                </Link>
                <Link
                  href="/programs"
                  className="block text-foreground/70 hover:text-purple-600 transition-colors"
                >
                  Skilltrainer Program
                </Link>
              </nav>
            </div>

            {/* Contact Column */}
            <div>
              <h3 className="mb-4 text-base font-semibold text-foreground">Contact</h3>
              <div className="space-y-2.5 text-sm text-foreground/70">
                <p>
                  <a
                    href={phone.href}
                    className="hover:text-purple-600 transition-colors"
                  >
                    {phone.label}
                  </a>
                </p>
                <p>
                  <a
                    href="mailto:hello@skilltrai.com"
                    className="hover:text-purple-600 transition-colors"
                  >
                    hello@skilltrai.com
                  </a>
                </p>
                <p>
                  <a
                    href={website.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-purple-600 transition-colors"
                  >
                    {website.label}
                  </a>
                </p>
                <p className="pt-1">{address.country}</p>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-foreground/10 pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="text-center md:text-left">
                <p className="text-xs text-foreground/60">
                  © {year} Skilltrai. All rights reserved.
                </p>
                <p className="text-xs text-foreground/60 mt-1">
                  Building future-ready freelancers and trainers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
