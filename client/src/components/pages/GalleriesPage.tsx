import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Lightbox } from "@/components/galleries/Lightbox";
import { HashLink } from "@/components/layout/HashLink";
import { findPage } from "@/config/pages";
import type { Album } from "@/lib/content";
import {
  GALLERIES_INDEX,
  galleriesYearPath,
  parseGalleryYear,
  readGalleryAlbumSlug,
  writeGalleryAlbumSearch,
  type GalleryIndexAlbum,
  type GalleryIndexFile,
  type GalleryYearFile,
} from "@/lib/galleries";
import { useHashView } from "@/lib/hash-view";
import { useContent } from "@/lib/use-content";
import "@/styles/documents.css";
import "@/styles/galleries.css";

const YEARS = Array.from({ length: 11 }, (_, index) => 2016 + index).reverse();

function YearNav({ activeYear }: { activeYear?: number }) {
  const { t } = useTranslation();
  return (
    <nav className="galleries-years" aria-label={t("galleries.yearsNav")}>
      <HashLink
        className={!activeYear ? "galleries-years__link is-active" : "galleries-years__link"}
        to="#/galerie"
      >
        {t("galleries.allYears")}
      </HashLink>
      {YEARS.map((year) => (
        <HashLink
          key={year}
          className={activeYear === year ? "galleries-years__link is-active" : "galleries-years__link"}
          to={`#/galerie/${year}`}
        >
          {year}
        </HashLink>
      ))}
    </nav>
  );
}

function AlbumCard({
  album,
  year,
  onOpen,
}: {
  album: GalleryIndexAlbum;
  year?: number;
  onOpen: () => void;
}) {
  const { t } = useTranslation();
  const targetYear = year ?? album.year;
  return (
    <li>
      <button type="button" className="gallery-card" onClick={onOpen}>
        {album.cover ? (
          <img className="gallery-card__image" src={album.cover} alt="" loading="lazy" decoding="async" />
        ) : (
          <span className="gallery-card__image gallery-card__image--empty" aria-hidden="true" />
        )}
        <span className="gallery-card__body">
          <span className="gallery-card__meta">
            {targetYear} · {t("galleries.photoCount", { count: album.count })}
          </span>
          <span className="gallery-card__title">{album.title}</span>
        </span>
      </button>
    </li>
  );
}

function AlbumView({
  album,
  year,
  onBack,
}: {
  album: Album;
  year: number;
  onBack: () => void;
}) {
  const { t } = useTranslation();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const backRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    backRef.current?.focus();
  }, [album.id]);

  function openLightbox(index: number, trigger: HTMLElement) {
    triggerRef.current = trigger;
    setLightboxIndex(index);
  }

  function closeLightbox() {
    setLightboxIndex(null);
    triggerRef.current?.focus();
    triggerRef.current = null;
  }

  return (
    <div className="gallery-album">
      <button ref={backRef} type="button" className="btn btn--ghost gallery-album__back" onClick={onBack}>
        {t("galleries.backToYear", { year })}
      </button>
      <h2 className="gallery-album__title">{album.title}</h2>
      <p className="gallery-album__count">{t("galleries.photoCount", { count: album.images.length })}</p>
      <ul className="gallery-thumbs">
        {album.images.map((image, index) => (
          <li key={`${album.id}-${index}`}>
            <button
              type="button"
              className="gallery-thumbs__item"
              onClick={(event) => openLightbox(index, event.currentTarget)}
              aria-label={t("galleries.openPhoto", { current: index + 1, total: album.images.length })}
            >
              <img src={image.src} alt={image.alt || ""} loading="lazy" decoding="async" />
            </button>
          </li>
        ))}
      </ul>
      {lightboxIndex !== null ? (
        <Lightbox
          images={album.images}
          index={lightboxIndex}
          albumTitle={album.title}
          onClose={closeLightbox}
          onIndexChange={setLightboxIndex}
        />
      ) : null}
    </div>
  );
}

export function GalleriesPage() {
  const { t } = useTranslation();
  const { view, goTo } = useHashView();
  const year = parseGalleryYear(view.slug);
  const albumSlug = readGalleryAlbumSlug(view.search);
  const entry = view.pageId ? findPage(view.pageId) : undefined;
  const titleKey = entry?.titleKey ?? "galleries.title";

  const index = useContent<GalleryIndexFile>(GALLERIES_INDEX);
  const yearFile = useContent<GalleryYearFile>(year ? galleriesYearPath(year) : null);

  function openAlbum(slug: string, targetYear: number) {
    goTo({
      name: "galleries",
      pageId: `galerie/${targetYear}`,
      slug: String(targetYear),
      search: writeGalleryAlbumSearch(slug),
    });
  }

  function closeAlbum(targetYear: number) {
    goTo({
      name: "galleries",
      pageId: `galerie/${targetYear}`,
      slug: String(targetYear),
    });
  }

  const listingAlbums: GalleryIndexAlbum[] =
    index.status === "ready"
      ? year
        ? index.data.albums.filter((album) => album.year === year)
        : index.data.albums
      : [];

  const selectedAlbum =
    year && albumSlug && yearFile.status === "ready" && yearFile.data?.year === year
      ? yearFile.data.albums.find((album) => album.slug === albumSlug)
      : undefined;

  const loading =
    index.status === "loading" || Boolean(year && albumSlug && yearFile.status === "loading");
  const error =
    index.status === "error"
      ? index.error
      : year && albumSlug && yearFile.status === "error"
        ? yearFile.error
        : null;

  return (
    <main id="main" tabIndex={-1} className="page galleries-page">
      <div className="container">
        <header className="page-header">
          <h1>{t(titleKey)}</h1>
          <p className="lead">{t("galleries.lead")}</p>
        </header>

        <YearNav activeYear={year} />

        {loading ? <p aria-live="polite">{t("galleries.loading")}</p> : null}

        {error ? (
          <div className="documents-empty" role="alert">
            <p>{t("galleries.error")}</p>
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => {
                index.retry();
                if (year) yearFile.retry();
              }}
            >
              {t("galleries.retry")}
            </button>
          </div>
        ) : null}

        {!loading && !error && albumSlug && year && !selectedAlbum && yearFile.status === "ready" ? (
          <div className="documents-empty" role="status">
            <p>{t("galleries.albumMissing")}</p>
            <button type="button" className="btn btn--ghost" onClick={() => closeAlbum(year)}>
              {t("galleries.backToYear", { year })}
            </button>
          </div>
        ) : null}

        {!loading && !error && selectedAlbum && year ? (
          <AlbumView album={selectedAlbum} year={year} onBack={() => closeAlbum(year)} />
        ) : null}

        {!loading && !error && !selectedAlbum ? (
          listingAlbums.length ? (
            <ul className="galleries-grid">
              {listingAlbums.map((album) => (
                <AlbumCard
                  key={album.id}
                  album={album}
                  year={year}
                  onOpen={() => openAlbum(album.slug, album.year)}
                />
              ))}
            </ul>
          ) : (
            <p className="documents-empty" role="status">
              {t("galleries.empty")}
            </p>
          )
        ) : null}
      </div>
    </main>
  );
}
