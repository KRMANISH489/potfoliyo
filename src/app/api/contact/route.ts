import { NextRequest, NextResponse } from "next/server";
import { SITE_CONFIG } from "@/lib/constants";

/**
 * POST /api/contact
 * Forwards the lead to Google Apps Script (Sheet + email notification).
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, projectType, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const sheetsUrl =
      process.env.GOOGLE_SHEETS_WEBAPP_URL ||
      "https://script.google.com/macros/s/AKfycbxcQ0XQiu37cPbDIvTV8NJOmjNdMsqDghtvMRdEAZjEbu9eOv5DFneNth9AuHN6nUd33Q/exec";

    const payload = {
      name: String(name).trim(),
      email: String(email).trim(),
      phone: phone ? String(phone).trim() : "",
      projectType: projectType ? String(projectType).trim() : "",
      message: String(message).trim(),
      source: SITE_CONFIG.siteUrl,
    };

    const response = await fetch(sheetsUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      redirect: "follow",
    });

    if (!response.ok) {
      return NextResponse.json({ error: "Could not save your message." }, { status: 502 });
    }

    // Apps Script may return text/plain JSON
    const text = await response.text();
    try {
      const data = JSON.parse(text) as { success?: boolean; error?: string };
      if (data.success === false) {
        return NextResponse.json(
          { error: data.error || "Could not save your message." },
          { status: 502 }
        );
      }
    } catch {
      // Some deployments return empty/HTML after redirect — treat OK status as success
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Could not send your message." }, { status: 500 });
  }
}
