import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

export const wrap = "mx-auto w-full max-w-[1440px] px-5 md:px-10";

const buttonStyles = {
  volt: "bg-volt text-ink hover:bg-white",
  dark: "bg-panel/90 text-white hover:bg-white hover:text-ink",
  light: "bg-white text-plum hover:bg-plum hover:text-white",
};

export const buttonClass = (variant: keyof typeof buttonStyles = "volt") =>
  cn(
    "inline-flex min-h-[52px] items-center justify-center gap-2 rounded-[7px] px-5 font-label text-sm font-medium uppercase tracking-tight transition-colors duration-200",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-volt",
    buttonStyles[variant]
  );

export function ButtonLink({
  href,
  variant,
  className,
  children,
}: {
  href: string;
  variant?: keyof typeof buttonStyles;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className={cn(buttonClass(variant), className)}>
      {children}
    </Link>
  );
}

export function Label({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <p className={cn("flex items-center gap-2 font-label text-[13px] uppercase tracking-tight", className)}>
      <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
      {children}
    </p>
  );
}

/** Decorative artwork rendered from the Skilltrai logo mark. */
export function Art({ name, priority, className }: { name: "hero" | "foot" | "mark" | "card"; priority?: boolean; className?: string }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <Image src={`/art/${name}.webp`} alt="" fill priority={priority} sizes="100vw" quality={90} className={cn("sk-drift object-cover", className)} />
    </div>
  );
}

/** Segmented control used on the example panels. */
export function Tabs({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly string[];
  value: number;
  onChange: (index: number) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex w-fit max-w-full rounded-[7px] bg-mist p-1">
      {options.map((option, i) => (
        <button
          key={option}
          type="button"
          aria-pressed={i === value}
          onClick={() => onChange(i)}
          className={cn(
            "min-h-11 rounded-[5px] px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-volt sm:px-5 sm:text-base",
            i === value ? "bg-plum text-white" : "text-plum hover:bg-white"
          )}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
