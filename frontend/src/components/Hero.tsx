import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { Button } from './ui/Button';
import { Magnetic } from './ui/Magnetic';
import { Eyebrow } from './ui/Reveal';
import { SplitText } from './ui/SplitText';
import { HeroTidecrest } from './ui/HeroTidecrest';

const MARQUEE = [
  'Enterprise Web Platforms',
  'Cross-Platform Mobile Apps',
  'SEO & AI Search Visibility',
  'Full-Funnel Performance',
  'Brand & Product Strategy',
  'AI Automation & Agents',
];

const HERO_PILLARS = [
  'In-house Design & Engineering',
  'SEO, GEO & Paid Growth',
  'AI Agents & Automation',
];

export const Hero: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 95]);
  const fade = useTransform(scrollYProgress, [0, 0.72], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);

  return (
    <section
      ref={ref}
      data-hero
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden border-b border-line bg-canvas"
      aria-label="Introduction"
    >
      {/* Tidecrest-inspired Three.js 3D terrain wave backdrop in light theme */}
      <motion.div style={{ scale }} className="pointer-events-none absolute inset-0 -z-10 will-change-transform" aria-hidden="true">
        <HeroTidecrest />
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-canvas/85 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_62%_46%_at_50%_40%,rgba(250,250,247,0.82)_0%,rgba(250,250,247,0.42)_55%,transparent_88%)]" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-canvas to-transparent" />
      </motion.div>

      <motion.div
        style={{ y, opacity: fade }}
        className="container-x flex flex-1 flex-col items-center justify-center pb-6 pt-24 text-center sm:pb-10 sm:pt-28"
      >
        <div className="mx-auto flex max-w-3xl flex-col items-center">
          <div
            className="fade-up rounded-full border border-line-strong/80 bg-surface/85 px-4 py-1.5 shadow-[0_2px_12px_-4px_rgba(12,29,72,0.08)]"
            style={{ animationDelay: '0.05s' }}
          >
            <Eyebrow>
              Technology &amp; growth agency<span className="hidden sm:inline"> · India &amp; Worldwide</span>
            </Eyebrow>
          </div>

          <SplitText
            as="h1"
            delay={0.12}
            text="Websites, apps and marketing, built by one team."
            accent="one team."
            className="mt-4 font-display text-[clamp(2.1rem,4.1vw,3.85rem)] font-medium leading-[1.05] tracking-[-0.036em] text-fg"
          />

          <p
            className="fade-up mt-4 max-w-xl text-[15px] leading-relaxed text-fg-soft sm:text-[17px]"
            style={{ animationDelay: '0.4s' }}
          >
            Qevnaro designs and builds your website or app, then runs the SEO, ads and AI automation that
            bring customers to it. One partner from first sketch to steady growth.
          </p>

          <div
            className="fade-up mt-7 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row"
            style={{ animationDelay: '0.52s' }}
          >
            <Magnetic>
              <Button to="/contact" size="md" className="w-full sm:w-auto">
                Start a project
              </Button>
            </Magnetic>
            <Magnetic>
              <Button to="/work" variant="outline" size="md" className="w-full bg-surface/90 sm:w-auto">
                See our work
              </Button>
            </Magnetic>
          </div>

          <ul
            className="fade-up mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 font-mono text-[10px] uppercase tracking-[0.11em] text-fg-muted sm:mt-6 sm:gap-x-5 sm:gap-y-2 sm:text-[11px]"
            style={{ animationDelay: '0.64s' }}
          >
            {HERO_PILLARS.map((item, idx) => (
              <li key={item} className="flex items-center gap-5">
                {idx > 0 && <span className="hidden h-1 w-1 rounded-full bg-brand-blue/50 sm:inline-block" aria-hidden="true" />}
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>

      {/* Capability marquee (translucent without blur over WebGL for 60fps compositing) */}
      <div
        className="relative border-t border-line bg-canvas/85 py-3.5 [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]"
        aria-label="Core capabilities"
      >
        <div className="animate-marquee flex w-max gap-10 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.18em] text-fg-muted">
          {[...MARQUEE, ...MARQUEE].map((t, i) => (
            <span key={i} className="flex items-center gap-10">
              {t}
              <span className="h-1 w-1 rounded-full bg-brand-blue/70" />
            </span>
          ))}
        </div>
      </div>

      <a
        href="#intro"
        aria-label="Scroll to content"
        className="absolute bottom-16 right-8 hidden flex-col items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.28em] text-fg-muted transition-colors hover:text-fg lg:flex"
      >
        Scroll
        <motion.span animate={{ y: [0, 5, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}>
          <ArrowDown className="h-3.5 w-3.5" />
        </motion.span>
      </a>
    </section>
  );
};

export default Hero;
