import type { FanRegistrationPayload } from '../types/portal';

/**
 * Production n8n Webhook URL for Fan Event registrations.
 */
export const N8N_WEBHOOK_URL =
  'https://venkyu.app.n8n.cloud/webhook/c02127ee-33a2-4476-8164-e35d32337acf';

export function isWebhookConfigured(): boolean {
  return /^https?:\/\//i.test(N8N_WEBHOOK_URL);
}

export interface SubmissionResult {
  mode: 'webhook';
  statusCode: number;
}

/**
 * Sends fan event registration data to the production n8n webhook
 * via an HTTP POST request with Content-Type: application/json.
 *
 * Checks `response.ok` before resolving; throws a descriptive error on
 * network/CORS failures or non-2xx HTTP responses so the UI never displays
 * a false success state.
 */
export async function submitRegistrationToWebhook(
  payload: FanRegistrationPayload,
): Promise<SubmissionResult> {
  let response: Response;
  try {
    response = await fetch(N8N_WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (err) {
    const detail = err instanceof Error ? err.message : 'Network or CORS error';
    throw new Error(
      `Unable to connect to the registration webhook (${detail}). Verify that your n8n workflow is Active and allows this origin in Allowed Origins (CORS).`,
    );
  }

  if (!response.ok) {
    let serverDetail = '';
    try {
      const text = await response.text();
      if (text) {
        serverDetail = ` (${text.slice(0, 180)})`;
      }
    } catch {
      // Ignore body read error and fall back to status code message
    }
    throw new Error(
      `Webhook request failed with HTTP ${response.status}${serverDetail}. Please try again.`,
    );
  }

  return { mode: 'webhook', statusCode: response.status };
}
