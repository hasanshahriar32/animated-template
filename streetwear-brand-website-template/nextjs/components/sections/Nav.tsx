'use client';

import { useEffect, useRef, useState } from 'react';

/** navigation: top bar: wordmark, four links, search and bag icons, Join the crew button; phone menu sheet */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const firstRun = useRef(true);

  // The sheet covers the page: stop the smooth wheel scrolling under it and move focus into it.
  useEffect(() => {
    if (firstRun.current) { firstRun.current = false; return; }
    if (open) {
      window.motionKit?.wheel?.stop();
      closeButton.current?.focus();
    } else window.motionKit?.wheel?.start();
  }, [open]);

  // Escape closes the open sheet.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); openButton.current?.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  // Bar state on scroll: scrolled past the top, hidden while scrolling down.
  useEffect(() => {
    let last = window.scrollY, travel = 0;
    const onScroll = () => {
      const y = window.scrollY, d = y - last;
      last = y;
      setScrolled(y > 8);
      if (d === 0) return;
      travel = Math.sign(d) === Math.sign(travel) ? travel + d : d;
      if (y < 140 || travel < -12) setHidden(false);
      else if (travel > 12 && !navRef.current?.contains(document.activeElement)) setHidden(true);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header id="nav" data-8b-section="navigation" ref={navRef} data-scrolled={scrolled ? '' : undefined} data-hidden={hidden ? '' : undefined} onFocus={() => setHidden(false)}>
      <div className="nav-bar">
        <a className="nav-logo" href="#process" aria-label="SCRAWL, back to top">
          {" "}
          <span className="m-text-3">Scrawl</span>
          {" "}
          <svg viewBox="0 0 120 10" preserveAspectRatio="none" aria-hidden="true">
            <path d="M3 6c18-4 30 3 48 0s34-4 66 1" />
          </svg>
          {" "}
        </a>
        {" "}
        <nav className="nav-links" aria-label="Main">
          <a className="m-link" href="#heavy">
            <span className="m-link__label">Shop</span>
            <svg className="m-link__line" viewBox="0 0 120 10" preserveAspectRatio="none" aria-hidden="true">
              <path d="M2 6c14-5 22 4 36 0s24-5 38 0 26 4 42-1" />
            </svg>
          </a>
          {" "}
          <a className="m-link" href="#drops">
            <span className="m-link__label">Drops</span>
            <svg className="m-link__line" viewBox="0 0 120 10" preserveAspectRatio="none" aria-hidden="true">
              <path d="M2 6c14-5 22 4 36 0s24-5 38 0 26 4 42-1" />
            </svg>
          </a>
          {" "}
          <a className="m-link" href="#crew">
            <span className="m-link__label">Crew</span>
            <svg className="m-link__line" viewBox="0 0 120 10" preserveAspectRatio="none" aria-hidden="true">
              <path d="M2 6c14-5 22 4 36 0s24-5 38 0 26 4 42-1" />
            </svg>
          </a>
          {" "}
          <a className="m-link" href="#contact">
            <span className="m-link__label">Studio</span>
            <svg className="m-link__line" viewBox="0 0 120 10" preserveAspectRatio="none" aria-hidden="true">
              <path d="M2 6c14-5 22 4 36 0s24-5 38 0 26 4 42-1" />
            </svg>
          </a>
        </nav>
        <div className="nav-tools">
          <a className="nav-icon nav-search" href="#heavy" aria-label="Browse the shop">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="M15.5 15.5 21 21" />
            </svg>
          </a>
          {" "}
          <a className="nav-icon m-text-5" href="#heavy" aria-label="Bag, 0 items">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 8h14l-1 13H6z" />
              <path d="M9 8V6a3 3 0 0 1 6 0v2" />
            </svg>
            <span aria-hidden="true">(0)</span>
          </a>
          {" "}
          <a className="m-btn nav-cta" href="#crew">
            <span className="m-btn__label">Join the crew</span>
            <svg className="m-btn__icon" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M3 10h13M11 5l5 5-5 5" />
            </svg>
          </a>
          {" "}
          <button className="m-btn-3 nav-menu" type="button" aria-label="Open menu" aria-expanded={open} aria-controls="nav-sheet" ref={openButton} onClick={() => setOpen(true)}>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M3 6h14M3 10h14M3 14h14" />
            </svg>
          </button>
        </div>
      </div>
      <div className="nav-sheet" id="nav-sheet" aria-label="Menu" data-open={open ? '' : undefined}>
        <button className="m-btn-3 nav-close" type="button" aria-label="Close menu" ref={closeButton} onClick={() => { setOpen(false); openButton.current?.focus(); }}>
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M5 5l10 10M15 5 5 15" />
          </svg>
        </button>
        {" "}
        <a className="m-text-2" href="#heavy" onClick={() => setOpen(false)}>Shop</a>
        {" "}
        <a className="m-text-2" href="#drops" onClick={() => setOpen(false)}>Drops</a>
        {" "}
        <a className="m-text-2" href="#crew" onClick={() => setOpen(false)}>Crew</a>
        {" "}
        <a className="m-text-2" href="#contact" onClick={() => setOpen(false)}>Studio</a>
        {" "}
        <a className="m-text-2" href="#crew" onClick={() => setOpen(false)}>Join the crew</a>
      </div>
    </header>
  );
}
