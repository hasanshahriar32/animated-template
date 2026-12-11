'use client';

import { useEffect, useRef, useState } from 'react';

const LINKS = [
  { href: '#shelves', label: 'Shelves' },
  { href: '#squad', label: 'Test Squad' },
  { href: '#hospital', label: 'Toy hospital' },
  { href: '#tinker', label: 'Tinker table' },
  { href: '#contact', label: 'Visit' }
];

/** navigation: wavy logo and wordmark top-left; five section links on wide screens, a Menu button and full-screen overlay on phones */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const openRef = useRef(false);
  const lastY = useRef(0);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const pendingFocus = useRef<'close' | 'menu' | null>(null);
  openRef.current = open;

  // Hide on scroll down, show on scroll up; frozen while the menu is open.
  useEffect(() => {
    lastY.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (openRef.current) { lastY.current = y; return; }
      if (y > lastY.current + 2 && y > 80) setHidden(true);
      else if (y < lastY.current - 2) setHidden(false);
      lastY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const change = (next: boolean) => {
    pendingFocus.current = next ? 'close' : 'menu';
    if (next) window.motionKit?.wheel?.stop(); else window.motionKit?.wheel?.start();
    setOpen(next);
  };

  useEffect(() => {
    if (pendingFocus.current === 'close') closeButton.current?.focus();
    else if (pendingFocus.current === 'menu') menuButton.current?.focus();
    pendingFocus.current = null;
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && openRef.current) change(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header id="navigation" data-8b-section="navigation" data-compact="" data-hidden={hidden ? '' : undefined} data-open={open ? '' : undefined}>
      <a className="nav__logo" href="#opening" aria-label="Squiggle, back to the top">
        {" "}
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <path d="M20 21c0-2 2-3 3.4-1.8 1.8 1.6.4 4.8-2.4 5-3.6.2-5.6-3.6-4-6.6 2-3.8 7.4-4.2 10-1 3 3.6 1.4 9.4-3.2 10.8-5 1.6-10.2-2-10.6-7.2-.4-6 4.6-10.8 10.6-10.6 6.8.2 11.4 6.6 10 13.2" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
        {" "}
        <span>squiggle</span>
        {" "}
      </a>
      {" "}
      <button className="m-btn-3 nav__menu" type="button" aria-expanded={open} aria-controls="nav-links" ref={menuButton} onClick={() => change(true)}>
        <span className="m-btn-3__icon" aria-hidden="true">
          <svg viewBox="0 0 18 18">
            <path d="M2 5h14M2 9.5h14M2 14h9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </span>
        <span>Menu</span>
      </button>
      {" "}
      <nav className="nav__links" id="nav-links" aria-label="Main">
        <button className="m-btn-3 nav__close" type="button" aria-label="Close the menu" ref={closeButton} onClick={() => change(false)}>
          <span className="m-btn-3__icon" aria-hidden="true">
            <svg viewBox="0 0 18 18">
              <path d="M3 3l12 12M15 3L3 15" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
          </span>
        </button>
        {" "}
        <ul data-8b-items=":scope > li">
          {LINKS.map(link => (
            <li key={link.href}>
              <a className="m-link-2" href={link.href} onClick={() => { if (open) { setOpen(false); window.motionKit?.wheel?.start(); } }}>{link.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
