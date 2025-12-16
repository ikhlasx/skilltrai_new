"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { Menu, MoveRight, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";

type NavItem = {
  label: string;
  href?: string;
};

export interface NavigationProps {
  className?: string;
  logoHref?: string;
  navItems?: NavItem[];
  onRegister?: () => void;
  onJoinStap?: () => void;
  onBecomeTrainer?: () => void;
}

const DEFAULT_NAV: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Programs", href: "/programs" },
  { label: "Workplace", href: "#workplace" },
  { label: "Events", href: "/events" },
];

export default function Navigation({
  className,
  logoHref = "/",
  navItems = DEFAULT_NAV,
  onRegister,
  onJoinStap,
  onBecomeTrainer,
}: NavigationProps) {
  const pathname = usePathname();

  // Determine active nav item based on current pathname
  const getActiveNav = React.useMemo(() => {
    // For home page, don't highlight any nav item (or highlight About if it's the first section)
    if (pathname === "/") {
      return null; // No nav item highlighted on home page
    }

    // For other pages, find nav item whose href matches the pathname
    const activeItem = navItems.find((item) => {
      if (!item.href) return false;
      // Skip hash links for non-home pages
      if (item.href.startsWith("#")) {
        return false;
      }
      // Exact match for full paths
      return pathname === item.href || pathname.startsWith(item.href + "/");
    });

    return activeItem?.label || null;
  }, [pathname, navItems]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full py-4",
        className
      )}
      role="banner"
    >
      <div className="container max-w-7xl mx-auto px-6 md:px-30">
        <div className="relative flex h-12 md:h-14 w-full items-center justify-between bg-white rounded-2xl shadow-sm border border-gray-100 px-3 md:px-4">
          {/* Left: Logo */}
          <a
            href={logoHref}
            aria-label="Skilltrai Home"
            className="inline-flex items-center gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <img
              src="/logo.png"
              alt="Skilltrai"
              className="h-16 md:h-16 w-auto"
            />
          </a>

          {/* Center: Primary Nav (desktop) */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-3 lg:gap-4"
          >
            {navItems.map((item) => {
              const isActive = getActiveNav === item.label;
              return (
                <a
                  key={item.label}
                  href={item.href ?? "#"}
                  className={cn(
                    "text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isActive
                      ? "text-purple-500"
                      : "text-gray-600 hover:text-gray-900"
                  )}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right: Contact Us Button */}
          <div className="flex items-center gap-2">
            {/* Contact Us Button (desktop) */}
            <HoverBorderGradient
              as="button"
              containerClassName="hidden md:flex bg-white/20 hover:bg-purple/10 dark:bg-purple/20"
              className="bg-white dark:bg-black text-black dark:text-white px-4 py-2 text-sm font-medium flex items-center gap-2"
              onClick={onRegister}
              aria-label="Contact Us"
            >
    
              <span>Register</span>
            </HoverBorderGradient>

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Open menu"
                  className="rounded-full md:hidden"
                >
                  <Menu className="size-5" aria-hidden="true" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[320px] p-0">
                <SheetHeader className="px-4 pb-2 pt-4">
                  <SheetTitle>
                    <span className="inline-flex items-center gap-2">
                      <img
                        src="/logo.png"
                        alt="Skilltrai"
                        className="h-14 w-auto"
                      />
                    </span>
                  </SheetTitle>
                </SheetHeader>
                <Separator />
                <div className="flex flex-col gap-1 p-2">
                  <nav aria-label="Mobile Primary" className="flex flex-col">
                    {navItems.map((item) => {
                      const isActive = getActiveNav === item.label;
                      return (
                        <a
                          key={item.label}
                          href={item.href ?? "#"}
                          className={cn(
                            "flex items-center justify-between rounded-md px-3 py-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                            isActive
                              ? "text-purple-500 bg-purple-50"
                              : "text-foreground/90 hover:bg-secondary"
                          )}
                        >
                          {item.label}
                          <MoveRight className="size-4 text-muted-foreground" aria-hidden="true" />
                        </a>
                      );
                    })}
                  </nav>
                </div>
                <Separator className="my-2" />
                <div className="flex flex-col gap-2 p-3">
                  <Button
                    variant="secondary"
                    className="w-full rounded-full"
                    onClick={onJoinStap}
                    aria-label="Find your passion"
                  >
                    Find your passion
                  </Button>
                  <Button
                    className="w-full rounded-full bg-white border-purple-500 text-black hover:bg-purple-50 flex items-center gap-2"
                    onClick={onRegister}
                    aria-label="Contact Us"
                  >
                    <div className="flex items-center justify-center w-6 h-6 rounded-full bg-purple-500">
                      <ChevronRight className="w-3 h-3 text-white" />
                      <ChevronRight className="w-3 h-3 text-white -ml-1.5" />
                    </div>
                    <span>Contact Us</span>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}