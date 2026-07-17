import React from 'react';

/**
 * ProfileInfoPanel
 * @param {object} data - { category, name, personName, role, description, quote, services, tags }
 * @param {boolean} isActive
 * @param {(name: string|null) => void} onFocusChange
 */
export default function ProfileInfoPanel({ data, isActive, onFocusChange }) {
    const { category, name, personName, role, description, quote, services = [], tags = [] } = data;

    return (
        <section
            className={`mp-panel mp-info-panel${isActive ? ' is-active' : ''}`}
            onMouseEnter={() => onFocusChange('info')}
            onMouseLeave={() => onFocusChange(null)}
            onFocus={() => onFocusChange('info')}
            onBlur={() => onFocusChange(null)}
            tabIndex={0}
            aria-labelledby="mp-name-heading"
        >
            <div className="mp-panel-inner">
                <p className="mp-eyebrow">{category}</p>
                <h1 id="mp-name-heading" className="mp-name">{name}</h1>
                <p className="mp-role">{personName} · {role}</p>

                {description && <p className="mp-desc">{description}</p>}
                {quote && <p className="mp-quote">“{quote}”</p>}

                {services.length > 0 && (
                    <>
                        <p className="mp-section-label">Services</p>
                        <div className="mp-chip-row">
                            {services.map((s) => (
                                <span className="mp-chip" key={s}>{s}</span>
                            ))}
                        </div>
                    </>
                )}

                {tags.length > 0 && (
                    <>
                        <p className="mp-section-label">Business tags</p>
                        <div className="mp-chip-row">
                            {tags.map((t) => (
                                <span className="mp-chip mp-chip--tag" key={t}>{t}</span>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </section>
    );
}
