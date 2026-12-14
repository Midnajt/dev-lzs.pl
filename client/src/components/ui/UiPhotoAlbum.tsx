import { useState } from "react";
import { useTranslation } from "react-i18next";
import { RowsPhotoAlbum } from "react-photo-album";
import { heroSlides } from "@/config/assets";
import { Lightbox } from "@/components/galleries/Lightbox";
import "react-photo-album/rows.css";

export function UiPhotoAlbum() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const photos = heroSlides.map((slide) => {
    const alt = t(`ui.carousel.cards.${slide.id}.alt`);
    return {
      key: slide.id,
      src: slide.src,
      width: slide.width,
      height: slide.height,
      alt,
      label: alt,
    };
  });
  const images = photos.map((photo) => ({ src: photo.src, alt: photo.alt }));

  return (
    <div className="ui-sample ui-album">
      <div className="container">
        <h2 id="ui-album-title">{t("ui.gallery.title")}</h2>
        <RowsPhotoAlbum
          photos={photos}
          targetRowHeight={240}
          spacing={(width) => (width < 600 ? 8 : 12)}
          componentsProps={{ container: { "aria-label": t("ui.gallery.title") } }}
          onClick={({ index: photoIndex }) => {
            setIndex(photoIndex);
            setOpen(true);
          }}
        />
      </div>
      {open ? (
        <Lightbox
          images={images}
          index={index}
          albumTitle={t("ui.gallery.album")}
          onClose={() => setOpen(false)}
          onIndexChange={setIndex}
        />
      ) : null}
    </div>
  );
}
