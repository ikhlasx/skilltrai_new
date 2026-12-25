import { NextRequest, NextResponse } from "next/server";
import { auditSchema } from "@/lib/audit";
import { escapeHtml, sendLeadEmails } from "@/lib/email";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);

  // Hidden field that only bots fill in: accept quietly and drop.
  if (body?.website) return NextResponse.json({ success: true });

  const parsed = auditSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Please check the form and try again." }, { status: 400 });
  }

  const lead = parsed.data;
  const rows = [
    ["Name", lead.name],
    ["Business", lead.business],
    ["Email", lead.email],
    ["Phone / WhatsApp", lead.phone],
    ["Industry", lead.industry],
    ["Team size", lead.teamSize],
    ["Biggest bottleneck", lead.bottleneck],
  ]
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 16px 8px 0;color:#6b7280;vertical-align:top;">${label}</td><td style="padding:8px 0;white-space:pre-wrap;">${escapeHtml(value)}</td></tr>`
    )
    .join("");

  try {
    await sendLeadEmails({
      to: lead.email,
      admin: {
        subject: `Free AI Audit request: ${lead.business.replace(/\s+/g, " ")}`,
        html: `<div style="font-family:Arial,sans-serif;max-width:600px;"><h1 style="font-size:20px;">New Free AI Audit request</h1><table>${rows}</table></div>`,
      },
      confirmation: {
        subject: "We've received your Free AI Audit request",
        html: `<div style="font-family:Arial,sans-serif;max-width:600px;"><p>Hi ${escapeHtml(lead.name)},</p><p>Thanks for requesting a free 45-minute AI audit for <strong>${escapeHtml(lead.business)}</strong>.</p><p>If you haven't booked a time yet, we'll contact you within 1–2 business days to arrange one. Before the call, it helps to list the tools your team uses and the tasks that take up the most time.</p><p>You can reply to this email or write to hello@skilltrai.com with any questions.</p><p>The Skilltrai Team</p></div>`,
      },
    });
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Audit request error:", err);
    return NextResponse.json(
      { error: "We couldn't send your request. Please try again or email hello@skilltrai.com." },
      { status: 500 }
    );
  }
}
