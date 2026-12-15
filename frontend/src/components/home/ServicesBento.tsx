import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Eyebrow, Reveal, SplitHeading } from '../ui/Reveal';
import { Button } from '../ui/Button';
import { ServiceObject } from '../ui/ServiceObject';
import { objectFor } from '../../lib/service3d';
import { SERVICE_GROUPS, SERVICE_SHORT, SERVICES_LIST } from '../../data/services';

const onStageMove = (e: React.PointerEvent<HTMLDivElement>) => {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  if (!r.width || !r.height) return;
  el.style.setProperty('--mx', `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
  el.style.setProperty('--my', `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
};

const GroupCard: React.FC<{ g: (typeof SERVICE_GROUPS)[number]; compact?: boolean }> = ({ g, compact = false }) => (
  <article className="group/card relative flex h-full flex-col overflow-hidden rounded-[var(--radius-xl)] border border-line bg-surface transition-[border-color,box-shadow,transform] duration-500 hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_40px_80px_-50px_rgba(12,29,72,0.45)]">
    <div
      onPointerMove={onStageMove}
      className={`relative overflow-hidden border-b border-line bg-[radial-gradient(ellipse_at_50%_60%,#ffffff_0%,#F4F3EF_72%)] ${
        compact ? 'h-44' : 'h-56 sm:h-64'
      }`}
    >
      {/* Studio dot-matrix pedestal & zero-rerender pointer spotlight */}
      <div className="bg-dots pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/card:opacity-100"
        style={{
          background:
            'radial-gradient(280px circle at var(--mx, 50%) var(--my, 50%), rgba(49, 117, 254, 0.12), transparent 70%)',
        }}
      />
      <div className="absolute inset-0 transition-transform duration-700 group-hover/card:scale-[1.04]">
        <ServiceObject kind={objectFor(g.art)} className="h-full w-full" />
      </div>
      <div className="absolute left-5 top-4 flex items-baseline gap-2.5 sm:left-6 sm:top-5 sm:gap-3">
        <span className="serif-accent text-3xl leading-none text-brand-blue">{g.n}</span>
        <span className="t-micro text-fg-muted">{g.key}</span>
      </div>
      <span
        aria-hidden="true"
        className="absolute right-4 top-4 rounded-full border border-line bg-surface/80 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-muted sm:right-5 sm:top-5"
      >
        {g.n} // {g.verb}
      </span>
    </div>
    <div className={`flex flex-1 flex-col ${compact ? 'p-5' : 'p-6 sm:p-7'}`}>
      <h3 className="font-display text-2xl font-medium tracking-tight text-fg sm:text-[1.75rem]">{g.verb}</h3>
      <p className="mt-2.5 max-w-md text-[14.5px] leading-relaxed text-fg-soft sm:mt-3 sm:text-[15px]">{g.blurb}</p>
      <ul className={`border-t border-line ${compact ? 'mt-5' : 'mt-7'}`}>
        {g.services.map((s) => (
          <li key={s.slug} className="border-b border-line">
            <Link
              to={`/services/${s.slug}`}
              className={`group flex items-center justify-between gap-4 text-[14.5px] font-medium text-fg transition-colors hover:text-brand-sky sm:text-[15px] ${
                compact ? 'py-3' : 'py-3.5'
              }`}
            >
              <span className="transition-transform duration-300 group-hover:translate-x-1.5">{SERVICE_SHORT[s.slug] ?? s.title}</span>
              <ArrowUpRight className="h-4 w-4 text-fg-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-blue" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </article>
);

/** Four service groups: compact 4-tab switcher on phones, 2x2 Bento grid on tablet/desktop. */
export const ServicesBento: React.FC = () => {
  const [mobileIdx, setMobileIdx] = useState(0);
  const activeGroup = SERVICE_GROUPS[mobileIdx] ?? SERVICE_GROUPS[0];

  return (
    <section className="section-y border-t border-line bg-elevated" aria-labelledby="services-heading">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-8">
          <div className="max-w-3xl">
            <Reveal><Eyebrow>What we do</Eyebrow></Reveal>
            <SplitHeading as="h2" text="Everything a growing business needs online." accent="online." className="t-h1 mt-4 text-fg sm:mt-5" />
          </div>
          <Reveal delay={0.1}>
            <Button to="/services" variant="outline">All {SERVICES_LIST.length} services</Button>
          </Reveal>
        </div>
        <span id="services-heading" className="sr-only">Services</span>

        {/* Mobile: 4-tab category switcher + single active card (~75% shorter scroll) */}
        <div className="mt-8 md:hidden">
          <div role="tablist" aria-label="Service categories" className="grid grid-cols-4 gap-1.5 rounded-full border border-line bg-surface p-1">
            {SERVICE_GROUPS.map((g, idx) => {
              const selected = idx === mobileIdx;
              return (
                <button
                  key={g.key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setMobileIdx(idx)}
                  className={`rounded-full px-2 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.08em] transition-colors ${
                    selected ? 'bg-brand-navy text-white' : 'text-fg-soft hover:text-fg'
                  }`}
                >
                  {g.verb}
                </button>
              );
            })}
          </div>
          <div className="mt-4">
            <GroupCard g={activeGroup} compact />
          </div>
        </div>

        {/* Tablet & Desktop: 2x2 Bento grid */}
        <div className="mt-14 hidden gap-4 md:grid md:grid-cols-2">
          {SERVICE_GROUPS.map((g, gi) => (
            <Reveal key={g.key} delay={gi * 0.06}>
              <GroupCard g={g} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesBento;
