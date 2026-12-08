import { useEffect, useId, useRef, type KeyboardEvent } from "react";
import { useTranslation } from "react-i18next";
import type { AlbumImage } from "@/lib/content";

type LightboxProps = {
  images: AlbumImage[];
  index: number;
  albumTitle: string;
  onClose: () => void;
  onIndexChange: (index: number) => void;
};

export function Lightbox({ images, index, albumTitle, onClose, onIndexChange }: LightboxProps) {
  const { t } = useTranslation();
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const image = images[index];
  const total = images.length;

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  useEffect(() => {
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        onIndexChange((index - 1 + total) % total);
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        onIndexChange((index + 1) % total);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, onClose, onIndexChange, total]);

  if (!image) return null;

  const label = t("galleries.lightboxLabel", {
    title: albumTitle,
    current: index + 1,
    total,
  });

  function onDialogKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Tab") return;
    const root = event.currentTarget;
    const focusable = [
      ...root.querySelectorAll<HTMLElement>("button:not([disabled]), [href], [tabindex]:not([tabindex='-1'])"),
    ].filter((el) => !el.hasAttribute("disabled") && el.tabIndex !== -1);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      aria-label={label}
      onKeyDown={onDialogKeyDown}
    >
      <button type="button" className="lightbox__backdrop" aria-label={t("galleries.close")} onClick={onClose} />
      <div className="lightbox__panel">
        <div className="lightbox__toolbar">
          <p id={titleId} className="lightbox__status">
            {t("galleries.lightboxStatus", { current: index + 1, total })}
          </p>
          <button ref={closeRef} type="button" className="btn btn--ghost lightbox__close" onClick={onClose}>
            {t("galleries.close")}
          </button>
        </div>
        <div className="lightbox__stage">
          <button
            type="button"
            className="btn btn--ghost lightbox__nav lightbox__nav--prev"
            onClick={() => onIndexChange((index - 1 + total) % total)}
            aria-label={t("galleries.prev")}
          >
            ‹
          </button>
          <img className="lightbox__image" src={image.src} alt={image.alt || albumTitle} />
          <button
            type="button"
            className="btn btn--ghost lightbox__nav lightbox__nav--next"
            onClick={() => onIndexChange((index + 1) % total)}
            aria-label={t("galleries.next")}
          >
            ›
          </button>
        </div>
      </div>
    </div>
  );
}
