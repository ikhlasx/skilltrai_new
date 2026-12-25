"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { buttonClass } from "@/components/site/ui";
import { auditSchema, INDUSTRIES, TEAM_SIZES, type AuditRequest } from "@/lib/audit";
import { BOOKING_URL } from "@/lib/site";

const control =
  "min-h-[52px] w-full rounded-[7px] border border-[#8d80ad] bg-white px-4 py-3 text-base text-plum placeholder:text-plum-soft focus:border-transparent focus:outline-none focus:ring-2 focus:ring-[#8a2be8] aria-invalid:border-red-600";

function bookingLink(lead: AuditRequest) {
  const url = new URL(BOOKING_URL);
  url.searchParams.set("name", lead.name);
  url.searchParams.set("email", lead.email);
  return url.toString();
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-base">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

export default function AuditForm() {
  const [lead, setLead] = React.useState<AuditRequest | null>(null);
  const [serverError, setServerError] = React.useState("");
  const honeypot = React.useRef<HTMLInputElement>(null);
  const doneRef = React.useRef<HTMLDivElement>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AuditRequest>({ resolver: zodResolver(auditSchema) });

  React.useEffect(() => {
    if (lead) doneRef.current?.focus();
  }, [lead]);

  const onSubmit = async (values: AuditRequest) => {
    setServerError("");
    try {
      const res = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website: honeypot.current?.value }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        setServerError(data?.error ?? "Something went wrong. Please try again.");
        return;
      }
      setLead(values);
    } catch {
      setServerError("We couldn't reach the server. Check your connection and try again.");
    }
  };

  if (lead) {
    return (
      <div ref={doneRef} tabIndex={-1} className="self-start rounded-[15px] bg-mist p-6 text-plum outline-none md:p-10">
        {BOOKING_URL ? (
          <>
            <h2 className="text-3xl">Request received. Now pick a time.</h2>
            <iframe
              src={bookingLink(lead)}
              title="Choose a time for your audit"
              className="mt-6 h-[700px] w-full rounded-[10px] bg-white"
            />
            <p className="mt-4 text-sm text-plum-soft">
              Calendar not loading?{" "}
              <a href={bookingLink(lead)} target="_blank" rel="noopener noreferrer" className="underline">
                Open it in a new tab
              </a>
            </p>
          </>
        ) : (
          <>
            <h2 className="text-3xl">Request received</h2>
            <p className="mt-3 leading-relaxed text-plum-soft">
              Thanks, {lead.name}. We’ll contact you within 1–2 business days to arrange your audit for {lead.business}.
            </p>
          </>
        )}
      </div>
    );
  }

  const field = (id: keyof AuditRequest) => ({
    id,
    "aria-invalid": errors[id] ? true : undefined,
    "aria-describedby": errors[id] ? `${id}-error` : undefined,
    className: control,
    ...register(id),
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5 self-start rounded-[15px] bg-mist p-6 text-plum md:p-10">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Your name" error={errors.name?.message}>
          <input type="text" autoComplete="name" {...field("name")} />
        </Field>
        <Field id="business" label="Business name" error={errors.business?.message}>
          <input type="text" autoComplete="organization" {...field("business")} />
        </Field>
        <Field id="email" label="Email" error={errors.email?.message}>
          <input type="email" autoComplete="email" {...field("email")} />
        </Field>
        <Field id="phone" label="Phone / WhatsApp" error={errors.phone?.message}>
          <input type="tel" autoComplete="tel" {...field("phone")} />
        </Field>
        <Field id="industry" label="Industry" error={errors.industry?.message}>
          <select defaultValue="" {...field("industry")}>
            <option value="" disabled>Select</option>
            {INDUSTRIES.map((v) => <option key={v}>{v}</option>)}
          </select>
        </Field>
        <Field id="teamSize" label="Team size" error={errors.teamSize?.message}>
          <select defaultValue="" {...field("teamSize")}>
            <option value="" disabled>Select</option>
            {TEAM_SIZES.map((v) => <option key={v}>{v}</option>)}
          </select>
        </Field>
      </div>
      <Field id="bottleneck" label="What manual task slows your team down most?" error={errors.bottleneck?.message}>
        <textarea rows={4} placeholder="For example: we copy WhatsApp orders into Excel by hand" {...field("bottleneck")} />
      </Field>

      <input ref={honeypot} type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      {serverError && (
        <p role="alert" className="rounded-[7px] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {serverError}
        </p>
      )}

      <button type="submit" disabled={isSubmitting} className={`${buttonClass("volt")} w-full hover:bg-plum hover:text-white disabled:opacity-60`}>
        {isSubmitting ? "Sending…" : BOOKING_URL ? "Continue to booking" : "Request my free audit"}
      </button>
      <p className="text-sm text-plum-soft">We’ll only use these details to arrange and prepare for your audit.</p>
    </form>
  );
}
