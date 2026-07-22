import React, { useCallback, useEffect, useRef, useState } from "react";

/**
 * ProfileGalleryPanel
 *
 * Fourth glass container, shown below the aperture grid. Presents a set of
 * images on a shallow depth-of-field "stage" — the current image is large
 * and sharp at center, neighbors recede into the distance on either side,
 * tilted in perspective. Advancing racks focus from one frame to the next
 * (transform + opacity transitions on absolutely-positioned slides) rather
 * than sliding a strip of thumbnails, so it reads as a considered detail
 * rather than an off-the-shelf carousel.
 *
 * Purely manual — the prev/next buttons are the only way to move between
 * images. Dots are indicator-only (not clickable), and there's no swipe,
 * keyboard, or autoplay navigation.
 *
 * @param {{src: string, alt: string, caption?: string}[]} images
 */
const ProfileGalleryPanel = React.forwardRef(function ProfileGalleryPanel(
  { images = [] },
  forwardedRef,
) {
  const [active, setActive] = useState(0);
  const [spreadScale, setSpreadScale] = useState(1);
  const stageRef = useRef(null);
  const count = images.length;

  // The 3D spread (how far neighbor slides sit from center) is authored in
  // px for a comfortable desktop stage. Rather than hard-coding breakpoints,
  // watch the stage's own rendered width and scale the spread down to match
  // — so neighbors stay proportionate (and inside the stage) on any screen.
  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof ResizeObserver === "undefined") return undefined;
    const ro = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect?.width ?? el.clientWidth;
      const scale = Math.max(0.42, Math.min(1, width / 760));
      setSpreadScale(scale);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const goTo = useCallback(
    (index) => {
      if (count === 0) return;
      setActive(((index % count) + count) % count);
    },
    [count],
  );

  const goPrev = useCallback(() => goTo(active - 1), [active, goTo]);
  const goNext = useCallback(() => goTo(active + 1), [active, goTo]);

  if (count === 0) return null;

  // shortest signed distance from `active`, so the stage wraps both ways
  const offsetOf = (index) => {
    let raw = index - active;
    if (raw > count / 2) raw -= count;
    if (raw < -count / 2) raw += count;
    return raw;
  };

  const SPREAD = [0, 230, 400]; // px, indexed by |offset|
  const ANGLE = [0, 32, 42]; // deg, indexed by |offset|
  const SCALE = [1, 0.8, 0.64];
  const OPACITY = [1, 0.8, 0.45];
  const DEPTH = [0, -140, -260]; // translateZ, pushes neighbors back

  const slideStyle = (offset) => {
    const abs = Math.abs(offset);
    const sign = Math.sign(offset);

    if (abs > 2) {
      return {
        transform: `translate(-50%, -50%) translateX(${sign * 560}px) scale(0.5)`,
        opacity: 0,
        zIndex: 1,
        pointerEvents: "none",
      };
    }

    const translateX = sign * SPREAD[abs] * spreadScale;
    const rotateY = -sign * ANGLE[abs];
    const depth = DEPTH[abs] * spreadScale;

    return {
      transform: `translate(-50%, -50%) translateX(${translateX}px) translateZ(${depth}px) rotateY(${rotateY}deg) scale(${SCALE[abs]})`,
      opacity: OPACITY[abs],
      zIndex: 10 - abs,
      pointerEvents: abs === 0 ? "none" : "auto",
    };
  };

  return (
    <section
      ref={forwardedRef}
      className="mp-gallery-panel"
      aria-roledescription="carousel"
      aria-label="Gallery"
    >
      <div className="mp-gallery-heading">
        <h2 className="mp-gallery-title">Gallery</h2>
        <span className="mp-gallery-count">
          {String(active + 1).padStart(2, "0")} /{" "}
          {String(count).padStart(2, "0")}
        </span>
      </div>

      <div className="mp-gallery-stage" ref={stageRef}>
        <div className="mp-gallery-track">
          {images.map((img, i) => {
            const offset = offsetOf(i);
            const isCurrent = offset === 0;
            return (
              <figure
                key={img.src + i}
                className={`mp-gallery-slide${isCurrent ? " is-current" : ""}`}
                style={slideStyle(offset)}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${count}`}
                aria-hidden={!isCurrent}
                tabIndex={-1}
              >
                <img src={img.src} alt={img.alt || ""} loading="lazy" />
                {img.caption && (
                  <figcaption className="mp-gallery-slide-caption">
                    {img.caption}
                  </figcaption>
                )}
              </figure>
            );
          })}
        </div>
      </div>

      <div className="mp-gallery-controls">
        <button
          type="button"
          className="mp-gallery-arrow"
          onClick={goPrev}
          aria-label="Previous image"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>

        <div
          className="mp-gallery-dots"
          role="tablist"
          aria-label="Image position"
        >
          {images.map((img, i) => (
            <span
              key={img.src + i}
              role="tab"
              aria-selected={i === active}
              aria-label={`Image ${i + 1} of ${count}`}
              className={`mp-gallery-dot${i === active ? " is-current" : ""}`}
            />
          ))}
        </div>

        <button
          type="button"
          className="mp-gallery-arrow"
          onClick={goNext}
          aria-label="Next image"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>
    </section>
  );
});

export default ProfileGalleryPanel;
