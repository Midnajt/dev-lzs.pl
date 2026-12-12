import { useRef, type KeyboardEvent } from "react";
import { useTranslation } from "react-i18next";
import {
  homeVariants,
  isHomeVariantReady,
  setHomeVariant,
  useHomeVariant,
  type HomeVariant,
} from "@/lib/home-variant";
import "@/styles/variant-bar.css";

const READY: HomeVariant[] = homeVariants.filter((id) => isHomeVariantReady(id));

export function VariantBar() {
  const { t } = useTranslation();
  const variant = useHomeVariant();
  const buttons = useRef<Partial<Record<HomeVariant, HTMLButtonElement | null>>>({});

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    const index = READY.indexOf(variant);
    if (index === -1) return;
    event.preventDefault();
    const delta = event.key === "ArrowRight" ? 1 : -1;
    const next = READY[(index + delta + READY.length) % READY.length];
    setHomeVariant(next);
    buttons.current[next]?.focus();
  }

  return (
    <div className="variant-bar">
      <div className="container variant-bar__inner">
        <p className="variant-bar__caption">{t("variant.caption")}</p>
        <div className="variant-bar__options" role="radiogroup" aria-label={t("variant.label")} onKeyDown={onKeyDown}>
          {homeVariants.map((id) => {
            const locked = !isHomeVariantReady(id);
            const checked = variant === id;
            return (
              <button
                key={id}
                ref={(node) => {
                  buttons.current[id] = node;
                }}
                type="button"
                role="radio"
                className="variant-bar__btn"
                aria-checked={checked}
                aria-label={t(`variant.${id}`)}
                disabled={locked}
                tabIndex={checked ? 0 : -1}
                onClick={() => setHomeVariant(id)}
              >
                {id.toUpperCase()}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
