import React from 'react';

/**
 * Header
 * Top navigation bar for the directory shell.
 */
export default function Header() {
    return (
        <header className="mp-header">
            <div className="mp-brand">
                <span className="mp-brand-mark" aria-hidden="true" />
                <span>
                    <span className="mp-brand-name">EO South Asia</span>
                    <span className="mp-brand-sub">Platinum Bridge</span>
                </span>
            </div>

            <div className="mp-search" role="search">
                <span aria-hidden="true">⌕</span>
                <span>Search members, services, tags…</span>
            </div>

            <nav className="mp-nav" aria-label="Primary">
                <a href="#home">Home</a>
                <a href="#pages">My Pages</a>
                <a href="#directory">Directory</a>
                <a href="#support">Support</a>
                <a href="#signout" className="mp-signout">Logout</a>
            </nav>
        </header>
    );
}
