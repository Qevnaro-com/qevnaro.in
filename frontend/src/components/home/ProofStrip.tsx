import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '../../lib/projects';
import { SERVICES_LIST } from '../../data/services';
import { industries } from '../../data/industries';
import { CountUp } from '../ui/Motion';

const FACTS = [
  { value: projects.length, label: 'live products built end to end' },
  { value: SERVICES_LIST.length, label: 'services under one roof' },
  { value: industries.length, label: 'industries we plan for' },
  { value: 6, label: 'markets served: India, USA, UAE, UK, Australia, Canada' },
];

/** Plain, checkable facts in place of vanity metrics. */
export const ProofStrip: React.FC = () => (
  <section className="scroll-mt-24 border-y border-line bg-surface" aria-label="Qevnaro at a glance">
    <div className="container-x grid grid-cols-2 gap-x-4 gap-y-6 py-7 sm:gap-y-8 sm:py-9 lg:grid-cols-[1.35fr_repeat(4,1fr)] lg:items-end lg:gap-x-8">
      <div className="col-span-2 lg:col-span-1">
        <p className="t-micro inline-flex items-center gap-2 text-fg-muted">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ok opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-ok" />
          </span>
          Live products we built
        </p>
        <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
          {projects.map((p) => (
            <li key={p.slug}>
              <a
                href={p.liveUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="Visit"
                className="group inline-flex items-center gap-1.5 font-display text-xl font-medium tracking-tight text-fg"
              >
                <span className="link-underline">{p.name}</span>
                <ArrowUpRight className="h-4 w-4 text-brand-blue transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </li>
          ))}
        </ul>
      </div>
      {FACTS.map((f) => (
        <div key={f.label} className="group relative pl-3.5 sm:pl-5">
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-line-strong to-transparent transition-colors duration-300 group-hover:via-brand-blue/50"
          />
          <CountUp
            value={f.value}
            className="block font-display text-3xl font-medium leading-none tracking-[-0.04em] text-fg tabular-nums transition-colors duration-300 group-hover:text-brand-blue sm:text-4xl"
          />
          <p className="mt-2 text-[12px] leading-snug text-fg-muted sm:mt-3 sm:text-[13px]">{f.label}</p>
        </div>
      ))}
    </div>
  </section>
);

export default ProofStrip;
