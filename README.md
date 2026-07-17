# Meridian Estates — Member Profile

A production-ready React implementation of the EO South Asia Platinum Bridge
member profile page, built around an **"Aperture Grid"**: the Image, Info,
and Contact panels behave like camera aperture blades — whichever one has
hover or keyboard focus widens and lifts, the other two ease back and settle.

## Run it

```bash
npm install
npm run dev
```

## Structure

```
src/
  App.jsx                          # sample data wired into the page
  main.jsx                         # Vite entry point
  components/
    Header.jsx                     # top nav bar
    MemberProfilePage.jsx          # orchestrates focus state across panels
    ProfileImagePanel.jsx
    ProfileInfoPanel.jsx
    ProfileContactPanel.jsx        # click-to-copy contact rows
    MemberProfilePage.css          # design tokens + all styling
```

## How the panels are driven

`MemberProfilePage` holds a single piece of state, `focused`, set to
`'image' | 'info' | 'contact' | null`. Each panel reports mouse enter/leave
and focus/blur events up via `onFocusChange`. The active panel gets
`flex-grow: 2.35` and lifts with a shadow; the other two drop to
`flex-grow: 0.62` and mute slightly (`filter: saturate(.75) brightness(.97)`).
All of it animates through CSS `transition`, so it's GPU-friendly and has
no per-frame JS.

- **Keyboard accessible** — each panel is a `tabIndex={0}` section that
  responds to `:focus-visible`, so tabbing through the page triggers the
  same aperture motion as hovering.
- **Touch-safe** — `@media (hover: none)` and a `≤900px` breakpoint disable
  the grow/shrink effect and stack panels vertically, since there's no
  hover state to drive it on touch devices.
- **Respects `prefers-reduced-motion`** — transition durations collapse to
  `0ms` for users who've asked for reduced motion.
- **Click-to-copy** — each contact row copies its value to the clipboard
  and shows a brief "Copied" confirmation, mirroring the "tap any field to
  copy" affordance from the original design.

## Using your own data

Swap the `member` object in `App.jsx` for a real API/CMS response. Shape:

```ts
{
  category: string;
  name: string;
  personName: string;
  role: string;
  description?: string;
  quote?: string;
  services?: string[];
  tags?: string[];
  image: { src: string; alt: string; caption?: string };
  contact: {
    location?: string;
    phone?: string;
    email?: string;
    website?: string;
    instagram?: string;
    linkedin?: string;
  };
}
```

Any omitted contact field is simply not rendered as a row.
