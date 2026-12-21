"use server";

import { z } from "zod";

export type WaitlistState =
  { status: "idle" } | { status: "success" } | { status: "error"; error: "invalid_email" | "server" };

const emailSchema = z.string().trim().toLowerCase().email().max(254);

/**
 * Validates on the server whatever the browser sent: the client form uses
 * noValidate so errors render in the page language rather than the
 * browser's. Works without JavaScript through a plain form POST.
 */
export async function joinWaitlist(_prev: WaitlistState, formData: FormData): Promise<WaitlistState> {
  // Honeypot: hidden from people, filled in by bots. Pretend it worked.
  if (formData.get("company")) return { status: "success" };

  const email = emailSchema.safeParse(formData.get("email"));
  if (!email.success) return { status: "error", error: "invalid_email" };

  try {
    await storeSignup(email.data);
  } catch (error) {
    console.error("[waitlist] failed to store signup:", error instanceof Error ? error.message : error);
    return { status: "error", error: "server" };
  }
  return { status: "success" };
}

/**
 * Forwards the signup to WAITLIST_WEBHOOK_URL (a CRM, Zapier, a Slack
 * workflow). Without one configured, e.g. in local dev, it stores nothing.
 * Email addresses are never logged.
 */
async function storeSignup(email: string): Promise<void> {
  const url = process.env.WAITLIST_WEBHOOK_URL;
  if (!url) {
    console.warn("[waitlist] WAITLIST_WEBHOOK_URL is not set; signup was not stored.");
    return;
  }

  const response = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ email, source: "trendwall-landing" }),
    signal: AbortSignal.timeout(5_000),
  });
  if (!response.ok) throw new Error(`webhook responded ${response.status}`);
}
