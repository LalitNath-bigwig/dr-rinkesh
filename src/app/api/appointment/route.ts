import { NextResponse } from "next/server";

// Receives appointment requests from the booking form.
// TODO: forward to the clinic's CRM, email or a Google Sheet. Right now it only validates and logs.
export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const phone = typeof body?.phone === "string" ? body.phone.replace(/[^\d+]/g, "") : "";

  if (!name || phone.replace(/\D/g, "").length < 10) {
    return NextResponse.json({ error: "Name and a 10-digit phone number are required." }, { status: 400 });
  }

  console.log("[appointment]", {
    name,
    phone,
    concern: body?.concern,
    location: body?.location,
    message: body?.message,
    at: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true });
}
