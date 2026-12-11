'use client';

import { Fragment, useEffect, useRef, useState } from 'react';

const LINKS = [
  { href: '#classes', label: 'Classes' },
  { href: '#week', label: 'Timetable' },
  { href: '#coaches', label: 'Coaches' },
  { href: '#passes', label: 'Passes' },
  { href: '#contact', label: 'Contact' }
];

// Showing the bar again keeps the HTML version's markup: no class attribute until the bar was hidden once.
const shown = (previous: boolean | null) => (previous === null ? null : false);

/** navigation: wordmark, five links in a pill, a free-class button; a round menu button and full-screen menu on small screens */
export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState<boolean | null>(null);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const first = useRef(true);

  // Hide the bar when scrolling down, show it when scrolling up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > last + 2 && y > 120) setHidden(true);
      else if (y < last - 2) setHidden(shown);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Smooth wheel scrolling stops under the open menu; focus moves into it.
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (open) { window.motionKit?.wheel?.stop(); closeButton.current?.focus(); }
    else window.motionKit?.wheel?.start();
  }, [open]);

  const close = () => { setOpen(false); openButton.current?.focus(); };

  return (
    <header id="nav" data-8b-section="navigation" className={hidden === null ? undefined : hidden ? 'is-hidden' : ''} onFocus={() => setHidden(shown)}>
      <a className="nav__logo m-text-4" href="#opening" aria-label="Highkick, back to the top">Highkick</a>
      {" "}
      <nav aria-label="Main">
        <ul className="nav__links m-text-3">
          {LINKS.map(link => (
            <li key={link.href}>
              <a className="m-link" href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="nav__end">
        <a className="m-btn" href="#contact">
          <span className="m-btn__label">Free class</span>
        </a>
        {" "}
        <button className="m-btn-3 nav__menu" type="button" aria-expanded={open} aria-controls="menu" ref={openButton} onClick={() => setOpen(true)}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 6h18M3 12h18M3 18h18" style={{ fill: "none", stroke: "currentColor", strokeWidth: "2.4" }} />
          </svg>
          <span className="sr-only">Open the menu</span>
        </button>
      </div>
      <div id="menu" className="menu" hidden={!open} onKeyDown={event => { if (event.key === 'Escape') close(); }}>
        <button className="m-btn-3 menu__close" type="button" ref={closeButton} onClick={close}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 5l14 14M19 5L5 19" style={{ fill: "none", stroke: "currentColor", strokeWidth: "2.4" }} />
          </svg>
          <span className="sr-only">Close the menu</span>
        </button>
        {LINKS.map(link => (
          <Fragment key={link.href}>
            {" "}
            <a className="m-text-2" href={link.href} onClick={() => setOpen(false)}>{link.label}</a>
          </Fragment>
        ))}
      </div>
    </header>
  );
}
