// Owner notifications for paid bookings.
//
// Email works out of the box via the Resend HTTP API (no extra npm packages):
//   1. Create a free account at https://resend.com and get an API key.
//   2. Set RESEND_API_KEY and OWNER_NOTIFY_EMAIL in your environment.
// Until a sending domain is verified in Resend, NOTIFY_FROM_EMAIL can stay
// unset and the default onboarding sender is used.
//
// WhatsApp: automatic WhatsApp delivery needs the Meta WhatsApp Cloud API
// (business verification + phone number setup). Once that exists, implement
// sendWhatsAppNotification below and it will be called alongside email.

const sentIntents = new Set<string>();

export function isEmailNotifyConfigured() {
  return Boolean(process.env.RESEND_API_KEY && process.env.OWNER_NOTIFY_EMAIL);
}

/**
 * Sends the paid-booking alert to the owner. Safe to call more than once per
 * payment intent — repeats within the same server instance are skipped.
 */
export async function notifyOwnerBookingPaid(input: {
  paymentIntentId: string;
  reference?: string;
  amountAed?: number;
  summary: string;
}) {
  if (sentIntents.has(input.paymentIntentId)) return;
  sentIntents.add(input.paymentIntentId);

  const results = await Promise.allSettled([
    sendEmailNotification(input),
    sendWhatsAppNotification(input),
  ]);
  for (const result of results) {
    if (result.status === "rejected") {
      console.error("Booking notification failed:", result.reason);
    }
  }
}

async function sendEmailNotification(input: {
  reference?: string;
  amountAed?: number;
  summary: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.OWNER_NOTIFY_EMAIL;
  if (!apiKey || !to) return;

  const from = process.env.NOTIFY_FROM_EMAIL || "HomeSalon24 <onboarding@resend.dev>";
  const parts = input.summary.split(" | ").filter(Boolean);
  const amountLine =
    input.amountAed != null ? `PAID: AED ${input.amountAed.toLocaleString("en-US")}` : "PAID in full";

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject: `✅ Paid booking ${input.reference ?? ""} — ${amountLine}`.trim(),
      text: [
        "New FULLY PAID appointment from homesalon24.ae",
        "",
        amountLine,
        "",
        ...parts,
        "",
        "Assign your team and confirm the arrival time with the client on WhatsApp.",
      ].join("\n"),
    }),
    cache: "no-store",
  });
  if (!response.ok) {
    const body = await response.text().catch(() => "");
    throw new Error(`Resend API ${response.status}: ${body.slice(0, 300)}`);
  }
}

// Placeholder — wire up the Meta WhatsApp Cloud API here when ready:
// POST https://graph.facebook.com/v20.0/{PHONE_NUMBER_ID}/messages with a
// template message to the owner's number, using WHATSAPP_CLOUD_TOKEN and
// WHATSAPP_PHONE_NUMBER_ID env vars.
async function sendWhatsAppNotification(_input: { summary: string }) {
  return;
}
