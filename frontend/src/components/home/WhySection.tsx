import React from 'react';
import { Eyebrow, Reveal, SplitHeading } from '../ui/Reveal';
import { ServiceObject } from '../ui/ServiceObject';
import { ConstellationField } from '../ui/ConstellationField';

const POINTS = [
  { title: 'Technology and marketing under one roof', desc: 'Engineering, design and growth work in one team, so the site we build and the campaigns we run are planned together instead of handed over between vendors.' },
  { title: 'Scope that starts from your objective', desc: 'We start from what you are trying to improve, then choose the scope and tools that serve it, not the other way around.' },
  { title: 'Design and development together', desc: 'Designers and engineers collaborate from the first wireframe, which keeps what is designed buildable and what is built faithful to the design.' },
  { title: 'Built for enquiries, not applause', desc: 'Clear journeys, fast pages and purposeful calls to action, so visitors can find what they need and take the next step.' },
  { title: 'Plain-language communication', desc: 'Regular updates, shared visibility of progress and honest explanations of trade-offs and costs.' },
  { title: 'Technology that scales with you', desc: 'Modern, well-supported stacks and modular architecture, so the product can grow without a rebuild every time requirements change.' },
  { title: 'Decisions based on data', desc: 'Analytics and measurement are set up early, so decisions rest on what users actually do.' },
  { title: 'Support after launch', desc: 'Launch is a milestone, not the end. We offer maintenance, monitoring and iteration after go-live.' },
];

/** The dark chapter of the home page: eight principles as cards that stack while you scroll. */
export const WhySection: React.FC = () => (
  <section className="relative overflow-x-clip bg-brand-navy text-white" aria-labelledby="why-heading">
    <ConstellationField className="opacity-70" />
    <div className="container-x relative z-10 grid gap-8 py-14 sm:py-20 lg:grid-cols-12 lg:gap-14 lg:py-24">
      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-28">
          <Reveal><Eyebrow tone="light">Why Qevnaro</Eyebrow></Reveal>
          <SplitHeading as="h2" text="A partner, not a vendor." accent="vendor." className="t-h1 mt-5 text-white" />
          <span id="why-heading" className="sr-only">Why choose Qevnaro</span>
          <Reveal delay={0.1}>
            <p className="t-lead mt-5 max-w-md text-white/70">
              We work as an extension of your team, with technology, design and marketing aimed at the outcomes your
              business cares about.
            </p>
          </Reveal>
          <div className="relative mt-10 hidden aspect-square w-full max-w-sm overflow-hidden rounded-[var(--radius-xl)] border border-white/15 bg-[radial-gradient(circle_at_50%_45%,#f4f7fe_0%,#dce5f9_62%,#a9bdf0_100%)] shadow-[0_28px_64px_-24px_rgba(0,0,0,0.65)] lg:block">
            <div className="bg-dots pointer-events-none absolute inset-0 opacity-35" aria-hidden="true" />
            <ServiceObject kind="automate" className="h-full w-full" />
          </div>
        </div>
      </div>

      <ol className="lg:col-span-7">
        {POINTS.map((p, i) => (
          <li
            key={p.title}
            className="mb-3 last:mb-0 lg:sticky lg:top-[var(--stack-top)] lg:mb-4"
            style={{ '--stack-top': `calc(5.75rem + ${i * 10}px)`, zIndex: i + 1 } as React.CSSProperties}
          >
            <div className="relative overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-[#11255a] p-5 shadow-[0_-24px_48px_-28px_rgba(0,0,0,0.6)] transition-colors duration-300 hover:border-[#7FA8FF]/35 hover:bg-[#142a64] sm:p-7">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#7FA8FF]/35 to-transparent"
              />
              <div className="flex items-start gap-4 sm:gap-5">
                <span className="serif-accent text-2xl leading-none text-[#7FA8FF] sm:text-4xl">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="font-display text-lg font-medium tracking-tight text-white sm:text-[1.35rem]">{p.title}</h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-white/70 sm:mt-2 sm:text-[15px]">{p.desc}</p>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default WhySection;
