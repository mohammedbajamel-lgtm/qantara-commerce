import { NextResponse } from "next/server";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Basic honeypot spam protection
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const platform = typeof body.platform === "string" ? body.platform.trim() : "";
    const storeUrl = typeof body.storeUrl === "string" ? body.storeUrl.trim() : "";

    if (name.length < 2 || name.length > 120 || !EMAIL_REGEX.test(email) || !platform) {
      return NextResponse.json(
        { ok: false, code: "VALIDATION_ERROR" },
        { status: 400 }
      );
    }

    const webhookUrl = process.env.WAITLIST_WEBHOOK_URL;
    if (!webhookUrl) {
      return NextResponse.json(
        { ok: false, code: "BACKEND_UNCONFIGURED" },
        { status: 503 }
      );
    }

    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "product_studio_waitlist",
        name,
        email,
        platform,
        storeUrl,
        submittedAt: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      return NextResponse.json({ ok: false, code: "UPSTREAM_ERROR" }, { status: 502 });
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch {
    return NextResponse.json({ ok: false, code: "BAD_REQUEST" }, { status: 400 });
  }
}
