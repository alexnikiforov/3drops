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
      <ul className="mt-16 grid gap-5 lg:mt-24 lg:grid-cols-3">
        {cases.map((c, i) => (
          <li key={c.id} className="reveal flex">
            <article className="group relative flex w-full flex-col rounded-[var(--radius-md)] border border-line bg-bg-2 p-6 transition-colors hover:border-ok/60 sm:p-8">
              <p className="flex gap-3 font-mono text-[0.75rem] text-text-3">
                <span className="text-text">0{i + 1}</span>
                <span>{c.sector}</span>
              </p>
              <p
                className="mt-8 text-[3.4rem] leading-none font-bold tracking-[-0.045em] whitespace-nowrap text-ok sm:text-[3.8rem]"
                style={{ fontStretch: '85%' }}
              >
                {c.metric}
              </p>
              <p className="mt-3 text-[0.9rem] leading-snug text-text-2">{c.metricLabel}</p>
              <h3 className="mt-8 border-t border-line pt-6 text-[1.4rem] leading-snug font-semibold tracking-[-0.02em]">{c.title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-text-2">{c.challenge}</p>
              <div className="mt-auto pt-6">
                <button
                  type="button"
                  onClick={(e) => open(c, e.currentTarget)}
                  aria-haspopup="dialog"
                  className="link text-[0.95rem] after:absolute after:inset-0 after:content-['']"
                >
                  Read the case
                  <span className="sr-only">: {c.title}</span>
                </button>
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
        className="m-auto max-h-[calc(100dvh-1.5rem)] w-[min(44rem,calc(100%-1.5rem))] overflow-y-auto rounded-[var(--radius-md)] border border-line-2 bg-surface p-0 text-text backdrop:bg-black/70"
      >
        {active && (
          <div className="p-6 sm:p-10">
            <div className="flex items-start justify-between gap-6">
              <p className="font-mono text-[0.75rem] text-text-2">{active.sector}</p>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="-mt-2 -mr-2 grid size-11 shrink-0 place-items-center rounded-[var(--radius-sm)] border border-line-2 text-text-2 hover:border-text hover:text-text"
                aria-label="Close case study"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                  <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <h3 id="case-dialog-title" className="mt-3 text-[1.9rem] leading-tight font-bold tracking-[-0.03em] sm:text-[2.4rem]">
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
                  <dt className="pt-1 font-mono text-[0.75rem] text-text-3">{k}</dt>
                  <dd className={`leading-relaxed ${k === 'Outcome' ? 'font-medium text-text' : 'text-text-2'}`}>{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-col gap-4 rounded-[var(--radius-sm)] bg-bg p-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[0.92rem] text-text-2">Led by {active.led} before founding 3drops. Full walkthrough available live under NDA.</p>
              <a href="/book" className="btn btn-primary btn-sm shrink-0" data-cta={`case-${active.id}`}>
                Book a fit call
              </a>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
