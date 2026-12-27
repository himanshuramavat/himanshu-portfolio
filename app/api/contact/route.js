import { NextResponse } from "next/server";
import site from "@/data/site.json";
import { INQUIRY_TYPES } from "@/lib/contact-constants";

const RESEND_API_URL = "https://api.resend.com/emails";
const TURNSTILE_VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_INQUIRY_TYPES = new Set(INQUIRY_TYPES);
const BLOCKED_EMAIL_DOMAINS = new Set([
  "example.com",
  "example.org",
  "example.net",
  "test.com",
  "invalid",
  "localhost",
]);

const MAX_PAYLOAD_BYTES = 16 * 1024;
const MIN_FILL_TIME_MS = 2500;
const MAX_FILL_TIME_MS = 24 * 60 * 60 * 1000;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 3;
const RATE_LIMIT_MAX_KEYS = 5000;

// Best-effort in-memory sliding window per warm serverless instance.
const rateLimitStore = new Map();

const cleanHeader = (value = "") => String(value).replace(/[\r\n]+/g, " ").trim();

const escapeHtml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const getAllowedHosts = () => {
  const hosts = new Set();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://himanshuramavat.in";
  try {
    const parsed = new URL(siteUrl);
    hosts.add(parsed.hostname.toLowerCase());
    if (!parsed.hostname.startsWith("www.")) {
      hosts.add(`www.${parsed.hostname.toLowerCase()}`);
    }
  } catch {
    hosts.add("himanshuramavat.in");
    hosts.add("www.himanshuramavat.in");
  }

  if (process.env.NODE_ENV !== "production") {
    hosts.add("localhost");
    hosts.add("127.0.0.1");
  }
  return hosts;
};

const isAllowedOrigin = (request) => {
  const allowedHosts = getAllowedHosts();
  const origin = request.headers.get("origin");
  const referer = request.headers.get("referer");
  const candidate = origin || referer;
  if (!candidate) return false;

  try {
    const hostname = new URL(candidate).hostname.toLowerCase();
    return allowedHosts.has(hostname);
  } catch {
    return false;
  }
};

const getClientIp = (request) => {
  const nfIp = request.headers.get("x-nf-client-connection-ip");
  if (nfIp) return nfIp.trim();
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  const realIp = request.headers.get("x-real-ip");
  if (realIp) return realIp.trim();
  return "unknown";
};

const isRateLimited = (ip) => {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;

  if (rateLimitStore.size > RATE_LIMIT_MAX_KEYS) {
    for (const [key, timestamps] of rateLimitStore.entries()) {
      const recent = timestamps.filter((t) => t > windowStart);
      if (recent.length === 0) rateLimitStore.delete(key);
      else rateLimitStore.set(key, recent);
    }
    // Hard cap guard if many unique IPs hit in one window.
    if (rateLimitStore.size > RATE_LIMIT_MAX_KEYS) {
      rateLimitStore.clear();
    }
  }

  const timestamps = (rateLimitStore.get(ip) || []).filter((t) => t > windowStart);
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitStore.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitStore.set(ip, timestamps);
  return false;
};

const isBlockedEmailDomain = (email) => {
  const domain = email.split("@")[1]?.toLowerCase();
  if (!domain) return true;
  for (const blocked of BLOCKED_EMAIL_DOMAINS) {
    if (domain === blocked || domain.endsWith(`.${blocked}`)) {
      return true;
    }
  }
  return false;
};

const verifyTurnstileToken = async ({ token, secret, ip }) => {
  const body = new URLSearchParams({
    secret,
    response: token,
  });
  if (ip && ip !== "unknown") {
    body.set("remoteip", ip);
  }

  const response = await fetch(TURNSTILE_VERIFY_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString(),
  });
  const data = await response.json().catch(() => ({}));

  if (!response.ok || data?.success !== true) {
    console.warn("Turnstile verification failed:", data?.["error-codes"] || response.status);
    return false;
  }

  if (process.env.NODE_ENV === "production" && data?.hostname) {
    const allowedHosts = getAllowedHosts();
    if (!allowedHosts.has(String(data.hostname).toLowerCase())) {
      console.warn("Turnstile hostname mismatch:", data.hostname);
      return false;
    }
  }

  return true;
};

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
                <p style="margin:0 0 8px;font-size:11px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;color:#57534E;">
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
  // Layer 2: Same-origin check to reject blind cross-site / automated POSTs.
  if (!isAllowedOrigin(request)) {
    return NextResponse.json({ error: "Forbidden request origin." }, { status: 403 });
  }

  // Layer 1 (guard): Reject oversized payloads before parsing.
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > MAX_PAYLOAD_BYTES) {
    return NextResponse.json({ error: "Payload too large." }, { status: 413 });
  }

  let rawText;
  let payload;
  try {
    rawText = await request.text();
    if (rawText.length > MAX_PAYLOAD_BYTES) {
      return NextResponse.json({ error: "Payload too large." }, { status: 413 });
    }
    payload = JSON.parse(rawText);
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  // Layer 3: Honeypot & minimum form-fill timing check (silent drop so bots don't retry).
  if (payload?.botcheck) {
    return NextResponse.json({ ok: true });
  }
  const formLoadedAt = Number(payload?.form_loaded_at);
  const elapsedMs = Date.now() - formLoadedAt;
  if (
    !Number.isFinite(formLoadedAt) ||
    elapsedMs < MIN_FILL_TIME_MS ||
    elapsedMs > MAX_FILL_TIME_MS
  ) {
    return NextResponse.json({ ok: true });
  }

  // Layer 1: Strict field & inquiry_type allowlist validation.
  const name = cleanHeader(payload?.name);
  const email = cleanHeader(payload?.email);
  const inquiryType = cleanHeader(payload?.inquiry_type);
  const message = String(payload?.message || "").trim();

  if (!name || name.length > 120) {
    return NextResponse.json({ error: "Please enter a valid name." }, { status: 400 });
  }
  if (!email || email.length > 160 || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  // Layer 5: Reject reserved/placeholder test domains (e.g., testing@example.com).
  if (isBlockedEmailDomain(email)) {
    return NextResponse.json(
      { error: "Please use a real email address." },
      { status: 400 }
    );
  }
  if (!ALLOWED_INQUIRY_TYPES.has(inquiryType)) {
    return NextResponse.json({ error: "Please select a valid inquiry type." }, { status: 400 });
  }
  if (message.length < 10 || message.length > 5000) {
    return NextResponse.json(
      { error: "Please enter a message (10–5000 characters)." },
      { status: 400 }
    );
  }

  // Layer 4: Best-effort per-IP sliding-window burst rate limiting.
  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many messages sent. Please wait a few minutes before trying again." },
      { status: 429, headers: { "Retry-After": "600" } }
    );
  }

  // Layer 6: Cloudflare Turnstile server-side verification.
  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
  if (turnstileSecret) {
    const turnstileToken = String(payload?.turnstile_token || "").trim();
    if (!turnstileToken) {
      return NextResponse.json(
        { error: "Please complete the security verification." },
        { status: 400 }
      );
    }

    try {
      const verified = await verifyTurnstileToken({
        token: turnstileToken,
        secret: turnstileSecret,
        ip,
      });
      if (!verified) {
        return NextResponse.json(
          { error: "Security verification failed. Please refresh and try again." },
          { status: 403 }
        );
      }
    } catch (err) {
      console.error("Turnstile network error:", err?.message || err);
      return NextResponse.json(
        { error: "Security verification service unavailable. Please try again." },
        { status: 502 }
      );
    }
  } else if (process.env.NODE_ENV === "production") {
    console.warn("Contact API warning: TURNSTILE_SECRET_KEY is not configured.");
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
