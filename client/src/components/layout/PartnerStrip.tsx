import { useLayoutEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { useTranslation } from "react-i18next";
import { partnerLogos } from "@/config/assets";
import { partners } from "@/config/site";

const PULSE_SCALE = 1.34;
const HOVER_SCALE = 1.52;
const RESTITUTION = 0.86;

type Pack = {
  width: number;
  height: number;
  cols: number;
  rows: number;
  orb: number;
  step: number;
  count: number;
};

type Ball = {
  el: HTMLElement;
  x: number;
  y: number;
  vx: number;
  vy: number;
  scale: number;
  scaleV: number;
  pulse: 0 | 1 | 2 | 3;
  hold: number;
  hot: boolean;
  z: number;
};

function measurePack(width: number): Pack {
  const safe = Math.max(180, Math.round(width));
  const rows = safe < 720 ? 4 : 3;
  const target = safe < 720 ? 78 : 100;
  let cols = Math.max(4, Math.round(safe / (target * 0.72)));
  let orb = safe / ((cols - 1) * 0.7 + 1);
  if (orb > 118) {
    cols += 1;
    orb = safe / ((cols - 1) * 0.7 + 1);
  } else if (orb < 62 && cols > 4) {
    cols -= 1;
    orb = safe / ((cols - 1) * 0.7 + 1);
  }
  const step = orb * 0.7;
  const height = (rows - 1) * step + orb;
  return { width: safe, height, cols, rows, orb, step, count: cols * rows };
}

function hitTest(balls: Ball[], x: number, y: number, half: number) {
  let found = -1;
  let best = Number.POSITIVE_INFINITY;
  for (let i = 0; i < balls.length; i++) {
    const ball = balls[i];
    const dx = x - (ball.x + half);
    const dy = y - (ball.y + half);
    const rad = half * ball.scale;
    const dist = dx * dx + dy * dy;
    if (dist <= rad * rad && dist < best) {
      best = dist;
      found = i;
    }
  }
  return found;
}

function simulate(
  balls: Ball[],
  pack: Pack,
  dt: number,
  pointerInside: boolean,
  hot: number,
  clock: { acc: number; next: number },
) {
  const n = balls.length;
  const half = pack.orb / 2;

  if (!pointerInside) {
    clock.acc += dt;
    if (clock.acc >= clock.next) {
      clock.acc = 0;
      clock.next = 0.32 + Math.random() * 0.45;
      let pulsing = 0;
      for (let i = 0; i < n; i++) if (balls[i].pulse !== 0) pulsing += 1;
      if (pulsing < 3) {
        const index = (Math.random() * n) | 0;
        const ball = balls[index];
        if (ball && ball.pulse === 0 && index !== hot) ball.pulse = 1;
      }
    }
  }

  for (let i = 0; i < n; i++) {
    const ball = balls[i];
    const isHot = i === hot;
    if (ball.hot !== isHot) {
      ball.hot = isHot;
      if (isHot) ball.el.dataset.active = "true";
      else delete ball.el.dataset.active;
    }
    if (pointerInside && (ball.pulse === 1 || ball.pulse === 2)) ball.pulse = 3;
    const grown = ball.pulse === 1 || ball.pulse === 2;
    const target = isHot ? HOVER_SCALE : grown ? PULSE_SCALE : 1;
    ball.scaleV += ((target - ball.scale) * 52 - ball.scaleV * 11) * dt;
    ball.scale += ball.scaleV * dt;
    if (ball.scale < 0.96) ball.scale = 0.96;
    if (ball.scale > 1.68) ball.scale = 1.68;
    if (ball.pulse === 1 && ball.scale > PULSE_SCALE - 0.04 && ball.scaleV < 0.4) {
      ball.pulse = 2;
      ball.hold = 0.55;
    }
    if (ball.pulse === 2) {
      ball.hold -= dt;
      if (ball.hold <= 0) ball.pulse = 3;
    }
    if (ball.pulse === 3 && !isHot && Math.abs(ball.scale - 1) < 0.03 && Math.abs(ball.scaleV) < 0.2) {
      ball.pulse = 0;
      ball.scale = 1;
      ball.scaleV = 0;
    }
    if (isHot) {
      ball.vx *= 0.9;
      ball.vy *= 0.9;
    }
    ball.x += ball.vx * dt;
    ball.y += ball.vy * dt;
  }

  for (let pass = 0; pass < 2; pass++) {
    for (let i = 0; i < n; i++) {
      const a = balls[i];
      let ax = a.x + half;
      let ay = a.y + half;
      for (let j = i + 1; j < n; j++) {
        const b = balls[j];
        const bx = b.x + half;
        const by = b.y + half;
        const dx = bx - ax;
        const dy = by - ay;
        const min = pack.orb * 0.7 * (a.scale + b.scale) * 0.5;
        const dist2 = dx * dx + dy * dy;
        if (dist2 >= min * min) continue;
        const dist = dist2 > 0.04 ? Math.sqrt(dist2) : 0.2;
        const nx = dx / dist;
        const ny = dy / dist;
        const overlap = (min - dist) * 0.55;
        a.x -= nx * overlap;
        a.y -= ny * overlap;
        ax -= nx * overlap;
        ay -= ny * overlap;
        b.x += nx * overlap;
        b.y += ny * overlap;
        if (pass === 0) {
          const approach = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
          if (approach > 0) {
            const impulse = approach * 0.9;
            a.vx -= impulse * nx;
            a.vy -= impulse * ny;
            b.vx += impulse * nx;
            b.vy += impulse * ny;
          }
        }
      }
    }

    for (let i = 0; i < n; i++) {
      const ball = balls[i];
      const rad = half * ball.scale;
      const cx = ball.x + half;
      const cy = ball.y + half;
      if (cx - rad < 0) {
        ball.x = rad - half;
        if (ball.vx < 0) ball.vx = -ball.vx * RESTITUTION;
      } else if (cx + rad > pack.width) {
        ball.x = pack.width - rad - half;
        if (ball.vx > 0) ball.vx = -ball.vx * RESTITUTION;
      }
      if (cy - rad < 0) {
        ball.y = rad - half;
        if (ball.vy < 0) ball.vy = -ball.vy * RESTITUTION;
      } else if (cy + rad > pack.height) {
        ball.y = pack.height - rad - half;
        if (ball.vy > 0) ball.vy = -ball.vy * RESTITUTION;
      }
    }
  }

  for (let i = 0; i < n; i++) {
    const ball = balls[i];
    const speed2 = ball.vx * ball.vx + ball.vy * ball.vy;
    if (speed2 > 34 * 34) {
      const scale = 34 / Math.sqrt(speed2);
      ball.vx *= scale;
      ball.vy *= scale;
    } else if (!ball.hot && speed2 < 8 * 8) {
      if (speed2 > 1) {
        const scale = 8 / Math.sqrt(speed2);
        ball.vx *= scale;
        ball.vy *= scale;
      } else {
        const angle = (i * 2.399) % (Math.PI * 2);
        ball.vx = Math.cos(angle) * 8;
        ball.vy = Math.sin(angle) * 8;
      }
    }
    const z = ball.hot ? 4 : ball.scale > 1.06 ? 3 : 1;
    if (ball.z !== z) {
      ball.z = z;
      ball.el.style.zIndex = String(z);
    }
    ball.el.style.transform = `translate3d(${ball.x.toFixed(2)}px,${ball.y.toFixed(2)}px,0) scale(${ball.scale.toFixed(3)})`;
  }
}

export function PartnerStrip() {
  const { t } = useTranslation();
  const reduced = useReducedMotion() === true;
  const listRef = useRef<HTMLUListElement>(null);
  const itemsRef = useRef<(HTMLLIElement | null)[]>([]);
  const pointerInside = useRef(false);
  const pointerHot = useRef(-1);
  const focusHot = useRef(-1);
  const [pack, setPack] = useState(() => measurePack(960));

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const apply = (width: number) => {
      const next = measurePack(width);
      setPack((prev) =>
        prev.width === next.width && prev.count === next.count && prev.orb === next.orb ? prev : next,
      );
    };
    const observer = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width ?? 0;
      if (width > 0) apply(width);
    });
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list || reduced) return;
    const balls: Ball[] = [];
    const { orb, step, cols } = pack;
    for (let index = 0; index < pack.count; index++) {
      const el = itemsRef.current[index];
      if (!el) continue;
      const col = index % cols;
      const row = Math.floor(index / cols);
      const x = col * step;
      const y = row * step;
      const angle = Math.random() * Math.PI * 2;
      const speed = 10 + Math.random() * 10;
      const ball: Ball = {
        el,
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        scale: 1,
        scaleV: 0,
        pulse: 0,
        hold: 0,
        hot: false,
        z: 1,
      };
      el.style.transform = `translate3d(${x}px,${y}px,0) scale(1)`;
      balls.push(ball);
    }

    const clock = { acc: 0, next: 0.2 };
    const visible = { current: true };
    let frame = 0;
    let last = performance.now();

    const onMove = (event: PointerEvent) => {
      pointerInside.current = true;
      const rect = list.getBoundingClientRect();
      pointerHot.current = hitTest(balls, event.clientX - rect.left, event.clientY - rect.top, orb / 2);
    };
    const onLeave = () => {
      pointerInside.current = false;
      pointerHot.current = -1;
    };
    const tick = (now: number) => {
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      if (visible.current) {
        const hot = pointerInside.current ? pointerHot.current : focusHot.current;
        simulate(balls, pack, dt, pointerInside.current, hot, clock);
      }
      frame = requestAnimationFrame(tick);
    };

    const intersection = new IntersectionObserver(([entry]) => {
      visible.current = entry?.isIntersecting ?? false;
    });
    intersection.observe(list);
    list.addEventListener("pointermove", onMove);
    list.addEventListener("pointerleave", onLeave);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      intersection.disconnect();
      list.removeEventListener("pointermove", onMove);
      list.removeEventListener("pointerleave", onLeave);
      for (const ball of balls) {
        ball.el.style.transform = "";
        ball.el.style.zIndex = "";
        delete ball.el.dataset.active;
      }
    };
  }, [pack, reduced]);

  const cells = Array.from({ length: pack.count }, (_, index) => partners[index % partners.length]);

  return (
    <ul
      ref={listRef}
      className={reduced ? "partner-strip" : "partner-strip partner-strip--live"}
      style={{ height: reduced ? undefined : pack.height, ["--orb" as string]: `${pack.orb}px` }}
      aria-label={t("partners.label")}
      onBlur={(event) => {
        const next = event.relatedTarget;
        if (next instanceof Node && event.currentTarget.contains(next)) return;
        focusHot.current = -1;
      }}
    >
      {cells.map((partner, index) => (
        <li
          key={`${partner.id}-${index}`}
          ref={(node) => {
            itemsRef.current[index] = node;
          }}
          className="partner-strip__item"
        >
          <a
            className="partner-strip__link"
            href={partner.href}
            target="_blank"
            rel="noopener noreferrer"
            onFocus={() => {
              focusHot.current = index;
            }}
          >
            <img
              src={partnerLogos[partner.id]}
              alt={t("partners.link", { name: t(partner.labelKey) })}
              loading="lazy"
              decoding="async"
            />
          </a>
        </li>
      ))}
    </ul>
  );
}
