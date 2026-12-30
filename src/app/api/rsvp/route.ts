import { NextResponse } from "next/server";

interface RsvpPayload {
  name?: string;
  attending?: boolean;
  guests?: number;
  message?: string;
}

export async function POST(request: Request) {
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json(
      { error: "GOOGLE_SHEETS_WEBHOOK_URL is not configured" },
      { status: 500 }
    );
  }

  let body: RsvpPayload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  if (!name) {
    return NextResponse.json({ error: "Name is required" }, { status: 400 });
  }

  const attending = Boolean(body.attending);
  const guests = attending && typeof body.guests === "number" ? Math.max(0, Math.min(10, body.guests)) : 0;
  const message = typeof body.message === "string" ? body.message.trim() : "";

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        attending: attending ? "سيحضر" : "لن يتمكن من الحضور",
        guests,
        message,
        submittedAt: new Date().toLocaleString("ar-EG", { timeZone: "Africa/Cairo" }),
      }),
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: "Failed to save to Google Sheets" },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to reach Google Sheets webhook" },
      { status: 502 }
    );
  }
}
