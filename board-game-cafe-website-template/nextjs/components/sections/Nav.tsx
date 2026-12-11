'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';

const BAR_LINKS = [
  { href: '#library', label: 'Library' },
  { href: '#week', label: 'The week' },
  { href: '#kitchen', label: 'Kitchen' },
  { href: '#long-table', label: 'Long table' },
  { href: '#visit', label: 'Visit' }
];

const OVERLAY_LINKS = [
  { href: '#library', label: 'Library' },
  { href: '#guides', label: 'Guides' },
  { href: '#week', label: 'The week' },
  { href: '#kitchen', label: 'Kitchen' },
  { href: '#long-table', label: 'Long table' },
  { href: '#faq', label: 'Questions' },
  { href: '#visit', label: 'Visit' }
];

/** navigation: top bar: four-tile mark and name, five links, a Book a table button; below 861 px a menu button opens a full-screen overlay */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const changed = useRef(false);

  // Keep --nav-h equal to the height of the bar.
  useEffect(() => {
    const el = bar.current;
    if (!el) return;
    const setHeight = () => document.documentElement.style.setProperty('--nav-h', `${el.offsetHeight}px`);
    setHeight();
    const observer = new ResizeObserver(setHeight);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Hide the bar when scrolling down, show it when scrolling up.
  useEffect(() => {
    let last = window.scrollY, travel = 0;
    const onScroll = () => {
      const y = window.scrollY, delta = y - last;
      last = y;
      if (y < 120) { travel = 0; setHidden(false); return; }
      if (Math.sign(delta) !== Math.sign(travel)) travel = 0;
      travel += delta;
      if (travel > 24) setHidden(true);
      else if (travel < -24) setHidden(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // The menu covers the page: stop the smooth wheel scrolling under it and move focus into it.
  useEffect(() => {
    if (!changed.current) { changed.current = true; return; }
    if (open) { window.motionKit?.wheel?.stop(); closeButton.current?.focus(); }
    else window.motionKit?.wheel?.start();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); openButton.current?.focus(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const onOverlayClick = (event: MouseEvent<HTMLDivElement>) => {
    if ((event.target as Element).closest('a')) setOpen(false);
  };

  return (
    <header id="navigation" data-8b-section="navigation" data-hidden={hidden ? '' : undefined}>
      <nav className="nav-bar" aria-label="Main" ref={bar}>
        <a className="nav-logo" href="#opening" aria-label="Quarter Turn, back to the top">
          <span className="nav-mark" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </span>
          <span>Quarter Turn</span>
        </a>
        {" "}
        <ul className="nav-links" data-8b-items=":scope > li">
          {BAR_LINKS.map(link => (
            <li key={link.href}>
              <a className="m-link" href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
        {" "}
        <a className="m-btn nav-book" href="#visit">
          <span className="m-btn__label">Book<span className="nav-book__more"> a table</span></span>
        </a>
        {" "}
        <button className="m-iconbtn nav-menu" type="button" aria-label="Open the menu" aria-expanded={open} aria-controls="nav-overlay" ref={openButton} onClick={() => setOpen(true)}>
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d="M3 7h18M3 12h18M3 17h18" />
          </svg>
        </button>
      </nav>
      <div className="nav-overlay" id="nav-overlay" hidden={!open} onClick={onOverlayClick}>
        <div className="nav-overlay__top">
          <span className="m-text-5">Quarter Turn</span>
          {" "}
          <button className="m-iconbtn nav-close" type="button" aria-label="Close the menu" ref={closeButton} onClick={() => { setOpen(false); openButton.current?.focus(); }}>
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
        </div>
        <ul data-8b-items=":scope > li">
          {OVERLAY_LINKS.map(link => (
            <li key={link.href}>
              <a className="m-text-4" href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
        {" "}
        <a className="m-btn-2" href="#visit">
          <span className="m-btn__label">Book a table</span>
        </a>
      </div>
    </header>
  );
}
