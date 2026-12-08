import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState, type ReactNode } from "react";

const vectors = [
  [-130, -80],
  [100, -100],
  [120, 20],
  [140, -20],
  [-100, 80],
  [0, 120],
  [100, 120],
] as const;

const ease = [0.16, 1, 0.3, 1] as const;

export type MotionTile = {
  id: string;
  className?: string;
  content: ReactNode;
};

function systemReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Tiles arrive once per mount. Compact layout and the long first-visit path
 * are snapshotted so a resize or a parent re-render does not replay them.
 */
export function MotionGrid({
  sectionKey,
  tiles,
  firstVisit = false,
}: {
  sectionKey: string;
  tiles: MotionTile[];
  firstVisit?: boolean;
}) {
  const liveReduced = useReducedMotion();
  const [plan] = useState(() => {
    const reduced = systemReducedMotion();
    return {
      reduced,
      compact: window.matchMedia("(max-width: 900px)").matches,
      full: firstVisit && !reduced,
    };
  });
  const reduced = liveReduced === true || plan.reduced;
  const compact = plan.compact;
  const playFull = plan.full && !compact && !reduced;

  return (
    <div className="motion-viewport">
      <AnimatePresence mode="wait">
        <motion.div
          key={sectionKey}
          className="bento"
          initial={false}
          animate={{ opacity: 1 }}
          exit={{
            opacity: reduced ? 1 : 0,
            y: reduced ? 0 : -15,
            scale: reduced ? 1 : 0.96,
            transition: { duration: reduced ? 0 : 0.18, ease: "easeIn" },
          }}
        >
          {tiles.map((tile, index) => {
            const [x, y] = vectors[index % vectors.length] ?? [0, 40];
            const factor = compact ? 0.3 : playFull ? 1 : 0.55;
            return (
              <motion.div
                key={tile.id}
                className={tile.className ? `tile ${tile.className}` : "tile"}
                initial={
                  reduced
                    ? false
                    : {
                        opacity: 0,
                        x: x * factor,
                        y: y * factor,
                        scale: playFull ? 0.65 : 0.92,
                      }
                }
                animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                transition={{
                  duration: reduced ? 0 : playFull ? 0.8 : compact ? 0.45 : 0.6,
                  delay: reduced ? 0 : Math.min(index * (compact ? 0.04 : playFull ? 0.09 : 0.06), 0.54),
                  ease,
                }}
                onAnimationComplete={
                  index === 0
                    ? () => {
                        try {
                          sessionStorage.setItem("lzs-home-bento", "1");
                        } catch {
                          /* Private mode can reject storage; the entrance still plays. */
                        }
                      }
                    : undefined
                }
              >
                {tile.content}
              </motion.div>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
