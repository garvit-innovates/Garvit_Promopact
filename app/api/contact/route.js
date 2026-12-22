import { NextResponse } from "next/server";
import { contactSchema, formatZodErrors } from "@/lib/validations";
import { processEnquiry } from "@/lib/enquiry-storage";
import { sanitizeString } from "@/lib/utils";

export const runtime = "nodejs";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Invalid JSON request body. Please check your submission and try again.",
      },
      { status: 400 }
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      {
        success: false,
        message: "Request payload must be a valid JSON object.",
      },
      { status: 400 }
    );
  }

  const sanitizedInput = {
    name: sanitizeString(body.name),
    email: sanitizeString(body.email),
    phone: sanitizeString(body.phone),
    company: sanitizeString(body.company),
    subject: sanitizeString(body.subject),
    message: sanitizeString(body.message),
  };

  const parsed = contactSchema.safeParse(sanitizedInput);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        message: "Please correct the highlighted fields and resubmit.",
        errors: formatZodErrors(parsed.error),
      },
      { status: 422 }
    );
  }

  try {
    const result = await processEnquiry({
      type: "contact",
      payload: parsed.data,
    });

    return NextResponse.json(
      {
        success: true,
        message:
          result.mode === "live_integration"
            ? "Your business enquiry has been received and forwarded to our team."
            : "Your enquiry was validated and recorded on the server. (Email/CRM integration credentials are not yet configured in this environment.)",
        referenceId: result.referenceId,
        receivedAt: result.receivedAt,
        mode: result.mode,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[API /api/contact] Error processing enquiry:", error);
    return NextResponse.json(
      {
        success: false,
        message:
          "We could not process your enquiry due to a server storage/dispatch error. Please reach us directly by phone or email.",
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    {
      success: false,
      message: "Method not allowed. Submit enquiries using POST /api/contact.",
    },
    { status: 405 }
  );
}
