import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
const ease = [0.16, 1, 0.3, 1] as const;

function reducedNow(live: boolean | null) {
  if (live !== null) return live;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function SectionTransition({
  sectionKey,
  children,
}: {
  sectionKey: string;
  children: ReactNode;
}) {
  const reduced = reducedNow(useReducedMotion());

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={sectionKey}
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{
          opacity: reduced ? 1 : 0,
          y: reduced ? 0 : -15,
          scale: reduced ? 1 : 0.96,
          pointerEvents: "none",
          transition: { duration: reduced ? 0 : 0.18, ease: "easeIn" },
        }}
        transition={{ duration: reduced ? 0 : 0.18, ease }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
