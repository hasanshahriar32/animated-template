'use client';

import { useEffect, useRef, useState } from 'react';

/** navigation: lime top bar with four links, the wordmark, a map pin, a phone button and a booking link; full-screen phone menu */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [tucked, setTucked] = useState(false);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  // Where focus goes after the next open/close: set by the handler that changes `open`.
  const focusAfter = useRef<'close' | 'open' | 'none' | null>(null);

  // Tucks the bar away when scrolling down, brings it back when scrolling up.
  useEffect(() => {
    let lastY = window.scrollY, travel = 0;
    const onScroll = () => {
      const y = window.scrollY, delta = y - lastY;
      lastY = y;
      if (y < 120) { travel = 0; setTucked(false); return; }
      if (Math.sign(delta) !== Math.sign(travel)) travel = 0;
      travel += delta;
      if (travel > 24) setTucked(true);
      else if (travel < -24) setTucked(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Effects only follow a change made by a handler below (focusAfter is set), never the first render.
  useEffect(() => {
    const target = focusAfter.current;
    if (!target) return;
    focusAfter.current = null;
    document.documentElement.style.overflow = open ? 'hidden' : '';
    if (open) window.motionKit?.wheel?.stop(); else window.motionKit?.wheel?.start();
    if (target === 'close') closeButton.current?.focus();
    else if (target === 'open') openButton.current?.focus();
  }, [open]);

  const change = (next: boolean, focus: 'close' | 'open' | 'none') => {
    focusAfter.current = focus;
    setOpen(next);
  };

  // Escape closes the sheet while it is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') change(false, 'open'); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header id="nav" className={tucked ? 'nav is-tucked' : 'nav'} data-8b-section="navigation">
      <nav className="nav__bar" aria-label="Main">
        <ul className="nav__links">
          <li>
            <a className="m-link-2" href="#menu">Menu</a>
          </li>
          <li>
            <a className="m-link-2" href="#pickles">Pickles</a>
          </li>
          <li>
            <a className="m-link-2" href="#room">The room</a>
          </li>
          <li>
            <a className="m-link-2" href="#visit">Visit</a>
          </li>
        </ul>
        {" "}
        <a className="nav__brand" href="#opening" aria-label="Dilly's, back to the top">Dilly's</a>
        {" "}
        <div className="nav__tools">
          <a className="m-btn-3" href="#visit" aria-label="Find the bar">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11z" />
              <circle cx="12" cy="10" r="2.4" />
            </svg>
          </a>
          {" "}
          <a data-8b-placeholder="phone" className="m-btn-3" href="tel:+441410000000" aria-label="Call the bar on 0141 000 0000">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6.6 3.5h3l1.5 4.2-2 1.5a11 11 0 0 0 5.7 5.7l1.5-2 4.2 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z" />
            </svg>
          </a>
          {" "}
          <a className="nav__book m-link-2" href="#book">Book a booth (6+)</a>
          {" "}
          <button className="m-btn-3 nav__more" type="button" aria-expanded={open} aria-controls="nav-sheet" aria-label="Open the menu" ref={openButton} onClick={() => change(true, 'close')}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </nav>
      <div id="nav-sheet" className="nav__sheet" hidden={!open} onClick={event => { if ((event.target as Element).closest('a')) change(false, 'none'); }}>
        <div className="nav__sheet-top">
          <span className="nav__sheet-brand">Dilly's</span>
          {" "}
          <button className="m-btn-3 nav__close" type="button" aria-label="Close the menu" ref={closeButton} onClick={() => change(false, 'open')}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <ul className="nav__sheet-links">
          <li>
            <a href="#menu">Menu</a>
          </li>
          <li>
            <a href="#pickles">Pickles</a>
          </li>
          <li>
            <a href="#room">The room</a>
          </li>
          <li>
            <a href="#visit">Visit</a>
          </li>
        </ul>
        <div className="nav__sheet-foot">
          <a className="m-btn" href="#book">
            <span className="m-btn__label">Book a booth</span>
            <span className="m-btn__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M5 12h13M13 6l6 6-6 6" />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </header>
  );
}
