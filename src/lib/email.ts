import { Resend } from "resend";

const ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

export function escapeHtml(value: unknown): string {
  return String(value ?? "").replace(/[&<>"']/g, (c) => ESCAPES[c]);
}

type Message = { subject: string; html: string };

/**
 * Sends the lead to the admin inbox and a confirmation to the person.
 * Resend reports failures in `error` instead of throwing, so both are checked.
 * Only a failed admin email throws: that is the one that would lose the lead.
 */
export async function sendLeadEmails({
  to,
  admin,
  confirmation,
}: {
  to: string;
  admin: Message;
  confirmation: Message;
}) {
  const { RESEND_API_KEY, ADMIN_EMAIL, RESEND_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !ADMIN_EMAIL) {
    throw new Error("RESEND_API_KEY and ADMIN_EMAIL must be set");
  }

  const resend = new Resend(RESEND_API_KEY);
  const from = `Skilltrai <${RESEND_FROM_EMAIL || "onboarding@resend.dev"}>`;

  const sent = await resend.emails.send({ from, to: ADMIN_EMAIL, replyTo: to, ...admin });
  if (sent.error) throw new Error(`Admin email failed: ${sent.error.message}`);

  try {
    const confirmed = await resend.emails.send({ from, to, ...confirmation });
    if (confirmed.error) console.error("Confirmation email failed:", confirmed.error.message);
  } catch (err) {
    console.error("Confirmation email failed:", err);
  }
}
