import React, { useState, useCallback } from "react";

const ICONS = {
  phone: (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  ),
  email: (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 6-10 7L2 6" />
    </svg>
  ),
  web: (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  ),
  instagram: (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" />
    </svg>
  ),
  linkedin: (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  ),
  pin: (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  copy: (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  ),
  check: (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  ),
};

/**
 * ProfileContactPanel
 * @param {object} data - { location, phone, email, website, instagram, linkedin }
 * @param {boolean} isActive
 * @param {(name: string|null) => void} onFocusChange
 */
export default function ProfileContactPanel({ data, isActive, onFocusChange }) {
  const { location, phone, email, website, instagram, linkedin } = data;
  const [copiedKey, setCopiedKey] = useState(null);

  const handleCopy = useCallback((key, value) => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedKey(key);
    window.clearTimeout(handleCopy._t);
    handleCopy._t = window.setTimeout(() => setCopiedKey(null), 1500);
  }, []);

  const rows = [
    { key: "phone", label: "Phone", value: phone, icon: ICONS.phone },
    { key: "email", label: "Email", value: email, icon: ICONS.email },
    { key: "website", label: "Website", value: website, icon: ICONS.web },
    {
      key: "instagram",
      label: "Instagram",
      value: instagram,
      icon: ICONS.instagram,
    },
    {
      key: "linkedin",
      label: "LinkedIn",
      value: linkedin,
      icon: ICONS.linkedin,
    },
  ].filter((r) => r.value);

  return (
    <section
      className={`mp-panel mp-contact-panel${isActive ? " is-active" : ""}`}
      onMouseEnter={() => onFocusChange("contact")}
      onMouseLeave={() => onFocusChange(null)}
      onFocus={() => onFocusChange("contact")}
      onBlur={() => onFocusChange(null)}
      tabIndex={0}
      aria-label="Contact details"
    >
      <div className="mp-panel-inner">
        <h2 className="mp-contact-title">Contact</h2>
        {location && (
          <p className="mp-contact-sub">
            {ICONS.pin} &nbsp;{location} · Tap any field to copy
          </p>
        )}

        <div className="mp-contact-list">
          {rows.map((row) => (
            <button
              key={row.key}
              type="button"
              className="mp-contact-row"
              onClick={() => handleCopy(row.key, row.value)}
              aria-label={`Copy ${row.label}`}
            >
              <span className="mp-contact-icon">{row.icon}</span>
              <span className="mp-contact-text">
                <span className="mp-contact-label">{row.label}</span>
                <span className="mp-contact-value">{row.value}</span>
              </span>
              <span
                className={`mp-copy-state${copiedKey === row.key ? " is-copied" : ""}`}
                aria-hidden="true"
              >
                {copiedKey === row.key ? ICONS.check : ICONS.copy}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
