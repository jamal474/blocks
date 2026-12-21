import Shell from './Shell';
import SectionHead from './SectionHead';
import { controls, steps } from '@/data/content';
import { useInView } from '@/lib/useInView';

export default function HowItPlays() {
  // The meter fills to its marker once, when it scrolls into view.
  const { ref, inView } = useInView<HTMLDivElement>(0.6);

  return (
    <Shell as="section" id="play" className="pt-section">
      <SectionHead number="01" title="How it plays" />

      <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-x-12">
        {steps.map((step, i) => (
          <div key={step.title} className="border-b border-line-soft py-7">
            <p className="mb-3 text-sm text-ink-muted">Step {i + 1}</p>
            <h3 className="fx-title-i mb-2 text-xl">{step.title}</h3>
            <p className="fx-body text-ink-muted">{step.body}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-lg border border-line-soft p-7">
        <div className="mb-[18px] flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <p className="text-sm font-semibold">Instability</p>
          <p className="font-mono text-xs text-ink-muted">
            Misses feed it on a curve (offset^1.6); a near-perfect drop calms it
          </p>
        </div>
        <div
          ref={ref}
          className="relative h-2.5 rounded-full bg-paper-deep"
          role="img"
          aria-label="Instability meter from 0 (steady) to 1.0 (collapse)"
        >
          <div
            className="absolute inset-y-0 left-0 w-[64%] origin-left rounded-full bg-accent"
            style={{ transform: inView ? 'scaleX(1)' : 'scaleX(0)', transition: 'transform 1100ms cubic-bezier(0.2, 0.7, 0.1, 1) 150ms' }}
          />
          <div
            className="absolute -inset-y-1.5 left-[64%] w-0.5 bg-ink"
            style={{ opacity: inView ? 1 : 0, transition: 'opacity 300ms ease-out 1150ms' }}
          />
        </div>
        <div className="mt-2.5 flex justify-between">
          <span className="text-xs text-ink-muted">0.0 · steady</span>
          <span className="text-xs text-ink-muted">0.5</span>
          <span className="text-xs font-semibold text-ink">1.0 · collapse</span>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-3.5 gap-y-2.5">
        <span className="text-sm text-ink-muted">Controls</span>
        {controls.map(([key, action]) => (
          <span key={key} className="mr-2.5 inline-flex items-center gap-2.5">
            <kbd className="kbd">{key}</kbd>
            <span className="text-[15px] text-ink-muted">{action}</span>
          </span>
        ))}
      </div>
    </Shell>
  );
}
