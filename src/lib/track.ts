// Privacy-first event tracking (Umami custom events). No cookies, no PII.

type Props = Record<string, string | number | boolean>;

declare global {
  interface Window {
    umami?: { track: (event: string, data?: Props) => void };
  }
}

export function track(event: string, props?: Props) {
  try {
    window.umami?.track(event, props);
  } catch {
    /* analytics must never break the page */
  }
}

/** Any element with data-cta="id" sends a "CTA Click" event. */
export function initTracking() {
  document.addEventListener(
    'click',
    (e) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-cta]');
      if (el) track('CTA Click', { cta: el.dataset.cta ?? 'unknown', page: location.pathname });
    },
    { capture: true },
  );
}
