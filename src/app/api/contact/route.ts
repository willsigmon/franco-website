import { NextResponse } from "next/server";
import { validateContact, type ContactPayload } from "@/lib/contact";

export const runtime = "nodejs";

export async function POST(req: Request) {
  let body: Partial<ContactPayload>;

  try {
    body = (await req.json()) as Partial<ContactPayload>;
  } catch {
    return NextResponse.json(
      { ok: false, errors: ["Invalid request body."] },
      { status: 400 },
    );
  }

  const errors = validateContact(body);
  if (errors.length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  const payload: ContactPayload = {
    name: body.name ?? "",
    phone: body.phone ?? "",
    email: body.email,
    address: body.address,
    damageType: body.damageType ?? "",
    emergencyLevel: body.emergencyLevel ?? "",
    message: body.message ?? "",
    submittedAt: new Date().toISOString(),
  };

  // STUB: in production this would route to a CRM, dispatch, or email provider.
  console.log("[/api/contact] new submission:", payload);

  return NextResponse.json({ ok: true, id: payload.submittedAt });
}
