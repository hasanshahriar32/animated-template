'use client';

import { useEffect, useRef, useState } from 'react';

/** navigation: top bar with club mark and name, six links, a Free session button; phone menu overlay of nine links */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState<boolean | null>(null);
  const openRef = useRef(false);
  const focusMenu = useRef(false);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  const setMenu = (next: boolean) => {
    openRef.current = next;
    setOpen(next);
    if (next) window.motionKit?.wheel?.stop(); else window.motionKit?.wheel?.start();
    if (next) focusMenu.current = true; else openButton.current?.focus();
  };

  // Once the menu is shown, move focus to its close button.
  useEffect(() => {
    if (open && focusMenu.current) { focusMenu.current = false; closeButton.current?.focus(); }
  }, [open]);

  // Hide the bar when scrolling down past 160px, show it when scrolling up.
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      const delta = y - lastY;
      if (Math.abs(delta) > 3) {
        setHidden(delta > 0 && y > 160 && !openRef.current);
        lastY = y;
      }
      ticking = false;
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Escape closes the open menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenu(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header id="nav" data-8b-section="navigation" className={hidden === null ? undefined : hidden ? 'is-hidden' : ''}>
      <nav className="nav__bar" aria-label="Main">
        <a className="nav__brand" href="#opening" aria-label="Kilnfield Colts FC, back to the top">
          {" "}
          <span className="nav__mark" aria-hidden="true">
            <svg viewBox="0 0 20 20">
              <path d="M4 13 10 7l6 6" />
            </svg>
          </span>
          {" "}
          <span className="nav__name">Kilnfield Colts</span>
          {" "}
        </a>
        {" "}
        <ul className="nav__links">
          <li>
            <a className="m-link-2" href="#squads">Squads</a>
          </li>
          <li>
            <a className="m-link-2" href="#week">The week</a>
          </li>
          <li>
            <a className="m-link-2" href="#promises">Promises</a>
          </li>
          <li>
            <a className="m-link-2" href="#coaches">Coaches</a>
          </li>
          <li>
            <a className="m-link-2" href="#fees">Fees</a>
          </li>
          <li>
            <a className="m-link-2" href="#faq">FAQ</a>
          </li>
        </ul>
        {" "}
        <a className="m-btn-2 nav__cta" href="#contact">
          <span className="m-btn-2__label">Free session</span>
          <span className="m-btn-2__mark" aria-hidden="true">
            <svg viewBox="0 0 16 16">
              <path d="M4 12 12 4M5.5 4H12v6.5" />
            </svg>
          </span>
        </a>
        {" "}
        <button className="m-icon nav__menu" type="button" aria-label="Open menu" aria-expanded={open} aria-controls="menu" ref={openButton} onClick={() => setMenu(true)}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M2 5h12M2 11h12" />
          </svg>
        </button>
      </nav>
      <div id="menu" hidden={!open} onClick={event => {
        if ((event.target as HTMLElement).closest('a')) { openRef.current = false; setOpen(false); window.motionKit?.wheel?.start(); }
      }}>
        <button className="m-icon menu__close" type="button" aria-label="Close menu" ref={closeButton} onClick={() => setMenu(false)}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M3 3l10 10M13 3 3 13" />
          </svg>
        </button>
        {" "}
        <ul className="menu__links">
          <li>
            <a href="#squads">Squads</a>
          </li>
          <li>
            <a href="#week">The week</a>
          </li>
          <li>
            <a href="#promises">Promises</a>
          </li>
          <li>
            <a href="#fixtures">Fixtures</a>
          </li>
          <li>
            <a href="#coaches">Coaches</a>
          </li>
          <li>
            <a href="#join">Join in</a>
          </li>
          <li>
            <a href="#fees">Fees</a>
          </li>
          <li>
            <a href="#faq">FAQ</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
      </div>
    </header>
  );
}
