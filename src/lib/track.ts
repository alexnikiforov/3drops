// Privacy-first event tracking (Plausible and Umami custom events). No cookies, no PII.

type Props = Record<string, string | number | boolean>;

declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: Props; callback?: () => void }) => void;
    umami?: { track: (event: string, data?: Props) => void };
  }
}

export function track(event: string, props?: Props) {
  try {
    window.plausible?.(event, props ? { props } : undefined);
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
