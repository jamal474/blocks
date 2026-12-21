import { Github } from 'lucide-react';
import Mark from './Mark';
import { cn } from '@/lib/utils';
import { REPO_URL } from '@/data/site';
import { NAV } from '@/data/content';
import { useActiveSection } from '@/lib/useActiveSection';

const NAV_IDS = NAV.map((n) => n.id);

/** Masthead (Paper & Ink): mark and name, section nav, GitHub, Download. */
export default function SiteHeader() {
  const active = useActiveSection(NAV_IDS);

  return (
    <header className="sticky top-0 z-40 border-b border-line-soft bg-paper">
      <div className="mx-auto flex w-full max-w-shell flex-wrap items-center justify-between gap-x-8 gap-y-3 px-gutter py-4">
        <a href="#top" className="flex min-h-[44px] items-center gap-3">
          <Mark />
          <span className="text-lg font-bold leading-none tracking-[-0.025em] text-ink-strong">City Bloxx</span>
        </a>

        <nav aria-label="Sections" className="hidden md:block">
          <ol className="flex flex-wrap items-baseline gap-x-6 text-sm">
            {NAV.map((item) => {
              const current = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={current ? 'true' : undefined}
                    className={cn(
                      'nav-sweep inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-accent',
                      current ? 'is-current text-accent' : 'text-ink'
                    )}
                  >
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={REPO_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="City Bloxx on GitHub"
            className="inline-flex size-11 items-center justify-center text-ink-muted transition-colors hover:text-accent"
          >
            <Github size={18} strokeWidth={1.6} />
          </a>
          <a href="#download" className="btn text-sm font-semibold">
            Download
          </a>
        </div>
      </div>
    </header>
  );
}
