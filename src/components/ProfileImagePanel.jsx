import React from 'react';

/**
 * ProfileImagePanel
 * @param {string} src - image url
 * @param {string} alt - accessible description
 * @param {string} caption - small overlay label shown when the panel is focused
 * @param {boolean} isActive - true when this panel currently holds focus
 * @param {(name: string|null) => void} onFocusChange - report hover/focus state up to the grid
 */
export default function ProfileImagePanel({ src, alt, caption, isActive, onFocusChange }) {
    return (
        <section
            className={`mp-panel mp-image-panel${isActive ? ' is-active' : ''}`}
            onMouseEnter={() => onFocusChange('image')}
            onMouseLeave={() => onFocusChange(null)}
            onFocus={() => onFocusChange('image')}
            onBlur={() => onFocusChange(null)}
            tabIndex={0}
            aria-label={alt}
        >
            <div className="mp-panel-inner">
                <img src={src} alt={alt} loading="lazy" />
                {caption && <p className="mp-image-caption">{caption}</p>}
            </div>
        </section>
    );
}
