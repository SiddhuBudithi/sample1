import React, { useCallback, useRef, useState } from "react";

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
 * @param {{src: string, alt: string, caption?: string}[]} images
 */
export default function ProfileGalleryPanel({ images = [] }) {
  const [active, setActive] = useState(0);
  const touchRef = useRef(null);
  const count = images.length;

  const goTo = useCallback(
    (index) => {
      if (count === 0) return;
      setActive(((index % count) + count) % count);
    },
    [count],
  );

  const goPrev = useCallback(() => goTo(active - 1), [active, goTo]);
  const goNext = useCallback(() => goTo(active + 1), [active, goTo]);

  const onKeyDown = useCallback(
    (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      }
    },
    [goPrev, goNext],
  );

  const onTouchStart = useCallback((e) => {
    touchRef.current = e.touches[0].clientX;
  }, []);

  const onTouchEnd = useCallback(
    (e) => {
      if (touchRef.current == null) return;
      const delta = e.changedTouches[0].clientX - touchRef.current;
      touchRef.current = null;
      if (Math.abs(delta) < 40) return;
      if (delta < 0) goNext();
      else goPrev();
    },
    [goNext, goPrev],
  );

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

    const translateX = sign * SPREAD[abs];
    const rotateY = -sign * ANGLE[abs];

    return {
      transform: `translate(-50%, -50%) translateX(${translateX}px) translateZ(${DEPTH[abs]}px) rotateY(${rotateY}deg) scale(${SCALE[abs]})`,
      opacity: OPACITY[abs],
      zIndex: 10 - abs,
      pointerEvents: abs === 0 ? "none" : "auto",
    };
  };

  return (
    <section
      className="mp-gallery-panel"
      aria-roledescription="carousel"
      aria-label="Gallery"
      onKeyDown={onKeyDown}
    >
      <div className="mp-gallery-heading">
        <h2 className="mp-gallery-title">Gallery</h2>
        <span className="mp-gallery-count">
          {String(active + 1).padStart(2, "0")} /{" "}
          {String(count).padStart(2, "0")}
        </span>
      </div>

      <div
        className="mp-gallery-stage"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div className="mp-gallery-track">
          {images.map((img, i) => {
            const offset = offsetOf(i);
            const isCurrent = offset === 0;
            return (
              <figure
                key={img.src + i}
                className={`mp-gallery-slide${isCurrent ? " is-current" : ""}`}
                style={slideStyle(offset)}
                onClick={() => !isCurrent && goTo(i)}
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
          aria-label="Select image"
        >
          {images.map((img, i) => (
            <button
              key={img.src + i}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`Go to image ${i + 1}`}
              className={`mp-gallery-dot${i === active ? " is-current" : ""}`}
              onClick={() => goTo(i)}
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
}
