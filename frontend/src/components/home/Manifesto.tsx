import React from 'react';
import { Eyebrow, Reveal } from '../ui/Reveal';
import { TextReveal } from '../ui/TextReveal';
import { Button } from '../ui/Button';

const PROBLEMS = [
  'A website that looks fine but brings in no enquiries.',
  'Ad spend that never turns into learning.',
  'A brand that looks different on every channel.',
  'Manual follow-ups that eat the week.',
];

/** Who we are, in one paragraph that reads itself as you scroll. */
export const Manifesto: React.FC = () => (
  <section id="intro" className="section-y relative scroll-mt-24 overflow-hidden bg-canvas">
    {/* Subtle static Topo Field architectural rings (zero JS) */}
    <svg
      viewBox="0 0 600 600"
      className="pointer-events-none absolute -right-28 top-10 hidden h-[520px] w-[520px] text-line-strong opacity-60 lg:block"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="300" cy="300" r="110" stroke="currentColor" strokeWidth="1" strokeDasharray="3 5" />
      <circle cx="300" cy="300" r="175" stroke="currentColor" strokeWidth="1" />
      <circle cx="300" cy="300" r="240" stroke="#3175FE" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="6 6" />
      <circle cx="300" cy="300" r="295" stroke="currentColor" strokeWidth="0.75" />
      <line x1="300" y1="0" x2="300" y2="600" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.6" />
      <line x1="0" y1="300" x2="600" y2="300" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.6" />
    </svg>

    <div className="container-x relative">
      <Reveal><Eyebrow>Who we are</Eyebrow></Reveal>
      <h2 className="sr-only">One partner for technology, design and marketing</h2>
      <TextReveal
        className="mt-6 max-w-4xl font-display text-[clamp(1.35rem,2.4vw,2.15rem)] font-medium leading-[1.2] tracking-[-0.025em] text-fg"
        text="Most businesses hire one vendor for the website, another for ads, a third for the brand and nobody for what happens in between. Qevnaro puts strategy, design, engineering and marketing in *one* *team,* so what we build and how it grows are planned *together.*"
      />

      <div className="mt-16 grid gap-10 border-t border-line pt-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <p className="t-micro text-fg-muted">The problems we are usually called in for</p>
        </Reveal>
        <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
          {PROBLEMS.map((p, i) => (
            <Reveal
              as="li"
              key={p}
              delay={i * 0.06}
              className="group flex items-start gap-4 rounded-[var(--radius-md)] border border-line bg-surface/85 p-4 text-[15px] leading-snug text-fg-soft transition-[border-color,box-shadow] duration-300 hover:border-brand-blue/35 hover:shadow-[0_14px_32px_-24px_rgba(12,29,72,0.28)] sm:p-5"
            >
              <span className="mt-0.5 rounded-full border border-line bg-canvas px-2 py-0.5 font-mono text-[11px] text-brand-sky transition-colors group-hover:border-brand-blue/35 group-hover:bg-brand-blue/5">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span>{p}</span>
            </Reveal>
          ))}
        </ul>
      </div>

      <Reveal className="mt-12">
        <Button to="/about" variant="outline">About Qevnaro</Button>
      </Reveal>
    </div>
  </section>
);

export default Manifesto;
