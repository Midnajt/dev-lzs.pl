import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useTranslation } from "react-i18next";
import { partnerLogos } from "@/config/assets";
import { partners } from "@/config/site";

const HOVER_SPRING = { type: "spring" as const, bounce: 0.36, visualDuration: 0.42 };
const REST_SPRING = { type: "spring" as const, bounce: 0.22, visualDuration: 0.28 };

type Offset = { x: number; y: number; scale: number };

const REST: Offset = { x: 0, y: 0, scale: 1 };

function offsetFrom(active: HTMLElement, node: HTMLElement): Offset {
  if (node === active) return { x: 0, y: 0, scale: 1.34 };
  const dx = node.offsetLeft + node.offsetWidth / 2 - (active.offsetLeft + active.offsetWidth / 2);
  const dy = node.offsetTop + node.offsetHeight / 2 - (active.offsetTop + active.offsetHeight / 2);
  const dist = Math.hypot(dx, dy) || 1;
  const strength = Math.max(0, 1 - dist / 240);
  const falloff = strength ** 1.35;
  const push = 48 * falloff;
  return {
    x: (dx / dist) * push,
    y: (dy / dist) * push,
    scale: 1 - 0.12 * strength,
  };
}

function PartnerBob({
  index,
  paused,
  children,
}: {
  index: number;
  paused: boolean;
  children: ReactNode;
}) {
  const dir = index % 2 === 0 ? 1 : -1;

  return (
    <motion.span
      className="partner-strip__bob"
      animate={
        paused
          ? { x: 0, y: 0 }
          : {
              x: [0, dir * 5, 0, dir * -3.5, 0],
              y: [0, dir * -2.5, 0, dir * 2, 0],
            }
      }
      transition={paused ? REST_SPRING : { duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
    >
      {children}
    </motion.span>
  );
}

export function PartnerStrip() {
  const { t } = useTranslation();
  const reduced = useReducedMotion() === true;
  const listRef = useRef<HTMLUListElement>(null);
  const itemsRef = useRef<(HTMLLIElement | null)[]>([]);
  const [hovered, setHovered] = useState<number | null>(null);
  const [focused, setFocused] = useState<number | null>(null);
  const [inView, setInView] = useState(false);
  const [offsets, setOffsets] = useState<Offset[] | null>(null);
  const active = hovered ?? focused;

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry?.isIntersecting ?? false);
      },
      { rootMargin: "80px" },
    );
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  function measure(index: number | null) {
    if (reduced || index === null) {
      setOffsets(null);
      return;
    }
    const nodes = itemsRef.current;
    const current = nodes[index];
    if (!current) {
      setOffsets(null);
      return;
    }
    setOffsets(nodes.map((node) => (node ? offsetFrom(current, node) : REST)));
  }

  return (
    <ul
      ref={listRef}
      className="partner-strip"
      aria-label={t("partners.label")}
      onMouseLeave={() => {
        setHovered(null);
        measure(focused);
      }}
      onBlur={(event) => {
        const next = event.relatedTarget;
        if (next instanceof Node && event.currentTarget.contains(next)) return;
        setFocused(null);
        if (hovered === null) measure(null);
      }}
    >
      {partners.map((partner, index) => {
        const offset = !reduced && offsets ? (offsets[index] ?? REST) : REST;
        return (
          <motion.li
            key={partner.id}
            ref={(node) => {
              itemsRef.current[index] = node;
            }}
            className="partner-strip__item"
            data-active={active === index ? "true" : undefined}
            animate={reduced ? REST : offset}
            transition={HOVER_SPRING}
          >
            <a
              className="partner-strip__link"
              href={partner.href}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => {
                setHovered(index);
                measure(index);
              }}
              onFocus={() => {
                setFocused(index);
                if (hovered === null) measure(index);
              }}
            >
              <PartnerBob index={index} paused={reduced || !inView || active !== null}>
                <img
                  src={partnerLogos[partner.id]}
                  alt={t("partners.link", { name: t(partner.labelKey) })}
                  loading="lazy"
                  decoding="async"
                />
              </PartnerBob>
            </a>
          </motion.li>
        );
      })}
    </ul>
  );
}
