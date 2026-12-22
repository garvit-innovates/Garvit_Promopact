import { NextResponse } from "next/server";
import { exportEnquirySchema, formatZodErrors } from "@/lib/validations";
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
    fullName: sanitizeString(body.fullName),
    businessEmail: sanitizeString(body.businessEmail),
    companyName: sanitizeString(body.companyName),
    country: sanitizeString(body.country),
    phone: sanitizeString(body.phone),
    productOfInterest: sanitizeString(body.productOfInterest),
    estimatedQuantity: sanitizeString(body.estimatedQuantity),
    message: sanitizeString(body.message),
  };

  const parsed = exportEnquirySchema.safeParse(sanitizedInput);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        message: "Please review the highlighted export enquiry fields.",
        errors: formatZodErrors(parsed.error),
      },
      { status: 422 }
    );
  }

  try {
    const result = await processEnquiry({
      type: "export",
      payload: parsed.data,
    });

    return NextResponse.json(
      {
        success: true,
        message:
          result.mode === "live_integration"
            ? "Your export enquiry has been received and forwarded to our export desk."
            : "Your export enquiry was validated and recorded on the server. (Email/CRM integration credentials are not yet configured in this environment.)",
        referenceId: result.referenceId,
        receivedAt: result.receivedAt,
        mode: result.mode,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[API /api/export-enquiry] Error processing enquiry:", error);
    return NextResponse.json(
      {
        success: false,
        message:
          "We could not process your export enquiry due to a server storage/dispatch error. Please contact us directly by phone or email.",
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    {
      success: false,
      message:
        "Method not allowed. Submit export requests using POST /api/export-enquiry.",
    },
    { status: 405 }
  );
}
