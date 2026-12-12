import type { FanRegistrationPayload } from '../types/portal';

/**
 * Configurable n8n Webhook URL.
 * Uses `VITE_N8N_WEBHOOK_URL` when set in `.env`, defaulting to the configured
 * n8n Cloud Webhook endpoint for Fan Event registrations.
 */
export const N8N_WEBHOOK_URL: string =
  import.meta.env.VITE_N8N_WEBHOOK_URL?.trim() ||
  'https://venkyu.app.n8n.cloud/webhook/72c8a4e3-6b84-401b-9f0d-756dec638955';

export function isWebhookConfigured(): boolean {
  return (
    Boolean(N8N_WEBHOOK_URL) &&
    N8N_WEBHOOK_URL !== 'YOUR_N8N_WEBHOOK_URL_HERE' &&
    /^https?:\/\//i.test(N8N_WEBHOOK_URL)
  );
}

export interface SubmissionResult {
  mode: 'webhook' | 'preview';
  statusCode?: number;
}

/**
 * Sends structured fan event registration data to the configured n8n webhook
 * via an HTTP POST JSON request.
 *
 * When the webhook URL is still the unconfigured placeholder, it simulates an
 * async local preview submission so the UI flow can be tested safely.
 * If a real webhook URL is configured and returns a non-OK status or network
 * failure, this throws an error and the UI will NOT display a success message.
 */
export async function submitRegistrationToWebhook(
  payload: FanRegistrationPayload,
): Promise<SubmissionResult> {
  if (!isWebhookConfigured()) {
    await new Promise((resolve) => setTimeout(resolve, 900));
    return { mode: 'preview' };
  }

  const response = await fetch(N8N_WEBHOOK_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(
      `Webhook request failed with status ${response.status}. Please try again later.`,
    );
  }

  return { mode: 'webhook', statusCode: response.status };
}
