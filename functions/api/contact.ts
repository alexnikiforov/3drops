// POST /api/contact  { email, company?, objective?, budget?, message?, website? (honeypot) }
import { notify, json, type Env } from '../_lib/notify';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const clip = (v: unknown, n = 2000) => (typeof v === 'string' ? v.trim().slice(0, n) : undefined) || undefined;

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const origin = request.headers.get('origin');
  if (origin && new URL(origin).host !== new URL(request.url).host) return json({ ok: false }, 403);

  let data: Record<string, unknown>;
  try {
    data = request.headers.get('content-type')?.includes('application/json')
      ? await request.json()
      : Object.fromEntries(await request.formData());
  } catch {
    return json({ ok: false, error: 'bad request' }, 400);
  }

  if (data.website) return json({ ok: true }); // honeypot
  const email = clip(data.email, 200);
  if (!email || !EMAIL.test(email)) return json({ ok: false, error: 'A valid work email is required.' }, 422);

  const sent = await notify(env, {
    source: 'contact',
    email,
    company: clip(data.company, 200),
    objective: clip(data.objective, 100),
    budget: clip(data.budget, 50),
    message: clip(data.message),
  });

  return sent > 0 ? json({ ok: true }) : json({ ok: false, error: 'Delivery failed. Please email us directly.' }, 502);
};
