export interface Env {
  RESEND_API_KEY?: string;
  NOTIFY_TO?: string; // comma-separated, e.g. "alex@3drops.agency,andriy@3drops.agency"
  NOTIFY_FROM?: string; // e.g. "3drops <notify@3drops.agency>"
  SLACK_WEBHOOK_URL?: string;
  TELEGRAM_BOT_TOKEN?: string;
  TELEGRAM_CHAT_ID?: string;
  CAL_WEBHOOK_SECRET?: string;
}

export type Lead = {
  source: 'booking' | 'contact';
  name?: string;
  email?: string;
  company?: string;
  objective?: string;
  budget?: string;
  message?: string;
  when?: string;
};

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

function lines(lead: Lead) {
  return [
    ['Name', lead.name],
    ['Email', lead.email],
    ['Company', lead.company],
    ['Objective', lead.objective],
    ['Budget', lead.budget],
    ['When', lead.when],
    ['Message', lead.message],
  ].filter(([, v]) => v) as [string, string][];
}

export async function notify(env: Env, lead: Lead) {
  const title = lead.source === 'booking' ? `New fit call: ${lead.company ?? lead.email ?? 'unknown'}` : `New inquiry: ${lead.email ?? 'unknown'}`;
  const rows = lines(lead);
  const text = `${title}\n\n${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}`;
  const jobs: Promise<unknown>[] = [];

  if (env.RESEND_API_KEY && env.NOTIFY_TO) {
    jobs.push(
      fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: env.NOTIFY_FROM ?? '3drops <notify@3drops.agency>',
          to: env.NOTIFY_TO.split(',').map((s) => s.trim()),
          reply_to: lead.email,
          subject: title,
          text,
          html: `<h2 style="font-family:sans-serif">${esc(title)}</h2><table style="font-family:sans-serif;font-size:14px">${rows
            .map(([k, v]) => `<tr><td style="color:#525866;padding:4px 16px 4px 0">${k}</td><td>${esc(v)}</td></tr>`)
            .join('')}</table>`,
        }),
      }),
    );
  }

  if (env.SLACK_WEBHOOK_URL) {
    jobs.push(fetch(env.SLACK_WEBHOOK_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text }) }));
  }

  if (env.TELEGRAM_BOT_TOKEN && env.TELEGRAM_CHAT_ID) {
    jobs.push(
      fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: env.TELEGRAM_CHAT_ID, text, disable_web_page_preview: true }),
      }),
    );
  }

  const results = await Promise.allSettled(jobs);
  return results.filter((r) => r.status === 'fulfilled' && (r.value as Response).ok).length;
}

export const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json' } });
