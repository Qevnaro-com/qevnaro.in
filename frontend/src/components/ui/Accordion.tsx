import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { DUR, EASE } from '../../lib/motion';

/** Hairline FAQ list. Answers stay in the DOM so crawlers always get them. */
export const Accordion = ({
  items,
  mobileLimit,
}: {
  items: { q: string; a: string }[];
  mobileLimit?: number;
}) => {
  const [open, setOpen] = useState<number | null>(0);
  const [showAllMobile, setShowAllMobile] = useState(false);

  const hasMoreMobile = typeof mobileLimit === 'number' && items.length > mobileLimit;

  return (
    <div className="border-t border-line-strong">
      {items.map((f, i) => {
        const isOpen = open === i;
        const hideOnPhone = hasMoreMobile && !showAllMobile && i >= mobileLimit;
        return (
          <div key={i} className={`border-b border-line-strong ${hideOnPhone ? 'hidden sm:block' : ''}`}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-start justify-between gap-4 py-4 text-left sm:gap-6 sm:py-5"
              >
                <span
                  className={`font-display text-base font-medium leading-snug tracking-tight transition-colors sm:text-xl ${
                    isOpen ? 'text-fg' : 'text-fg-soft group-hover:text-fg'
                  }`}
                >
                  {f.q}
                </span>
                <span
                  className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border transition-all duration-300 sm:h-8 sm:w-8 ${
                    isOpen
                      ? 'rotate-45 border-brand-navy bg-brand-navy text-white'
                      : 'border-line-strong text-fg-muted group-hover:border-fg group-hover:text-fg'
                  }`}
                  aria-hidden="true"
                >
                  <Plus className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </span>
              </button>
            </h3>
            <motion.div
              id={`faq-${i}`}
              role="region"
              initial={false}
              animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
              transition={{ duration: DUR.fast, ease: EASE }}
              className="overflow-hidden"
              style={{ visibility: isOpen ? 'visible' : 'hidden' }}
            >
              <p className="max-w-2xl pb-5 pr-6 text-[14.5px] leading-relaxed text-fg-soft sm:pb-6 sm:pr-12 sm:text-base">{f.a}</p>
            </motion.div>
          </div>
        );
      })}
      {hasMoreMobile && (
        <div className="py-4 text-center sm:hidden">
          <button
            type="button"
            onClick={() => setShowAllMobile((v) => !v)}
            className="inline-flex items-center rounded-full border border-line-strong bg-surface px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-fg transition-colors hover:border-fg"
          >
            {showAllMobile ? 'Show fewer questions' : `Show all ${items.length} questions`}
          </button>
        </div>
      )}
    </div>
  );
};
