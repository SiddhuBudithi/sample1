import React, { useState, useCallback } from 'react';
import Header from './Header.jsx';
import ProfileImagePanel from './ProfileImagePanel.jsx';
import ProfileInfoPanel from './ProfileInfoPanel.jsx';
import ProfileContactPanel from './ProfileContactPanel.jsx';
import './MemberProfilePage.css';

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
 *     contact: { location, phone, email, website, instagram, linkedin }
 *   }
 */
export default function MemberProfilePage({ member }) {
    const [focused, setFocused] = useState(null); // 'image' | 'info' | 'contact' | null

    const onFocusChange = useCallback((panel) => setFocused(panel), []);

    return (
        <div className="mp-root">
            <Header />

            <main className="mp-main">
                <p className="mp-crumb">Directory / {member.category}</p>

                <div className={`mp-grid${focused ? ' has-focus' : ''}`}>
                    <ProfileImagePanel
                        src={member.image.src}
                        alt={member.image.alt}
                        caption={member.image.caption}
                        isActive={focused === 'image'}
                        onFocusChange={onFocusChange}
                    />

                    <ProfileInfoPanel
                        data={member}
                        isActive={focused === 'info'}
                        onFocusChange={onFocusChange}
                    />

                    <ProfileContactPanel
                        data={member.contact}
                        isActive={focused === 'contact'}
                        onFocusChange={onFocusChange}
                    />
                </div>
            </main>
        </div>
    );
}
