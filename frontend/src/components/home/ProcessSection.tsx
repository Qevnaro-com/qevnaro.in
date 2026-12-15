import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import { Eyebrow, Reveal, SplitHeading } from '../ui/Reveal';

const PROCESS_STEPS = [
  {
    n: '01', title: 'Discover',
    desc: 'We understand your business, audience and goals before proposing anything.',
    does: ['Stakeholder conversations and goal setting', 'Audience and market understanding', 'Review of your existing site, product and channels'],
    gets: ['A shared understanding of objectives', 'Clear priorities and constraints'],
  },
  {
    n: '02', title: 'Strategize',
    desc: 'We define scope, architecture, creative direction and growth strategy.',
    does: ['Scope and technical architecture', 'Creative direction and information structure', 'Growth and measurement plan'],
    gets: ['A written plan and roadmap', 'Agreed scope, milestones and approach'],
  },
  {
    n: '03', title: 'Create & Build',
    desc: 'We design, develop, write, integrate and execute.',
    does: ['UI/UX design and brand work', 'Front-end, back-end and integrations', 'Content, creative and campaign setup'],
    gets: ['Working builds you can review early', 'Regular demos and feedback loops'],
  },
  {
    n: '04', title: 'Launch & Optimize',
    desc: 'We test, deploy, measure and refine.',
    does: ['Quality assurance and performance checks', 'Deployment and go-live support', 'Tracking, measurement and refinement'],
    gets: ['A tested, launched product or campaign', 'Data to guide the next improvements'],
  },
  {
    n: '05', title: 'Grow & Support',
    desc: 'Maintenance, insights, optimisation and ongoing improvements.',
    does: ['Maintenance and monitoring', 'Reporting and insight', 'Continued optimisation and new features'],
    gets: ['A partner after launch', 'A steady cycle of improvement'],
  },
];

/** Five steps on a timeline whose line fills as you scroll past. Collapsible per step on mobile. */
export const ProcessSection: React.FC = () => {
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 0.7', 'end 0.6'] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const [activeIdx, setActiveIdx] = useState(0);
  const [mobileOpen, setMobileOpen] = useState<number | null>(0);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const idx = Math.min(PROCESS_STEPS.length - 1, Math.max(0, Math.floor(v * PROCESS_STEPS.length)));
    setActiveIdx((prev) => (prev === idx ? prev : idx));
  });

  return (
    <section className="section-y border-t border-line bg-surface" aria-labelledby="process-heading">
      <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Reveal><Eyebrow>How we work</Eyebrow></Reveal>
            <SplitHeading
              as="h2"
              text="From first conversation to steady growth."
              accent="steady growth."
              className="t-h1 mt-4 text-fg sm:mt-5"
            />
            <span id="process-heading" className="sr-only">Our process</span>
            <Reveal delay={0.1}>
              <Link to="/process" className="group mt-6 inline-flex items-center gap-2 text-[15px] font-medium text-fg sm:mt-8">
                <span className="link-underline">See the full process</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
        </div>

        <ol ref={list} className="relative lg:col-span-8">
          <span className="absolute bottom-0 left-[19px] top-0 w-px bg-line-strong" aria-hidden="true" />
          <motion.span
            style={{ scaleY: fill }}
            className="absolute bottom-0 left-[19px] top-0 w-px origin-top bg-brand-blue"
            aria-hidden="true"
          />
          {PROCESS_STEPS.map((s, i) => {
            const reached = i <= activeIdx;
            const openOnPhone = mobileOpen === i;
            return (
              <Reveal
                as="li"
                key={s.n}
                delay={0.04 * i}
                className="relative grid gap-4 pb-8 pl-14 last:pb-0 sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] sm:gap-8 sm:pb-10 sm:pl-16"
              >
                <span
                  className={`absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full border font-mono text-xs transition-colors duration-300 ${
                    reached ? 'border-brand-blue bg-brand-navy text-white shadow-[0_0_0_4px_rgba(49,117,254,0.12)]' : 'border-line-strong bg-surface text-fg'
                  }`}
                >
                  {s.n}
                </span>
                <div>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(openOnPhone ? null : i)}
                    aria-expanded={openOnPhone}
                    className="flex w-full items-center justify-between gap-3 text-left sm:pointer-events-none"
                  >
                    <h3 className="font-display text-xl font-medium tracking-tight text-fg sm:text-2xl">{s.title}</h3>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-fg-muted transition-transform duration-300 sm:hidden ${
                        openOnPhone ? 'rotate-180 text-brand-blue' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-fg-soft sm:mt-2.5 sm:text-[15px]">{s.desc}</p>
                </div>
                <div
                  className={`gap-4 rounded-[var(--radius-md)] border border-line bg-canvas/70 p-4 sm:grid sm:grid-cols-2 sm:p-5 ${
                    openOnPhone ? 'grid' : 'hidden'
                  }`}
                >
                  <div>
                    <p className="t-micro text-fg-muted">What we do</p>
                    <ul className="mt-2.5 space-y-2 sm:mt-3 sm:space-y-2.5">
                      {s.does.map((d) => (
                        <li key={d} className="flex gap-2.5 text-sm leading-snug text-fg-soft">
                          <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-brand-blue" />
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="t-micro text-fg-muted">What you get</p>
                    <ul className="mt-2.5 space-y-2 sm:mt-3 sm:space-y-2.5">
                      {s.gets.map((d) => (
                        <li key={d} className="flex gap-2.5 text-sm leading-snug text-fg-soft">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-blue" />
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default ProcessSection;
