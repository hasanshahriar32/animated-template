'use client';

import { useEffect, useRef, useState } from 'react';

const LINKS = [
  { href: '#languages', label: 'Languages' },
  { href: '#levels', label: 'Levels' },
  { href: '#prices', label: 'Prices' },
  { href: '#contact', label: 'Contact' }
];

function Logo() {
  return (
    <a className="nav-logo" href="#languages" aria-label="Saylo, back to the top">
      {" "}
      <span className="nav-logo__mark" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      {" "}
      <span className="nav-logo__word">Saylo</span>
      {" "}
    </a>
  );
}

/** navigation: top bar: three-bar mark and wordmark, four links, a Book a free class button and a menu button on phones; a full-screen overlay */
export default function NavigationBar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hiddenBar, setHiddenBar] = useState(false);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const first = useRef(true);

  // Scroll: a pill behind the bar once scrolled, the bar hides while scrolling down.
  useEffect(() => {
    let lastY = window.scrollY, travel = 0, dir = 0;
    const onScroll = () => {
      const y = window.scrollY;
      const d = y - lastY;
      lastY = y;
      setScrolled(y > 40);
      if (!d) return;
      const nd = d > 0 ? 1 : -1;
      if (nd !== dir) { dir = nd; travel = 0; }
      travel += Math.abs(d);
      if (y < 120) setHiddenBar(false);
      else if (travel > 12) setHiddenBar(dir > 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // The overlay covers the page: stop the smooth wheel scrolling under it and move focus into it.
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (open) {
      window.motionKit?.wheel?.stop();
      closeButton.current?.focus();
    } else window.motionKit?.wheel?.start();
  }, [open]);

  // Escape closes the open overlay.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); openButton.current?.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header id="navigation" data-8b-section="navigation" data-scrolled={scrolled ? '' : undefined} data-hidden={hiddenBar ? '' : undefined}>
      <div className="nav-bar">
        <Logo />
        {" "}
        <nav aria-label="Main">
          <ul className="nav-links">
            {LINKS.map(link => (
              <li key={link.href}>
                <a className="m-link" href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        {" "}
        <a className="m-btn-2 nav-cta" href="#trial">Book a free class</a>
        {" "}
        <button className="m-icon-btn nav-menu" type="button" aria-label="Open the menu" aria-expanded={open} aria-controls="nav-overlay" ref={openButton} onClick={() => setOpen(true)}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 8h16M4 16h16" />
          </svg>
        </button>
      </div>
      <div className="nav-overlay" id="nav-overlay" hidden={!open} onClick={event => { if ((event.target as HTMLElement).closest('a')) setOpen(false); }}>
        <div className="nav-overlay__top">
          <Logo />
          {" "}
          <button className="m-icon-btn nav-close" type="button" aria-label="Close the menu" ref={closeButton} onClick={() => { setOpen(false); openButton.current?.focus(); }}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <ul className="nav-overlay__links">
          {LINKS.map(link => (
            <li key={link.href}>
              <a className="m-link" href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
        {" "}
        <a className="m-btn" href="#trial">
          <span className="m-btn__label">Book a free class</span>
          <svg className="m-btn__icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 12h13M13 6l6 6-6 6" />
          </svg>
        </a>
      </div>
    </header>
  );
}
