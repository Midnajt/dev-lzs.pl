import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { useTranslation } from "react-i18next";
import { heroSlides } from "@/config/assets";
import { cn } from "@/lib/utils";
import "@/styles/hero.css";

const SLIDE_MS = 7000;

function prefersReduced(live: boolean | null) {
  if (live !== null) return live;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function HomeHero() {
  const { t } = useTranslation();
  const reduced = prefersReduced(useReducedMotion());
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const gesture = useRef<{ x: number; y: number } | null>(null);
  const count = heroSlides.length;
  const rotating = !reduced && !paused && !hovered && !focused && !hidden;

  useEffect(() => {
    const onChange = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onChange);
    return () => document.removeEventListener("visibilitychange", onChange);
  }, []);

  useEffect(() => {
    if (!rotating) return;
    const timer = window.setTimeout(() => {
      setIndex((current) => (current + 1) % count);
    }, SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [rotating, index, count]);

  function go(step: number) {
    setIndex((current) => (current + step + count) % count);
  }

  function onPointerDown(event: PointerEvent<HTMLElement>) {
    if (event.button !== 0) return;
    if ((event.target as HTMLElement).closest("button")) return;
    gesture.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function onPointerUp(event: PointerEvent<HTMLElement>) {
    const start = gesture.current;
    gesture.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy)) return;
    go(dx < 0 ? 1 : -1);
  }

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(-1);
    }
  }

  return (
    <section
      className="home-hero"
      aria-roledescription={t("home.hero.carousel")}
      aria-label={t("home.hero.label")}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={() => {
        gesture.current = null;
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
      onKeyDown={onKeyDown}
    >
      <div className="home-hero__viewport">
        {heroSlides.map((slide, slideIndex) => {
          const active = slideIndex === index;
          return (
            <div key={slide.id} className={cn("home-hero__slide", active && "is-active")} aria-hidden={!active}>
              <img
                src={slide.src}
                alt={active ? t(`home.hero.slides.${slide.id}`) : ""}
                width={slide.width}
                height={slide.height}
                style={{ objectPosition: slide.focus }}
                decoding="async"
                fetchPriority={slideIndex === 0 ? "high" : "low"}
              />
            </div>
          );
        })}
      </div>
      <button type="button" className="home-hero__arrow home-hero__arrow--prev" onClick={() => go(-1)}>
        <ChevronLeft aria-hidden="true" size={22} />
        <span className="visually-hidden">{t("home.hero.prev")}</span>
      </button>
      <button type="button" className="home-hero__arrow home-hero__arrow--next" onClick={() => go(1)}>
        <ChevronRight aria-hidden="true" size={22} />
        <span className="visually-hidden">{t("home.hero.next")}</span>
      </button>
      <div className="home-hero__bar">
        <div className="home-hero__dots" role="group" aria-label={t("home.hero.label")}>
          {heroSlides.map((slide, slideIndex) => (
            <button
              key={slide.id}
              type="button"
              className="home-hero__dot"
              aria-current={slideIndex === index ? "true" : undefined}
              aria-label={t("home.hero.dot", {
                title: t(`home.hero.slides.${slide.id}`),
                current: slideIndex + 1,
                total: count,
              })}
              onClick={() => setIndex(slideIndex)}
            />
          ))}
        </div>
        {reduced ? null : (
          <button
            type="button"
            className="home-hero__pause"
            aria-pressed={paused}
            onClick={() => setPaused((value) => !value)}
          >
            {paused ? <Play aria-hidden="true" size={18} /> : <Pause aria-hidden="true" size={18} />}
            <span className="visually-hidden">{paused ? t("home.hero.play") : t("home.hero.pause")}</span>
          </button>
        )}
      </div>
    </section>
  );
}
