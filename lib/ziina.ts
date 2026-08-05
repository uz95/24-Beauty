const ZIINA_API_BASE = "https://api-v2.ziina.com/api";

export type ZiinaPaymentIntent = {
  id: string;
  status:
    | "requires_payment_instrument"
    | "pending"
    | "requires_user_action"
    | "completed"
    | "failed";
  amount: number;
  currency_code: string;
  message?: string;
  redirect_url?: string;
  latest_error?: { message?: string };
};

export function isZiinaConfigured() {
  return Boolean(process.env.ZIINA_API_KEY);
}

export function isZiinaTestMode() {
  // Payments run in Ziina test mode unless ZIINA_TEST_MODE is explicitly "false".
  return process.env.ZIINA_TEST_MODE !== "false";
}

export function depositAmountAed() {
  const parsed = Number(process.env.BOOKING_DEPOSIT_AED);
  return Number.isFinite(parsed) && parsed >= 2 ? parsed : 100;
}

async function ziinaFetch(path: string, init?: RequestInit): Promise<ZiinaPaymentIntent> {
  const apiKey = process.env.ZIINA_API_KEY;
  if (!apiKey) {
    throw new Error("ZIINA_API_KEY is not configured");
  }
  const response = await fetch(`${ZIINA_API_BASE}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      ...init?.headers,
    },
    cache: "no-store",
  });
  if (!response.ok) {
    const body = await response.text().catch(() => "");
    throw new Error(`Ziina API ${response.status}: ${body.slice(0, 300)}`);
  }
  return (await response.json()) as ZiinaPaymentIntent;
}

export function createPaymentIntent(input: {
  amountFils: number;
  message: string;
  successUrl: string;
  cancelUrl: string;
  failureUrl: string;
}) {
  return ziinaFetch("/payment_intent", {
    method: "POST",
    body: JSON.stringify({
      amount: input.amountFils,
      currency_code: "AED",
      message: input.message.slice(0, 240),
      success_url: input.successUrl,
      cancel_url: input.cancelUrl,
      failure_url: input.failureUrl,
      test: isZiinaTestMode(),
    }),
  });
}

export function getPaymentIntent(id: string) {
  return ziinaFetch(`/payment_intent/${encodeURIComponent(id)}`, { method: "GET" });
}
