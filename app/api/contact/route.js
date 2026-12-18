import { NextResponse } from "next/server";
import site from "@/data/site.json";

const RESEND_API_URL = "https://api.resend.com/emails";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const cleanHeader = (value = "") => String(value).replace(/[\r\n]+/g, " ").trim();

const escapeHtml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export async function POST(request) {
  let payload;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  // Silently accept honeypot submissions so bots do not retry.
  if (payload?.botcheck) {
    return NextResponse.json({ ok: true });
  }

  const name = cleanHeader(payload?.name);
  const email = cleanHeader(payload?.email);
  const inquiryType = cleanHeader(payload?.inquiry_type || "General Inquiry").slice(0, 100);
  const message = String(payload?.message || "").trim();

  if (!name || name.length > 120) {
    return NextResponse.json({ error: "Please enter a valid name." }, { status: 400 });
  }
  if (!email || email.length > 160 || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (!message || message.length > 5000) {
    return NextResponse.json({ error: "Please enter a message (max 5000 characters)." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Contact API error: RESEND_API_KEY is not configured.");
    return NextResponse.json(
      { error: "Contact service is temporarily unavailable." },
      { status: 503 }
    );
  }

  const toEmail = process.env.CONTACT_TO_EMAIL || site.contact.email;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || "Himanshu Ramavat Portfolio <onboarding@resend.dev>";

  const subject = `[Portfolio] ${inquiryType} — ${name}`;
  const textBody = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Inquiry Type: ${inquiryType}`,
    "",
    "Message:",
    message,
  ].join("\n");

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #141413; line-height: 1.6; max-width: 600px;">
      <h2 style="margin: 0 0 16px; font-size: 18px;">New Portfolio Inquiry</h2>
      <p style="margin: 0 0 6px;"><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p style="margin: 0 0 6px;"><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p style="margin: 0 0 16px;"><strong>Inquiry Type:</strong> ${escapeHtml(inquiryType)}</p>
      <hr style="border: none; border-top: 1px solid #E7E5E0; margin: 16px 0;" />
      <p style="white-space: pre-wrap; margin: 0;">${escapeHtml(message)}</p>
    </div>
  `.trim();

  try {
    const response = await fetch(RESEND_API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject,
        text: textBody,
        html: htmlBody,
      }),
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      console.error("Resend API error:", response.status, data?.name || data?.message || "unknown");
      return NextResponse.json({ error: "Failed to send message." }, { status: 502 });
    }

    return NextResponse.json({ ok: true, id: data?.id });
  } catch (err) {
    console.error("Contact API network error:", err?.message || err);
    return NextResponse.json({ error: "Failed to send message." }, { status: 502 });
  }
}
