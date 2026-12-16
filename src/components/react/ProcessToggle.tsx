import { useId, useState } from 'react';
import { track } from '../../lib/track';

type Mode = 'before' | 'after';

const stages = [
  { title: 'Client Intake', before: 'Email threads & PDFs', after: 'Secure, structured portal' },
  { title: 'AI Extraction & Rules', before: 'Copy-paste into public AI', after: 'LLM + rules in your VPC' },
  { title: 'Human Approval', before: 'Spreadsheet sign-off', after: 'Reviewer checkpoint' },
  { title: 'Audit-Ready Decision', before: 'No record of who or why', after: 'Logged & explainable' },
];

const risks = [
  { title: 'Scope Drift', text: 'Agencies bill hours while nobody owns product priorities.' },
  { title: 'Compliance Gap', text: 'Prompt wrappers leak data with no audit trail.' },
  { title: 'Handoff Friction', text: 'Disconnected designers, PMs, and junior devs.' },
];

const outcomes = [
  { title: 'Single Accountability', text: 'Product Director + Principal Architect ship together.' },
  { title: 'Audit-Ready AI', text: 'Human-in-the-loop checkpoints & no PII egress.' },
  { title: 'Fixed Scope & Price', text: 'Live in production in 6 weeks, no vendor lock-in.' },
];

function Connector({ after }: { after: boolean }) {
  // Horizontal on desktop, vertical on mobile. Solid when connected, broken when not.
  return (
    <div className="relative flex shrink-0 items-center justify-center max-md:h-9 max-md:w-full md:w-8 lg:w-12" aria-hidden="true">
      {after ? (
        <span className="absolute bg-accent-bright max-md:inset-y-0 max-md:left-6 max-md:w-0.5 md:inset-x-0 md:top-1/2 md:h-0.5" />
      ) : (
        <>
          <span className="absolute border-risk-bright/60 max-md:top-0 max-md:left-6 max-md:h-[28%] max-md:border-l max-md:border-dashed md:top-1/2 md:left-0 md:w-[28%] md:border-t md:border-dashed" />
          <span className="relative z-10 font-mono text-[0.85rem] leading-none text-risk-bright max-md:mr-auto max-md:ml-[1.32rem]">×</span>
          <span className="absolute border-risk-bright/60 max-md:bottom-0 max-md:left-6 max-md:h-[28%] max-md:border-l max-md:border-dashed md:top-1/2 md:right-0 md:w-[28%] md:border-t md:border-dashed" />
        </>
      )}
    </div>
  );
}

export default function ProcessToggle() {
  const [mode, setMode] = useState<Mode>('before');
  const after = mode === 'after';
  const panelId = useId();

  const select = (m: Mode) => {
    if (m === mode) return;
    setMode(m);
    track('Diagram Toggle', { state: m === 'after' ? 'sprint' : 'reality' });
  };

  const notes = after ? outcomes : risks;

  return (
    <div className="mt-14 md:mt-16">
      <div
        role="group"
        aria-label="Compare the usual reality with our 6-week sprint"
        className="grid w-full max-w-[40rem] grid-cols-2 gap-1 rounded-[var(--radius-sm)] border border-obsidian-line bg-obsidian-2 p-1"
      >
        {(['before', 'after'] as const).map((m) => {
          const active = mode === m;
          return (
            <button
              key={m}
              type="button"
              aria-pressed={active}
              aria-controls={panelId}
              onClick={() => select(m)}
              className={`rounded-[4px] px-3 py-3 text-left text-[0.86rem] leading-tight font-medium transition-colors duration-150 sm:px-4 sm:text-[0.95rem] ${
                active
                  ? m === 'after'
                    ? 'bg-accent text-white'
                    : 'bg-risk text-white'
                  : 'text-mist-2 hover:bg-white/5 hover:text-mist'
              }`}
            >
              {m === 'before' ? (
                <>
                  <span className="block">The Usual Reality</span>
                  <span className="mt-0.5 block font-mono text-[0.78em] font-normal opacity-85">Legacy / Fragile AI</span>
                </>
              ) : (
                <>
                  <span className="block">Our 6-Week</span>
                  <span className="mt-0.5 block font-mono text-[0.78em] font-normal opacity-85">Production Sprint</span>
                </>
              )}
            </button>
          );
        })}
      </div>

      <div id={panelId} aria-live="polite" className="mt-10 md:mt-12">
        <p className="sr-only">
          {after
            ? 'Our 6-week production sprint: one continuous flow from client intake to an audit-ready decision, inside your cloud with your keys and 100% IP ownership.'
            : 'The usual reality: intake, AI extraction, approval and decision are disconnected, with no audit trail.'}
        </p>

        <div
          className={`relative rounded-[var(--radius-sm)] border pt-9 pb-5 transition-colors duration-300 sm:px-6 md:px-8 md:pb-8 ${
            after ? 'border-accent-bright/50 px-4' : 'border-transparent px-0'
          }`}
        >
          <p
            className={`absolute top-3 left-4 font-mono text-[0.75rem] font-medium transition-opacity duration-300 sm:left-6 md:left-8 ${
              after ? 'text-accent-bright opacity-100' : 'opacity-0'
            }`}
            aria-hidden={!after}
          >
            YOUR CLOUD · BYOK · 100% IP
          </p>

          <ol className="flex flex-col md:flex-row md:items-stretch">
            {stages.map((s, i) => (
              <li key={s.title} className="contents">
                {i > 0 && <Connector after={after} />}
                <div
                  className={`flex flex-1 gap-4 border-t-2 pt-4 transition-colors duration-300 md:flex-col md:gap-2 ${
                    after ? 'border-accent-bright' : 'border-risk-bright/60 border-dashed'
                  }`}
                >
                  <span className={`numeral w-8 shrink-0 text-[1.9rem] ${after ? 'text-accent-bright' : 'text-risk-bright'}`}>{i + 1}</span>
                  <div className="min-w-0">
                    <p className="font-display text-[1.2rem] leading-snug font-medium text-white">{s.title}</p>
                    <p className={`mt-1 text-[0.92rem] leading-snug ${after ? 'text-mist' : 'text-risk-bright'}`}>{after ? s.after : s.before}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <ul className="mt-10 grid gap-6 border-t border-obsidian-line pt-8 md:grid-cols-3 md:gap-10">
          {notes.map((n) => (
            <li key={n.title}>
              <p className="flex items-baseline gap-2.5 font-display text-[1.15rem] font-medium text-mist">
                <span aria-hidden="true" className={`font-mono text-[0.9rem] ${after ? 'text-ok' : 'text-risk-bright'}`}>
                  {after ? '✓' : '×'}
                </span>
                {n.title}
              </p>
              <p className="mt-1.5 text-[0.95rem] leading-relaxed text-mist-2">{n.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
