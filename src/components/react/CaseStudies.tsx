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
      <ul className="mt-14 grid gap-12 md:grid-cols-3 md:gap-0 lg:mt-20">
        {cases.map((c, i) => (
          <li key={c.id} className="flex md:border-l md:border-line md:px-7 md:first:border-l-0 md:first:pl-0 md:last:pr-0 lg:px-9">
            <article className="group relative flex w-full flex-col">
              <p className="label flex gap-3">
                <span className="text-ink">0{i + 1}</span>
                <span>{c.sector}</span>
              </p>
              <p className={`numeral mt-6 whitespace-nowrap text-accent ${c.metric.length > 5 ? 'text-[2.6rem] lg:text-[3rem]' : 'text-[3.4rem] lg:text-[4rem]'}`}>{c.metric}</p>
              <p className="mt-3 text-[0.92rem] leading-snug text-ink-2">{c.metricLabel}</p>
              <h3 className="mt-6 border-t border-line pt-5 text-[1.4rem] leading-snug transition-colors group-hover:text-accent">{c.title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-2">{c.challenge}</p>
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
        className="case-dialog m-auto w-[min(44rem,calc(100%-1.5rem))] max-h-[calc(100dvh-1.5rem)] overflow-y-auto rounded-[var(--radius-md)] border border-line bg-surface p-0 text-ink shadow-[0_30px_80px_-20px_rgb(18_20_23/0.45)] backdrop:bg-obsidian/60 backdrop:backdrop-blur-sm"
      >
        {active && (
          <div className="p-6 sm:p-10">
            <div className="flex items-start justify-between gap-6">
              <p className="label">{active.sector}</p>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="-mt-2 -mr-2 grid size-11 shrink-0 place-items-center rounded-[var(--radius-sm)] border border-line text-ink-2 hover:border-ink hover:text-ink"
                aria-label="Close case study"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                  <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <h3 id="case-dialog-title" className="mt-3 text-[1.8rem] leading-tight sm:text-[2.3rem]">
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
                  <dt className="label pt-1">{k}</dt>
                  <dd className={`leading-relaxed ${k === 'Outcome' ? 'font-medium text-ink' : 'text-ink-2'}`}>{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-col gap-4 rounded-[var(--radius-sm)] bg-paper p-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[0.92rem] text-ink-2">
                Led by {active.led} prior to founding 3drops. Full walkthrough available live under NDA.
              </p>
              <a href="/book" className="btn btn-primary btn-sm shrink-0" data-cta={`case-${active.id}`}>
                Book a Fit Call
              </a>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
