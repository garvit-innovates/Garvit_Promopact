import crypto from "crypto";
import fs from "fs/promises";
import path from "path";

/**
 * Integration-ready enquiry persistence & dispatch adapter.
 *
 * Priority order:
 * 1. Always writes a validated JSONL record to a local server file (`.data/enquiries.jsonl`)
 *    when filesystem write is available — ensuring real server-side processing without
 *    ever fabricating success.
 * 2. If `ENQUIRY_WEBHOOK_URL` is configured, forwards the payload via HTTP POST.
 * 3. If `RESEND_API_KEY` and `ENQUIRY_TO_EMAIL` are configured, dispatches a notification
 *    email via Resend's REST API without adding extra npm dependencies.
 *
 * Production note: In ephemeral serverless environments (e.g., Vercel), configure
 * a managed database, webhook, or Resend credentials in environment variables.
 */

export function generateReferenceId(prefix) {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const randomPart = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `${prefix}-${datePart}-${randomPart}`;
}

export async function processEnquiry({ type, payload }) {
  const referenceId = generateReferenceId(type === "export" ? "EXP" : "ENQ");
  const receivedAt = new Date().toISOString();

  const record = {
    referenceId,
    type,
    receivedAt,
    payload,
  };

  const deliveryChannels = [];
  const warnings = [];

  // 1. Local structured persistence (works immediately out of the box locally)
  let persistedLocally = false;
  try {
    const storageDir = process.env.ENQUIRY_STORAGE_DIR
      ? path.resolve(process.env.ENQUIRY_STORAGE_DIR)
      : path.join(process.cwd(), ".data");
    await fs.mkdir(storageDir, { recursive: true });
    const filePath = path.join(storageDir, "enquiries.jsonl");
    await fs.appendFile(filePath, `${JSON.stringify(record)}\n`, "utf8");
    persistedLocally = true;
    deliveryChannels.push("local_log");
  } catch (err) {
    warnings.push(`Local storage unavailable: ${err.message}`);
  }

  // 2. Optional webhook integration (CRM / Slack / Zapier / Apps Script)
  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const headers = { "Content-Type": "application/json" };
      if (process.env.ENQUIRY_WEBHOOK_SECRET) {
        headers["x-webhook-secret"] = process.env.ENQUIRY_WEBHOOK_SECRET;
      }
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers,
        body: JSON.stringify(record),
      });
      if (!res.ok) {
        throw new Error(`Webhook returned HTTP ${res.status}`);
      }
      deliveryChannels.push("webhook");
    } catch (err) {
      warnings.push(`Webhook dispatch failed: ${err.message}`);
    }
  }

  // 3. Optional Resend transactional email integration
  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.ENQUIRY_TO_EMAIL;
  const fromEmail =
    process.env.ENQUIRY_FROM_EMAIL || "onboarding@resend.dev";

  if (resendApiKey && toEmail) {
    try {
      const subjectLabel =
        type === "export"
          ? `[Export Enquiry ${referenceId}] ${payload.companyName} (${payload.country})`
          : `[Business Enquiry ${referenceId}] ${payload.subject}`;

      const textLines = Object.entries(payload).map(
        ([key, value]) => `${key}: ${value}`
      );

      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          subject: subjectLabel,
          text: [
            `Reference ID: ${referenceId}`,
            `Enquiry Type: ${type}`,
            `Received At: ${receivedAt}`,
            "",
            ...textLines,
          ].join("\n"),
        }),
      });

      if (!res.ok) {
        throw new Error(`Resend API returned HTTP ${res.status}`);
      }
      deliveryChannels.push("email");
    } catch (err) {
      warnings.push(`Email dispatch failed: ${err.message}`);
    }
  }

  if (deliveryChannels.length === 0) {
    const error = new Error(
      "Unable to persist or forward enquiry. Please configure a webhook, email provider, or writable storage directory."
    );
    error.details = warnings;
    throw error;
  }

  return {
    referenceId,
    receivedAt,
    mode:
      deliveryChannels.includes("email") || deliveryChannels.includes("webhook")
        ? "live_integration"
        : "local_development_log",
    deliveryChannels,
    persistedLocally,
    warnings: warnings.length ? warnings : undefined,
  };
}
