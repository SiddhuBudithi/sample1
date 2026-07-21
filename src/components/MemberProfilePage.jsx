import React, { useState, useCallback, useEffect, useRef } from "react";
import Header from "./Header.jsx";
import ProfileImagePanel from "./ProfileImagePanel.jsx";
import ProfileInfoPanel from "./ProfileInfoPanel.jsx";
import ProfileContactPanel from "./ProfileContactPanel.jsx";
import ProfileGalleryPanel from "./ProfileGalleryPanel.jsx";
import "./MemberProfilePage.css";

/**
 * MemberProfilePage
 *
 * Renders a member's directory profile as three panels — image, info,
 * contact — that behave like camera aperture blades: whichever one has
 * hover or keyboard focus widens, the other two ease back and settle.
 *
 * @param {object} member - profile data, see propTypes-style shape below:
 *   {
 *     category, name, personName, role, description, quote,
 *     services: string[], tags: string[],
 *     image: { src, alt, caption },
 *     gallery: { src, alt, caption }[],
 *     contact: { location, phone, email, website, instagram, linkedin }
 *   }
 */
export default function MemberProfilePage({ member }) {
  const [focused, setFocused] = useState(null); // 'image' | 'info' | 'contact' | null
  const [showGalleryHint, setShowGalleryHint] = useState(false);
  const galleryRef = useRef(null);
  const hasGallery = Boolean(member.gallery && member.gallery.length > 0);

  const onFocusChange = useCallback((panel) => setFocused(panel), []);

  // Let people know there's a gallery below the fold before they've
  // scrolled far enough to see it for themselves, and hide the hint again
  // once the gallery has actually scrolled into view.
  useEffect(() => {
    if (!hasGallery) {
      setShowGalleryHint(false);
      return undefined;
    }
    const el = galleryRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShowGalleryHint(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setShowGalleryHint(!entry.isIntersecting),
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasGallery]);

  const scrollToGallery = useCallback(() => {
    galleryRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return (
    <div className="mp-root">
      <Header />

      <main className="mp-main">
        <p className="mp-crumb">Directory / {member.category}</p>

        <div className={`mp-grid${focused ? " has-focus" : ""}`}>
          <ProfileImagePanel
            src={member.image.src}
            alt={member.image.alt}
            caption={member.image.caption}
            isActive={focused === "image"}
            onFocusChange={onFocusChange}
          />

          <ProfileInfoPanel
            data={member}
            isActive={focused === "info"}
            onFocusChange={onFocusChange}
          />

          <ProfileContactPanel
            data={member.contact}
            isActive={focused === "contact"}
            onFocusChange={onFocusChange}
          />
        </div>

        {hasGallery && (
          <ProfileGalleryPanel ref={galleryRef} images={member.gallery} />
        )}
      </main>

      {hasGallery && (
        <button
          type="button"
          className={`mp-gallery-hint${showGalleryHint ? " is-visible" : ""}`}
          onClick={scrollToGallery}
          aria-label="Scroll to gallery"
          tabIndex={showGalleryHint ? 0 : -1}
        >
          <span>Gallery</span>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
      )}
    </div>
  );
}
