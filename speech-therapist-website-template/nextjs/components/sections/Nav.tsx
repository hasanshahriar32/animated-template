'use client';

import { useEffect, useRef, useState } from 'react';

/** navigation: two-part wordmark, four links, phone, a Book a free call button and a menu overlay */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const changed = useRef(false);

  // Hide the bar while scrolling down, show it again on a scroll up or near the top.
  useEffect(() => {
    let last = window.scrollY, run = 0;
    const onScroll = () => {
      const y = window.scrollY, d = y - last;
      last = y;
      if (y < 120) { run = 0; setHidden(false); return; }
      if (d > 0) { run = run > 0 ? run + d : d; if (run > 30) setHidden(true); }
      else if (d < 0) { run = run < 0 ? run + d : d; if (run < -30) setHidden(false); }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // The menu covers the page: lock the page scroll and stop the smooth wheel scrolling under it.
  useEffect(() => {
    if (!changed.current) return;
    document.documentElement.style.overflow = open ? 'hidden' : '';
    if (open) { window.motionKit?.wheel?.stop(); closeButton.current?.focus(); }
    else window.motionKit?.wheel?.start();
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && open) { changed.current = true; setOpen(false); openButton.current?.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const setMenu = (value: boolean) => { changed.current = true; setOpen(value); };

  return (
    <header id="nav" className={hidden ? 'nav is-hidden' : 'nav'} data-8b-section="navigation">
      <div className="nav__bar">
        <a className="nav__logo" href="#opening" aria-label="Pipit speech, back to the top">
          <span className="nav__logo-a">pipit</span>
          <span className="nav__logo-b">speech</span>
        </a>
        {" "}
        <nav className="nav__links" aria-label="Main" data-8b-items=":scope > a">
          <a className="m-link-2" href="#help">What we help with</a>
          {" "}
          <a className="m-link-2" href="#visit">First visit</a>
          {" "}
          <a className="m-link-2" href="#team">Therapists</a>
          {" "}
          <a className="m-link-2" href="#fees">Fees</a>
        </nav>
        <div className="nav__end">
          <a data-8b-placeholder="phone" className="m-link nav__phone" href="tel:+441630000000">01632 000 000</a>
          {" "}
          <a className="m-btn-2" href="#contact">Book a free call</a>
          {" "}
          <button className="m-icon-btn nav__menu-btn" type="button" aria-expanded={open} aria-controls="menu" aria-label="Open the menu" ref={openButton} onClick={() => setMenu(true)}>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M2 5h12M2 11h12" />
            </svg>
          </button>
        </div>
      </div>
      <div className="nav__menu" id="menu" hidden={!open} onClick={event => { if ((event.target as HTMLElement).closest('a')) setMenu(false); }}>
        <button className="m-icon-btn nav__menu-close" type="button" aria-label="Close the menu" ref={closeButton} onClick={() => { setMenu(false); openButton.current?.focus(); }}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M3 3l10 10M13 3L3 13" />
          </svg>
        </button>
        {" "}
        <nav className="nav__menu-links" aria-label="Menu" data-8b-items=":scope > a">
          <a href="#help">What we help with</a>
          {" "}
          <a href="#visit">First visit</a>
          {" "}
          <a href="#places">Where we meet</a>
          {" "}
          <a href="#team">Therapists</a>
          {" "}
          <a href="#fees">Fees</a>
          {" "}
          <a href="#contact">Contact</a>
        </nav>
        <div className="nav__menu-foot">
          <a className="m-btn-2" href="#contact">Book a free call</a>
          {" "}
          <a data-8b-placeholder="phone" className="m-link" href="tel:+441630000000">01632 000 000</a>
        </div>
      </div>
    </header>
  );
}
