import { useEffect, useRef, useState } from 'react';
import { track } from '../../lib/track';

export type CaseStudy = {
  id: string;
  title: string;
  sector: string;
  metric: string;
  metricLabel: string;
  challenge: string;
  execution: string;
  outcome: string;
  led: string;
};

export default function CaseStudies({ cases }: { cases: CaseStudy[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const [active, setActive] = useState<CaseStudy | null>(null);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (active && !d.open) d.showModal();
    if (!active && d.open) d.close();
  }, [active]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    const onClose = () => {
      setActive(null);
      document.documentElement.style.overflow = '';
      triggerRef.current?.focus();
    };
    d.addEventListener('close', onClose);
    return () => d.removeEventListener('close', onClose);
  }, []);

  const open = (c: CaseStudy, el: HTMLButtonElement) => {
    triggerRef.current = el;
    document.documentElement.style.overflow = 'hidden';
    setActive(c);
    track('Case Open', { case: c.id });
  };

  return (
    <>
      <ul className="mt-16 grid gap-6 lg:mt-20 lg:grid-cols-3 lg:gap-8">
        {cases.map((c, i) => (
          <li key={c.id} className="reveal flex">
            <article className="card card-hover group relative flex w-full flex-col bg-paper">
              <div className="tone-dark relative flex aspect-[16/9] flex-col sm:aspect-[21/9] lg:aspect-[16/10] justify-between overflow-hidden p-6">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-40 [background-image:linear-gradient(var(--color-line)_1px,transparent_1px),linear-gradient(90deg,var(--color-line)_1px,transparent_1px)] [background-size:32px_32px]"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_top,rgba(7,10,15,0.9),transparent)]" />
                <p className="meta relative flex justify-between gap-4">
                  <span className="text-text">[0{i + 1}]</span>
                  <span>
                    0{i + 1} / 0{cases.length}
                  </span>
                </p>
                <div className="relative">
                  <p className="text-[2.75rem] leading-none font-medium tracking-[-0.04em] whitespace-nowrap text-accent sm:text-[3.25rem]">
                    {c.metric}
                  </p>
                  <p className="mt-3 max-w-[32ch] text-[0.875rem] leading-snug text-text-2">{c.metricLabel}</p>
                </div>
              </div>
              <div className="flex flex-1 flex-col border-t border-rule p-6 sm:p-8">
                <p className="meta">{c.sector}</p>
                <h3 className="h3 mt-4">{c.title}</h3>
                <p className="mt-3 line-clamp-3 text-[0.95rem] leading-relaxed text-ink-2">{c.challenge}</p>
                <div className="mt-auto pt-8">
                  <button
                    type="button"
                    onClick={(e) => open(c, e.currentTarget)}
                    aria-haspopup="dialog"
                    className="cta-link after:absolute after:inset-0 after:content-['']"
                  >
                    Read the case <span className="arr" aria-hidden="true">→</span>
                    <span className="sr-only">: {c.title}</span>
                  </button>
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-labelledby="case-dialog-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialogRef.current?.close();
        }}
        className="tone-surface m-auto max-h-[calc(100dvh-1.5rem)] w-[min(46rem,calc(100%-1.5rem))] overflow-y-auto border border-line-2 p-0 backdrop:bg-[rgba(7,10,15,0.8)] backdrop:backdrop-blur-[4px]"
      >
        {active && (
          <div className="p-6 sm:p-10">
            <div className="flex items-start justify-between gap-6">
              <p className="meta">{active.sector}</p>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="-mt-2 -mr-2 grid size-11 shrink-0 place-items-center border border-line-2 text-text-2 transition-colors hover:border-accent hover:text-accent"
                aria-label="Close case study"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                  <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </button>
            </div>
            <h3 id="case-dialog-title" className="h2 mt-4 text-[1.9rem] sm:text-[2.4rem]">
              {active.title}
            </h3>
            <dl className="mt-8 grid gap-6">
              {(
                [
                  ['Challenge', active.challenge],
                  ['Execution', active.execution],
                  ['Outcome', active.outcome],
                ] as const
              ).map(([k, v]) => (
                <div key={k} className="grid gap-1.5 border-t border-line pt-5 sm:grid-cols-[8.5rem_1fr] sm:gap-6">
                  <dt className="meta pt-1.5">{k}</dt>
                  <dd className={`leading-relaxed ${k === 'Outcome' ? 'font-medium text-text' : 'text-text-2'}`}>{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-col gap-4 border border-line bg-bg p-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[0.92rem] text-text-2">Led by {active.led} before founding 3drops. Full walkthrough available live under NDA.</p>
              <a href="/book" className="btn btn-primary btn-sm shrink-0" data-cta={`case-${active.id}`}>
                Book a fit call <span className="arr" aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
