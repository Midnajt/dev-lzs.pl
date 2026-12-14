import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { heroSlides } from "@/config/assets";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";

const BULLETS = ["a", "b", "c"] as const;

const STEPS = [
  { id: "club", imageId: "football" },
  { id: "scale", imageId: "boxing" },
  { id: "olympics", imageId: "sailing" },
  { id: "pillars", imageId: "skiing" },
] as const;

type StepId = (typeof STEPS)[number]["id"];

function slideFor(imageId: (typeof STEPS)[number]["imageId"]) {
  const slide = heroSlides.find((item) => item.id === imageId);
  if (!slide) throw new Error(`Missing slide ${imageId}`);
  return slide;
}

function stepValues(id: StepId) {
  if (id === "club") {
    return {
      date: site.firstClubRegisteredOn,
      year: site.foundedYear,
      club: site.firstClub,
    };
  }
  if (id === "scale") {
    return {
      regions: site.voivodeshipCount,
      members: site.membersApproxThousands,
      clubs: site.clubsApproxThousands,
    };
  }
  if (id === "olympics") return { count: site.olympiansMin };
  return {};
}

/** The step whose middle sits nearest the reading line stays bright. */
function activeIndex(steps: Array<HTMLLIElement | null>) {
  const target = window.innerHeight * 0.46;
  let best = 0;
  let bestDistance = Number.POSITIVE_INFINITY;
  steps.forEach((step, index) => {
    if (!step) return;
    const rect = step.getBoundingClientRect();
    const distance = Math.abs(rect.top + rect.height / 2 - target);
    if (distance < bestDistance) {
      bestDistance = distance;
      best = index;
    }
  });
  return best;
}

export function UiStepScroll() {
  const { t } = useTranslation();
  const itemRefs = useRef<Array<HTMLLIElement | null>>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const next = activeIndex(itemRefs.current);
      setActive((current) => (current === next ? current : next));
    };
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="ui-sample ui-steps">
      <div className="container">
        <h2 id="ui-steps-title">{t("ui.steps.title")}</h2>
        <div className="ui-steps__grid">
          <ol className="ui-steps__steps">
            {STEPS.map((step, index) => {
              const slide = slideFor(step.imageId);
              const values = stepValues(step.id);
              return (
                <li
                  key={step.id}
                  ref={(node) => {
                    itemRefs.current[index] = node;
                  }}
                  className={cn("ui-steps__step", index === active && "is-active")}
                  aria-current={index === active ? "step" : undefined}
                >
                  <p className="ui-steps__index" aria-hidden="true" />
                  <h3>{t(`ui.steps.items.${step.id}.title`)}</h3>
                  <p>{t(`ui.steps.items.${step.id}.lead`, values)}</p>
                  <ul>
                    {BULLETS.map((key) => (
                      <li key={key}>{t(`ui.steps.items.${step.id}.bullets.${key}`, values)}</li>
                    ))}
                  </ul>
                  <img
                    className="ui-steps__photo"
                    src={slide.src}
                    alt={t(`ui.steps.items.${step.id}.alt`)}
                    style={{ objectPosition: slide.focus }}
                    width={slide.width}
                    height={slide.height}
                    loading="lazy"
                    decoding="async"
                  />
                </li>
              );
            })}
          </ol>
          <div className="ui-steps__stage">
            <div className="ui-steps__sticky">
              {STEPS.map((step, index) => {
                const slide = slideFor(step.imageId);
                return (
                  <img
                    key={step.id}
                    src={slide.src}
                    alt=""
                    aria-hidden="true"
                    className={cn(index === active && "is-active")}
                    style={{ objectPosition: slide.focus }}
                    width={slide.width}
                    height={slide.height}
                    loading="lazy"
                    decoding="async"
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
