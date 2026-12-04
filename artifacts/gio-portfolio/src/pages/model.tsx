import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { useLanguage } from "@/lib/i18n";
import { Link } from "wouter";
import "./model.css";

const modelProfile = {
  height: "180 cm",
  weight: "67 kg",
  chest: "",
  waist: "",
  hips: "",
  hair: "",
  eyes: "",
};

type ModelMedia = {
  src: string;
};

const modelMedia: ModelMedia[] = [
  "model/00897cfc-494a-4ebf-89b3-d92dc0ae03aa.webp",
  "model/48FAE0F9-BA3D-4D7D-89ED-3E373921174D.webp",
  "model/6341a53d-ca30-47a9-9665-2393e267f3b7.webp",
  "model/image4.webp",
  "model/IMG-20210719-WA0026.webp",
  "model/IMG-20210719-WA0033.webp",
  "model/IMG-20210719-WA0034.webp",
  "model/IMG-20220808-WA0059.webp",
  "model/IMG-20240305-WA0037.webp",
  "model/IMG-20240305-WA0052.webp",
  "model/IMG-20240305-WA0053.webp",
  "model/IMG-20240305-WA0058.webp",
  "model/IMG_1096.webp",
  "model/IMG_1126.webp",
  "model/IMG_1530.webp",
  "model/IMG_1532.webp",
  "model/IMG_1534.webp",
  "model/IMG_1542.webp",
  "model/IMG_1543.webp",
  "model/IMG_1544.webp",
  "model/IMG_1547.webp",
  "model/IMG_20210713_183247_234.webp",
  "model/IMG_20210719_223551_768.webp",
  "model/IMG_20210816_213435_797.webp",
  "model/IMG_20210816_213435_908.webp",
  "model/IMG_2504.webp",
  "model/IMG_2505.webp",
  "model/IMG_2511.webp",
  "model/IMG_2512.HEIC.webp",
  "model/IMG_2742.webp",
  "model/IMG_8337.HEIC.webp",
  "model/IMG_8344.HEIC.webp",
  "model/IMG_8376.webp",
  "model/IMG_9189.webp",
  "model/IMG_9190.webp",
  "model/IMG_9193.webp",
  "model/IMG_9203.webp",
  "model/IMG_9204.webp",
  "model/IMG_9327.webp",
  "model/IMG_9498.webp",
  "model/IMG_9500.webp",
  "model/IMG_9501.webp",
  "model/IMG_9504.webp",
  "model/IMG_9637.webp",
  "model/IMG_9642.webp",
  "model/IMG_9644.webp",
  "model/IMG_9685.webp",
  "model/IMG_9692.webp",
  "model/IMG_9845.webp",
  "model/IMG_9850.webp",
  "model/PXL_20220322_190220798-ANIMATION.gif",
  "model/PXL_20220328_135200711.webp",
  "model/PXL_20220328_135213283.webp",
].map((src) => ({ src }));

function isVideo(media: ModelMedia) {
  return /\.mp4$/i.test(media.src);
}

const measurements = [
  "height",
  "weight",
  "chest",
  "waist",
  "hips",
  "shoeSize",
  "hair",
  "eyes",
] as const;

function ModelMetadata() {
  const { t } = useLanguage();

  useEffect(() => {
    const robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const previousRobots = robots?.content;
    const pageTitle = document.title;

    if (robots) robots.content = "noindex, nofollow";
    document.title = `${t.model.name} | ${t.model.eyebrow}`;

    return () => {
      if (robots && previousRobots !== undefined) robots.content = previousRobots;
      document.title = pageTitle;
    };
  }, [t.model.eyebrow, t.model.name]);

  return null;
}

function ModelPage() {
  const { t } = useLanguage();
  const [selectedMedia, setSelectedMedia] = useState<ModelMedia | null>(null);
  const sortedMedia = [...modelMedia].sort((a, b) =>
    a.src.localeCompare(b.src, undefined, { numeric: true }),
  );

  return (
    <>
      <ModelMetadata />
      <section className="model-page" data-testid="model-page">
        <div className="model-page-inner">
          <aside className="model-private-notice">
            <p>{t.model.privatePageWarning}</p>
            <Link href="/">{t.model.backToPortfolio}</Link>
          </aside>

          <header className="model-profile-header">
            <p className="model-eyebrow">{t.model.eyebrow}</p>
            <h1>{t.model.name}</h1>
          </header>

          <div className="model-information">
            <section aria-labelledby="model-measurements-title">
              <h2 id="model-measurements-title">{t.model.measurements}</h2>
              <dl className="model-measurements">
                {measurements.map((field) => (
                  <div className="model-measurement" key={field}>
                    <dt>{t.model[field]}</dt>
                    <dd>
                      {field === "shoeSize"
                        ? t.model.shoeSizeValue
                        : modelProfile[field] || t.model.toBeUpdated}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            <section aria-labelledby="model-details-title">
              <h2 id="model-details-title">{t.model.details}</h2>
              <dl className="model-details">
                <div className="model-measurement">
                  <dt>{t.model.nationality}</dt>
                  <dd>{t.model.nationalityValue}</dd>
                </div>
                <div className="model-measurement">
                  <dt>{t.model.location}</dt>
                  <dd>{t.model.locationValue}</dd>
                </div>
              </dl>
            </section>
          </div>

          {sortedMedia.length > 0 ? (
            <Dialog
              open={Boolean(selectedMedia)}
              onOpenChange={(open) => {
                if (!open) setSelectedMedia(null);
              }}
            >
              <div className="model-gallery" aria-label={t.model.eyebrow}>
                {sortedMedia.map((media) => (
                  <button
                    className="model-gallery-item"
                    key={media.src}
                    type="button"
                    aria-label={
                      isVideo(media) ? t.model.openVideo : t.model.openImage
                    }
                    onClick={() => setSelectedMedia(media)}
                  >
                    {isVideo(media) ? (
                      <span className="model-video-tile" aria-hidden="true">
                        {t.model.openVideo}
                      </span>
                    ) : (
                      <img
                        src={`${import.meta.env.BASE_URL}${media.src}`}
                        alt=""
                        loading="lazy"
                        decoding="async"
                      />
                    )}
                  </button>
                ))}
              </div>
              {selectedMedia && (
                <DialogContent
                  className="project-detail-dialog model-media-dialog"
                  unstyled
                  closeLabel={t.model.closeMedia}
                  overlayClassName="project-detail-overlay"
                >
                  <div className="project-window-bar" aria-hidden="true">
                    <span className="project-window-control is-yellow" />
                    <span className="project-window-control is-green" />
                    <span className="project-window-caption">
                      {t.model.imageViewer}
                    </span>
                  </div>
                  <DialogTitle className="sr-only">
                    {isVideo(selectedMedia)
                      ? t.model.videoViewer
                      : t.model.imageViewer}
                  </DialogTitle>
                  <div className="model-media-viewer">
                    {isVideo(selectedMedia) ? (
                      <video
                        src={`${import.meta.env.BASE_URL}${selectedMedia.src}`}
                        controls
                        playsInline
                        preload="metadata"
                      />
                    ) : (
                      <img
                        src={`${import.meta.env.BASE_URL}${selectedMedia.src}`}
                        alt={t.model.imageViewer}
                      />
                    )}
                  </div>
                </DialogContent>
              )}
            </Dialog>
          ) : (
            <p className="model-gallery-empty">{t.model.galleryEmpty}</p>
          )}
        </div>
      </section>
    </>
  );
}

export default ModelPage;