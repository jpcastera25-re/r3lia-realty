import { NextRequest, NextResponse } from "next/server";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

function readField(body: Record<string, unknown>, field: string) {
  const value = body[field];
  return typeof value === "string" ? value.trim() : "";
}

const htmlEntities: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
};

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => htmlEntities[character]);
}

export async function POST(req: NextRequest) {
  const body: unknown = await req.json().catch(() => null);

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ message: "Invalid request body." }, { status: 400 });
  }

  const fields = body as Record<string, unknown>;

  // Report success to automated submissions without contacting the provider.
  if (readField(fields, "companyWebsite")) {
    return NextResponse.json({ ok: true });
  }

  const fullName = readField(fields, "fullName");
  const email = readField(fields, "email");
  const message = readField(fields, "message");

  if (
    !fullName ||
    fullName.length > 120 ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+$/.test(email) ||
    !message ||
    message.length > 4000
  ) {
    return NextResponse.json(
      { message: "Provide your name, a valid email address, and a message." },
      { status: 400 }
    );
  }

  const token = process.env.POSTMARK_SERVER_TOKEN ?? process.env.POSTMARK_API_KEY;

  if (!token) {
    return NextResponse.json(
      { message: "We couldn’t send your message. Please email " + site.contact.email + " directly." },
      { status: 503 }
    );
  }

  const topic = readField(fields, "inquiryIntent").replace(/\s+/g, " ").slice(0, 120) || "General inquiry";
  const source = readField(fields, "sourcePage").slice(0, 120) || "Website";
  const phone = readField(fields, "phone").slice(0, 50);
  const lines = [
    ["Source", source],
    ["Name", fullName],
    ["Email", email],
    ["Topic", topic]
  ];
  if (phone) {
    lines.push(["Phone", phone]);
  }

  const textBody = lines.map(([key, value]) => key + ": " + value).join("\n") + "\n\nMessage:\n" + message;
  const htmlBody = '<div style="font-family:sans-serif">' +
    lines.map(([key, value]) => "<p><strong>" + key + ":</strong> " + escapeHtml(value) + "</p>").join("") +
    '<p><strong>Message</strong></p><p style="white-space:pre-wrap">' + escapeHtml(message) + "</p></div>";

  const response = await fetch("https://api.postmarkapp.com/email", {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      "X-Postmark-Server-Token": token
    },
    body: JSON.stringify({
      From: process.env.POSTMARK_FROM_EMAIL ?? "R3LIA Realty <" + site.contact.email + ">",
      To: process.env.INQUIRY_TO_EMAIL ?? site.contact.email,
      Subject: "[R3LIA] " + topic + " — " + fullName.replace(/\s+/g, " "),
      HtmlBody: htmlBody,
      TextBody: textBody,
      ReplyTo: email,
      MessageStream: process.env.POSTMARK_MESSAGE_STREAM ?? "outbound"
    })
  }).catch(() => null);

  if (!response?.ok) {
    return NextResponse.json(
      { message: "We couldn’t send your message. Please email " + site.contact.email + " directly." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
