import Shell from './Shell';
import { AUTHOR, MORE_PROJECTS } from '@/data/site';

export default function SiteFooter() {
  return (
    <Shell as="footer" className="pb-12 pt-[clamp(96px,12vw,144px)]">
      <div className="flex flex-wrap justify-between gap-x-12 gap-y-8 border-t border-line-soft pt-8">
        <div className="flex-[1_1_280px]">
          <p className="mb-2 text-sm text-ink-muted">Made by</p>
          <a href={AUTHOR.site} className="text-xl font-semibold leading-none tracking-[-0.01em] transition-colors hover:text-accent">
            {AUTHOR.name} ↗
          </a>
        </div>

        <div className="flex-[1_1_320px]">
          <p className="mb-1.5 text-sm text-ink-muted">More projects</p>
          {MORE_PROJECTS.map((p) => (
            <a
              key={p.name}
              href={p.url}
              className="row-nudge flex items-baseline justify-between border-b border-line-soft py-3"
            >
              <span className="font-semibold">{p.name}</span>
              <span className="text-sm text-ink-muted">{p.note}</span>
            </a>
          ))}
        </div>
      </div>
    </Shell>
  );
}
