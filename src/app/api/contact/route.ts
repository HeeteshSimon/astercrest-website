import { NextResponse, type NextRequest } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/contact-schema";
import { rateLimit } from "@/lib/server/rate-limit";
import { renderEnquiryEmail } from "@/lib/server/email";
import { site } from "@/content/site";

const MIN_FILL_MS = 3_000; // humans take longer than this to complete the form
const MAX_BODY_BYTES = 20_000;

function json(status: number, body: Record<string, unknown>, headers?: HeadersInit) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

export async function POST(request: NextRequest) {
  // Same-origin check: browsers always send Origin on cross-site POSTs.
  const origin = request.headers.get("origin");
  if (origin) {
    try {
      if (new URL(origin).host !== request.headers.get("host")) {
        return json(403, { ok: false, error: "forbidden" });
      }
    } catch {
      return json(403, { ok: false, error: "forbidden" });
    }
  }

  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_BODY_BYTES) return json(413, { ok: false, error: "too_large" });

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  const limited = rateLimit(`contact:${ip}`);
  if (!limited.ok) {
    return json(
      429,
      { ok: false, error: "rate_limited", message: "Too many enquiries from this connection. Please try again later." },
      { "Retry-After": String(limited.retryAfter) },
    );
  }

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return json(400, { ok: false, error: "invalid_json" });
  }

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    // A filled honeypot means a bot: respond as if accepted so it learns nothing.
    if (raw && typeof raw === "object" && "website" in raw && (raw as { website?: unknown }).website) {
      return json(200, { ok: true });
    }
    return json(422, {
      ok: false,
      error: "validation",
      fields: parsed.error.issues.map((i) => ({ path: i.path.join("."), message: i.message })),
    });
  }

  const data = parsed.data;
  if (Date.now() - data.startedAt < MIN_FILL_MS) {
    return json(200, { ok: true }); // too fast to be human; silently drop
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY is not set; enquiry not sent.");
    return json(503, {
      ok: false,
      error: "not_configured",
      message: `The contact form is not available right now. Please email us at ${site.email}.`,
    });
  }

  const to = process.env.CONTACT_TO_EMAIL || site.email;
  const from = process.env.CONTACT_FROM_EMAIL || "AsterCrest Website <onboarding@resend.dev>";
  const { html, text } = renderEnquiryEmail(data, {
    ip,
    userAgent: request.headers.get("user-agent") ?? "unknown",
  });

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: data.email,
      subject: `New enquiry: ${data.service} from ${data.name}${data.company ? ` (${data.company})` : ""}`.slice(0, 200),
      html,
      text,
    });
    if (error) {
      console.error("[contact] Resend error:", error.name, error.message);
      return json(502, {
        ok: false,
        error: "send_failed",
        message: `We couldn't send your enquiry. Please try again or email us at ${site.email}.`,
      });
    }
  } catch (err) {
    console.error("[contact] Unexpected error sending email:", err instanceof Error ? err.message : err);
    return json(502, {
      ok: false,
      error: "send_failed",
      message: `We couldn't send your enquiry. Please try again or email us at ${site.email}.`,
    });
  }

  return json(200, { ok: true });
}

export function GET() {
  return json(405, { ok: false, error: "method_not_allowed" }, { Allow: "POST" });
}
