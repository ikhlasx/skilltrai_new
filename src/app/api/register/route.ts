import { Resend } from 'resend';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { fullName, email, phone, education, courseInterest, experience, goal, sessionDate, sessionTime } = body;

    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json({ error: 'Email service not configured. Please set RESEND_API_KEY.' }, { status: 500 });
    }
    if (!process.env.ADMIN_EMAIL) {
      return NextResponse.json({ error: 'Admin email not configured. Please set ADMIN_EMAIL.' }, { status: 500 });
    }

    const resend = new Resend(process.env.RESEND_API_KEY);
    const fromEmail = process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev';
    const adminEmail = process.env.ADMIN_EMAIL;

    const adminHtml = `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;">
        <div style="background:#7c3aed;color:white;padding:24px;border-radius:8px 8px 0 0;">
          <h1 style="margin:0;font-size:20px;">New Registration — Skilltrai</h1>
        </div>
        <div style="background:#f9fafb;padding:24px;border:1px solid #e5e7eb;border-top:none;border-radius:0 0 8px 8px;">
          <table style="width:100%;border-collapse:collapse;">
            <tr><td style="padding:8px 0;color:#6b7280;width:140px;">Name</td><td style="padding:8px 0;font-weight:600;">${fullName}</td></tr>
            <tr><td style="padding:8px 0;color:#6b7280;">Email</td><td style="padding:8px 0;"><a href="mailto:${email}">${email}</a></td></tr>
            <tr><td style="padding:8px 0;color:#6b7280;">Phone</td><td style="padding:8px 0;">${phone}</td></tr>
            <tr><td style="padding:8px 0;color:#6b7280;">Education</td><td style="padding:8px 0;">${education || '—'}</td></tr>
            <tr><td style="padding:8px 0;color:#6b7280;">Course</td><td style="padding:8px 0;color:#7c3aed;font-weight:600;">${courseInterest}</td></tr>
            <tr><td style="padding:8px 0;color:#6b7280;">Experience</td><td style="padding:8px 0;text-transform:capitalize;">${experience}</td></tr>
            <tr><td style="padding:8px 0;color:#6b7280;">Session Date</td><td style="padding:8px 0;font-weight:600;">${sessionDate}</td></tr>
            <tr><td style="padding:8px 0;color:#6b7280;">Session Time</td><td style="padding:8px 0;font-weight:600;">${sessionTime}</td></tr>
            <tr><td style="padding:8px 0;color:#6b7280;vertical-align:top;">Goal</td><td style="padding:8px 0;">${goal || '—'}</td></tr>
          </table>
        </div>
      </div>
    `;

    const userHtml = `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;">
        <div style="background:#7c3aed;color:white;padding:24px;border-radius:8px 8px 0 0;">
          <h1 style="margin:0;font-size:20px;">Application Received!</h1>
        </div>
        <div style="background:#f9fafb;padding:24px;border:1px solid #e5e7eb;border-top:none;border-radius:0 0 8px 8px;">
          <p>Hi <strong>${fullName}</strong>,</p>
          <p>Thank you for applying to <strong>Skilltrai</strong>! We've received your application for the <strong>${courseInterest}</strong> course.</p>
          <div style="background:#ede9fe;border-radius:8px;padding:16px;margin:16px 0;">
            <p style="margin:0 0 4px;color:#6b7280;font-size:13px;">Your preferred session</p>
            <p style="margin:0;font-weight:600;color:#5b21b6;">${sessionDate} at ${sessionTime}</p>
          </div>
          <p>Our team will review your application and reach out within 1–2 business days with the next steps.</p>
          <p style="color:#6b7280;margin-top:24px;">The Skilltrai Team</p>
        </div>
      </div>
    `;

    await Promise.all([
      resend.emails.send({
        from: `Skilltrai <${fromEmail}>`,
        to: adminEmail,
        subject: `New Registration: ${fullName} — ${courseInterest}`,
        html: adminHtml,
      }),
      resend.emails.send({
        from: `Skilltrai <${fromEmail}>`,
        to: email,
        subject: 'Application Received — Skilltrai',
        html: userHtml,
      }),
    ]);

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Registration API error:', err);
    return NextResponse.json({ error: 'Failed to submit registration. Please try again.' }, { status: 500 });
  }
}
