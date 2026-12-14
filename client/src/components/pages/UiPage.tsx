import type { ComponentType } from "react";
import { useTranslation } from "react-i18next";
import { UiContact } from "@/components/ui/UiContact";
import { UiDepartments } from "@/components/ui/UiDepartments";
import { UiDisciplineCarousel } from "@/components/ui/UiDisciplineCarousel";
import { UiPhotoAlbum } from "@/components/ui/UiPhotoAlbum";
import { UiStepScroll } from "@/components/ui/UiStepScroll";
import "@/styles/ui-board.css";
import "@/styles/ui-samples.css";

const SECTIONS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const;

const SAMPLES: Partial<Record<(typeof SECTIONS)[number], ComponentType>> = {
  1: UiStepScroll,
  2: UiDisciplineCarousel,
  3: UiContact,
  4: UiPhotoAlbum,
  5: UiDepartments,
};

export function UiPage() {
  const { t } = useTranslation();

  return (
    <main id="main" tabIndex={-1} className="ui-board">
      <h1 className="visually-hidden">{t("ui.title")}</h1>
      {SECTIONS.map((n) => {
        const Sample = SAMPLES[n];
        return (
          <section
            key={n}
            id={`ui-${n}`}
            className={n === 3 ? "ui-board__section ui-board__section--surface" : "ui-board__section"}
            aria-label={t("ui.section", { n })}
          >
            <p className="ui-board__index" aria-hidden="true">
              {String(n).padStart(2, "0")}
            </p>
            {Sample ? <Sample /> : null}
          </section>
        );
      })}
    </main>
  );
}
