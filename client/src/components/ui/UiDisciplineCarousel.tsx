import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent,
  type TransitionEvent,
} from "react";
import { useTranslation } from "react-i18next";
import { heroSlides } from "@/config/assets";
import { cn } from "@/lib/utils";

const CLONES = 2;
const DRAG_THRESHOLD = 48;
const LOCK_MS = 1000;
const AUTO_MS = 5000;
const PAGER_OFFSETS = [-2, -1, 0, 1, 2] as const;

const cards = heroSlides;

type Slide = {
  key: string;
  id: (typeof cards)[number]["id"];
  image: string;
  focus: string;
  clone: boolean;
};

function buildSlides(): Slide[] {
  const head = cards.slice(-CLONES).map((card) => ({
    key: `prev-${card.id}`,
    id: card.id,
    image: card.src,
    focus: card.focus,
    clone: true,
  }));
  const body = cards.map((card) => ({
    key: card.id,
    id: card.id,
    image: card.src,
    focus: card.focus,
    clone: false,
  }));
  const tail = cards.slice(0, CLONES).map((card) => ({
    key: `next-${card.id}`,
    id: card.id,
    image: card.src,
    focus: card.focus,
    clone: true,
  }));
  return [...head, ...body, ...tail];
}

const slides = buildSlides();

function wrapIndex(index: number) {
  const count = cards.length;
  if (index < CLONES) return index + count;
  if (index >= CLONES + count) return index - count;
  return index;
}

function pageOf(index: number) {
  const count = cards.length;
  return ((index - CLONES) % count + count) % count;
}

function dotBox(offset: number) {
  if (offset === 0) return { width: 32, height: 6 };
  if (Math.abs(offset) === 1) return { width: 5, height: 5 };
  return { width: 4, height: 4 };
}

function slotLeft(offset: number) {
  let x = 0;
  for (let cursor = -2; cursor < offset; cursor += 1) {
    x += dotBox(cursor).width + 8;
  }
  return x;
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useLayoutEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  const path = direction === "left" ? "M14.5 5.5 8 12l6.5 6.5" : "M9.5 5.5 16 12l-6.5 6.5";
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path
        d={path}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function UiDisciplineCarousel() {
  const { t } = useTranslation();
  const reduced = useReducedMotion();
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const lockRef = useRef(false);
  const timerRef = useRef<number | null>(null);
  const autoTimerRef = useRef<number | null>(null);
  const pausedRef = useRef(true);
  const draggingRef = useRef(false);
  const mountedRef = useRef(true);
  const dragRef = useRef({
    pointerId: -1,
    startX: 0,
    startY: 0,
    dx: 0,
    tracking: false,
  });
  const [index, setIndex] = useState(CLONES);
  const [animate, setAnimate] = useState(true);
  const [offset, setOffset] = useState(0);
  const [stride, setStride] = useState(0);
  const [fits, setFits] = useState(false);

  const releaseLock = useCallback(() => {
    lockRef.current = false;
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const measure = useCallback(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const card = track?.querySelector<HTMLElement>("[data-ui-card]");
    if (!viewport || !track || !card) return;
    const styles = getComputedStyle(track);
    const gap = Number.parseFloat(styles.columnGap || styles.gap || "0") || 0;
    const nextStride = card.getBoundingClientRect().width + gap;
    const count = cards.length;
    const total = count * nextStride - gap;
    setStride(nextStride);
    setFits(total <= viewport.clientWidth + 1);
  }, []);

  useLayoutEffect(() => {
    measure();
    const viewport = viewportRef.current;
    if (!viewport) return;
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    return () => observer.disconnect();
  }, [measure]);

  useEffect(() => {
    if (animate) return;
    const frame = window.requestAnimationFrame(() => {
      setAnimate(true);
      releaseLock();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [animate, releaseLock]);

  const step = useCallback(
    (direction: 1 | -1) => {
      if (lockRef.current || fits) return;
      if (reduced) {
        setAnimate(false);
        setIndex((current) => wrapIndex(current + direction));
        return;
      }
      lockRef.current = true;
      timerRef.current = window.setTimeout(releaseLock, LOCK_MS);
      setAnimate(true);
      setIndex((current) => current + direction);
    },
    [fits, reduced, releaseLock],
  );

  const stepRef = useRef(step);
  const reducedRef = useRef(reduced);
  const fitsRef = useRef(fits);
  stepRef.current = step;
  reducedRef.current = reduced;
  fitsRef.current = fits;

  const clearAuto = useCallback(() => {
    if (autoTimerRef.current !== null) {
      window.clearTimeout(autoTimerRef.current);
      autoTimerRef.current = null;
    }
  }, []);

  const armAutoRef = useRef<() => void>(() => {});

  const armAuto = useCallback(() => {
    clearAuto();
    if (reducedRef.current || fitsRef.current || pausedRef.current || !mountedRef.current) return;
    autoTimerRef.current = window.setTimeout(() => {
      autoTimerRef.current = null;
      if (
        !mountedRef.current ||
        document.hidden ||
        reducedRef.current ||
        fitsRef.current ||
        pausedRef.current
      ) {
        return;
      }
      if (draggingRef.current) {
        armAutoRef.current();
        return;
      }
      stepRef.current(1);
      armAutoRef.current();
    }, AUTO_MS);
  }, [clearAuto]);

  armAutoRef.current = armAuto;

  useEffect(() => {
    if (reduced || fits) {
      clearAuto();
      return;
    }
    if (!pausedRef.current) armAuto();
  }, [reduced, fits, clearAuto, armAuto]);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    let cancelled = false;
    let inView = false;

    const sync = () => {
      if (cancelled) return;
      const nextPaused = document.hidden || !inView;
      if (nextPaused === pausedRef.current) return;
      pausedRef.current = nextPaused;
      if (nextPaused || reducedRef.current || fitsRef.current) {
        clearAuto();
        return;
      }
      armAutoRef.current();
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (cancelled) return;
      inView = entry.isIntersecting;
      sync();
    });
    observer.observe(node);
    document.addEventListener("visibilitychange", sync);

    return () => {
      cancelled = true;
      pausedRef.current = true;
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      clearAuto();
    };
  }, [clearAuto]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const onTransitionEnd = (event: TransitionEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget || event.propertyName !== "transform") return;
    const next = wrapIndex(index);
    if (next !== index) {
      setAnimate(false);
      setIndex(next);
      return;
    }
    releaseLock();
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (fits || lockRef.current || event.button !== 0) return;
    draggingRef.current = true;
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      dx: 0,
      tracking: true,
    };
    const endOutside = (native: globalThis.PointerEvent) => {
      window.removeEventListener("pointerup", endOutside);
      window.removeEventListener("pointercancel", endOutside);
      if (!draggingRef.current || !mountedRef.current) return;
      const viewport = viewportRef.current;
      const target = native.target;
      if (viewport && target instanceof Node && viewport.contains(target)) return;
      draggingRef.current = false;
      dragRef.current.tracking = false;
      dragRef.current.dx = 0;
      armAutoRef.current();
    };
    window.addEventListener("pointerup", endOutside);
    window.addEventListener("pointercancel", endOutside);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.tracking || event.pointerId !== drag.pointerId) return;
    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    const captured = event.currentTarget.hasPointerCapture(event.pointerId);
    if (!captured) {
      if (Math.abs(dx) < 8 || Math.abs(dx) <= Math.abs(dy)) return;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    drag.dx = dx;
    setOffset(dx);
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.tracking || event.pointerId !== drag.pointerId) return;
    const dx = drag.dx;
    draggingRef.current = false;
    dragRef.current = { ...drag, tracking: false, dx: 0 };
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    setOffset(0);
    if (Math.abs(dx) >= DRAG_THRESHOLD) step(dx < 0 ? 1 : -1);
    armAuto();
  };

  const translate = stride === 0 ? 0 : -index * stride + offset;
  const page = pageOf(index);
  const count = cards.length;
  const instant = !animate || reduced;

  return (
    <div ref={sectionRef} className="ui-sample ui-carousel">
      <div className="container ui-carousel__intro">
        <h2 id="ui-carousel-title">{t("ui.carousel.title")}</h2>
        <p className="ui-carousel__lead">{t("ui.carousel.lead")}</p>
      </div>
      <div
        ref={viewportRef}
        className={cn("ui-carousel__viewport", offset !== 0 && "is-dragging")}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div
          ref={trackRef}
          className={cn("ui-carousel__track", (!animate || reduced || offset !== 0) && "is-instant")}
          style={{ transform: `translateX(${translate}px)` }}
          onTransitionEnd={onTransitionEnd}
        >
          {slides.map((slide) => (
            <article
              key={slide.key}
              className="ui-carousel__card"
              data-ui-card=""
              aria-hidden={slide.clone || undefined}
            >
              <img
                className="ui-carousel__image"
                src={slide.image}
                alt={slide.clone ? "" : t(`ui.carousel.cards.${slide.id}.alt`)}
                style={{ objectPosition: slide.focus }}
                width={1200}
                height={800}
                loading="lazy"
                decoding="async"
                draggable={false}
              />
              <div className="ui-carousel__scrim" />
              <p className="ui-carousel__title">{t(`ui.carousel.cards.${slide.id}.title`)}</p>
            </article>
          ))}
        </div>
      </div>
      <div className="container ui-carousel__toolbar">
        {fits ? null : (
          <div className={cn("ui-carousel__pager", instant && "is-instant")} aria-hidden="true">
            {PAGER_OFFSETS.map((dotOffset) => {
              const cardIndex = (page + dotOffset + count) % count;
              const box = dotBox(dotOffset);
              return (
                <span
                  key={cards[cardIndex].id}
                  className={cn("ui-carousel__dot", dotOffset === 0 && "is-active")}
                  style={{ left: slotLeft(dotOffset), width: box.width, height: box.height }}
                />
              );
            })}
          </div>
        )}
        <div className="ui-carousel__nav">
          <button
            type="button"
            onClick={() => {
              step(-1);
              armAuto();
            }}
            disabled={fits}
            aria-label={t("ui.carousel.prev")}
          >
            <Chevron direction="left" />
          </button>
          <button
            type="button"
            onClick={() => {
              step(1);
              armAuto();
            }}
            disabled={fits}
            aria-label={t("ui.carousel.next")}
          >
            <Chevron direction="right" />
          </button>
        </div>
      </div>
    </div>
  );
}
