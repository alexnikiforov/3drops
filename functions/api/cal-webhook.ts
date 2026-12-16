// Cal.com → POST /api/cal-webhook (trigger: BOOKING_CREATED).
// Verifies the X-Cal-Signature-256 HMAC and forwards the qualified lead to email / Slack / Telegram.
import { notify, json, type Env } from '../_lib/notify';

async function verify(secret: string, body: string, signature: string | null) {
  if (!signature) return false;
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const mac = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(body));
  const hex = [...new Uint8Array(mac)].map((b) => b.toString(16).padStart(2, '0')).join('');
  if (hex.length !== signature.length) return false;
  let diff = 0;
  for (let i = 0; i < hex.length; i++) diff |= hex.charCodeAt(i) ^ signature.charCodeAt(i);
  return diff === 0;
}

type CalResponse = { value?: unknown } | unknown;
const val = (r: CalResponse): string | undefined => {
  const v = r && typeof r === 'object' && 'value' in r ? (r as { value: unknown }).value : r;
  if (v == null) return undefined;
  return Array.isArray(v) ? v.join(', ') : String(v);
};

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const body = await request.text();
  if (!env.CAL_WEBHOOK_SECRET || !(await verify(env.CAL_WEBHOOK_SECRET, body, request.headers.get('x-cal-signature-256')))) {
    return json({ ok: false, error: 'invalid signature' }, 401);
  }

  const event = JSON.parse(body) as { triggerEvent?: string; payload?: Record<string, any> };
  if (event.triggerEvent !== 'BOOKING_CREATED' || !event.payload) return json({ ok: true, skipped: true });

  const p = event.payload;
  const r = (p.responses ?? {}) as Record<string, CalResponse>;
  const attendee = p.attendees?.[0] ?? {};

  const sent = await notify(env, {
    source: 'booking',
    name: val(r.name) ?? attendee.name,
    email: val(r.email) ?? attendee.email,
    company: val(r.company) ?? val(r.companyUrl),
    objective: val(r.objective),
    budget: val(r.budget),
    message: val(r.notes) ?? p.additionalNotes,
    when: p.startTime ? `${new Date(p.startTime).toUTCString()} (attendee TZ: ${attendee.timeZone ?? 'n/a'})` : undefined,
  });

  return json({ ok: true, sent });
};
