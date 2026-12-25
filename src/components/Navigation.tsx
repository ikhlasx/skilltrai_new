"use client";

import * as React from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ButtonLink, buttonClass, wrap } from "@/components/site/ui";
import { AUDIT_HREF, mainNav } from "@/lib/site";
import { cn } from "@/lib/utils";

export default function Navigation() {
  const [open, setOpen] = React.useState(false);

  return (
    <header className="sk sticky top-0 z-50 w-full bg-ink text-white">
      <div className={cn(wrap, "flex h-20 items-center justify-between gap-3")}>
        <Link href="/" aria-label="Skilltrai Home" className="-ml-3 shrink-0">
          <img src="/logo.png" alt="" width={800} height={300} className="h-14 w-auto brightness-0 invert md:h-16" />
        </Link>

        <div className="flex items-center gap-2.5">
          <nav aria-label="Primary" className="hidden h-[52px] items-center rounded-[7px] bg-panel px-3 lg:flex">
            {mainNav.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="rounded-[5px] px-3 py-2 font-label text-sm font-medium uppercase tracking-tight transition-colors hover:text-volt focus-visible:outline-2 focus-visible:outline-volt"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <ButtonLink href={AUDIT_HREF} className="max-sm:min-h-11 max-sm:px-3 max-sm:text-[13px]">
            Free AI Audit
          </ButtonLink>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger aria-label="Open menu" className={cn(buttonClass("dark"), "max-sm:min-h-11 max-sm:px-3 lg:hidden")}>
              <Menu className="size-5" aria-hidden="true" />
            </SheetTrigger>
            <SheetContent side="right" aria-describedby={undefined} className="sk w-[min(340px,88vw)] border-0 bg-ink p-0 text-white">
              <SheetHeader className="px-6 pt-6 pb-2">
                <SheetTitle className="font-label text-[13px] font-normal uppercase text-white/70">Menu</SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobile" className="flex flex-col px-6">
                {mainNav.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="border-b border-white/15 py-4 text-2xl font-light tracking-tight"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
