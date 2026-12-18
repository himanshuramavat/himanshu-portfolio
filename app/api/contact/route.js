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

const buildEmailHtml = ({ name, email, inquiryType, message, replySubject }) => {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeInquiryType = escapeHtml(inquiryType);
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, "<br />");
  const mailtoHref = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(`Re: ${replySubject}`)}`;

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>New Portfolio Inquiry</title>
  </head>
  <body style="margin:0;padding:0;background-color:#F8F7F4;color:#141413;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#F8F7F4;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;background-color:#FFFFFF;border:1px solid #E7E5E0;border-top:3px solid #3B5B84;border-radius:12px;overflow:hidden;">
            <tr>
              <td style="padding:28px 28px 20px;border-bottom:1px solid #E7E5E0;">
                <p style="margin:0 0 8px;font-size:11px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;color:#3B5B84;">
                  ${safeInquiryType}
                </p>
                <h1 style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:26px;font-weight:400;line-height:1.25;color:#141413;">
                  New message from ${safeName}
                </h1>
              </td>
            </tr>
            <tr>
              <td style="padding:20px 28px 0;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#F8F7F4;border:1px solid #E7E5E0;border-radius:8px;">
                  <tr>
                    <td style="padding:12px 16px;border-bottom:1px solid #E7E5E0;width:110px;font-size:11px;text-transform:uppercase;letter-spacing:0.06em;color:#57534E;">
                      Sender
                    </td>
                    <td style="padding:12px 16px;border-bottom:1px solid #E7E5E0;font-size:14px;font-weight:500;color:#141413;">
                      ${safeName}
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:12px 16px;width:110px;font-size:11px;text-transform:uppercase;letter-spacing:0.06em;color:#57534E;">
                      Email
                    </td>
                    <td style="padding:12px 16px;font-size:14px;color:#141413;">
                      <a href="mailto:${safeEmail}" style="color:#3B5B84;text-decoration:underline;">${safeEmail}</a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:24px 28px;">
                <p style="margin:0 0 8px;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;color:#57534E;">
                  Message
                </p>
                <div style="margin:0;font-size:15px;line-height:1.65;color:#141413;">
                  ${safeMessage}
                </div>
                <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin-top:24px;">
                  <tr>
                    <td style="border-radius:8px;background-color:#141413;">
                      <a href="${mailtoHref}" style="display:inline-block;padding:11px 20px;font-size:13px;font-weight:600;color:#F8F7F4;text-decoration:none;border-radius:8px;">
                        Reply to ${safeName} &rarr;
                      </a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:16px 28px;background-color:#F8F7F4;border-top:1px solid #E7E5E0;font-size:12px;color:#57534E;">
                Sent via the contact form on
                <a href="https://himanshuramavat.in/contact" style="color:#3B5B84;text-decoration:none;">himanshuramavat.in</a>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
};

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

  const htmlBody = buildEmailHtml({
    name,
    email,
    inquiryType,
    message,
    replySubject: subject,
  });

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
