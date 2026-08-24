import { NextResponse } from "next/server";

type ConsultationPayload = {
  fullName: string;
  email: string;
  phone: string;
  helpWith: string;
  preferredContact: "email" | "phone" | "text";
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[0-9+\-()\s]{7,20}$/;

function validate(body: Partial<ConsultationPayload>): string[] {
  const errors: string[] = [];

  if (!body.fullName || body.fullName.trim().length < 2) {
    errors.push("fullName");
  }
  if (!body.email || !EMAIL_RE.test(body.email)) {
    errors.push("email");
  }
  if (!body.phone || !PHONE_RE.test(body.phone)) {
    errors.push("phone");
  }
  if (!body.helpWith || body.helpWith.trim().length < 5) {
    errors.push("helpWith");
  }
  if (!body.preferredContact || !["email", "phone", "text"].includes(body.preferredContact)) {
    errors.push("preferredContact");
  }

  return errors;
}

export async function POST(request: Request) {
  let body: Partial<ConsultationPayload>;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  const errors = validate(body);
  if (errors.length > 0) {
    return NextResponse.json({ ok: false, message: "Please check the highlighted fields.", fields: errors }, { status: 422 });
  }

  // In production this would hand off to the automation pipeline described in the
  // lead follow-up diagram (n8n webhook -> validation -> CRM -> notifications).
  console.log("New consultation request received:", {
    fullName: body.fullName,
    email: body.email,
    preferredContact: body.preferredContact,
  });

  return NextResponse.json({ ok: true, message: "Request received." }, { status: 200 });
}
