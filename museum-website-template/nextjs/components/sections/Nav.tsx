'use client';

import { useEffect, useRef, useState } from 'react';

type MotionWindow = Window & { motionKit?: { wheel?: { stop?: () => void; start?: () => void } } };
const wheel = () => (window as MotionWindow).motionKit?.wheel;

/** navigation: top bar with the brand, five links, social icons, member and ticket icons and a menu button; full-screen menu */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const openRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const focusNext = useRef<'open' | 'close' | null>(null);

  useEffect(() => {
    let lastY = window.scrollY, travel = 0, dir = 0;
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY;
      lastY = y;
      if (delta === 0) return;
      const d = delta > 0 ? 1 : -1;
      if (d !== dir) { dir = d; travel = 0; }
      travel += Math.abs(delta);
      setSolid(y > 40);
      if (y < 120) { setHidden(false); return; }
      if (dir > 0 && travel > 24) setHidden(true);
      if (dir < 0 && travel > 24) setHidden(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    setSolid(window.scrollY > 40);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (focusNext.current === 'close') closeRef.current?.focus();
    else if (focusNext.current === 'open') openRef.current?.focus();
    focusNext.current = null;
  }, [open]);

  const toggle = (next: boolean) => {
    focusNext.current = next ? 'close' : 'open';
    if (next) wheel()?.stop?.(); else wheel()?.start?.();
    setOpen(next);
  };
  const followLink = () => { wheel()?.start?.(); setOpen(false); };

  return (
    <header id="navigation" data-8b-section="navigation">
      <div className={`nav__bar l-grid${solid ? ' is-solid' : ''}${hidden ? ' is-hidden' : ''}`}>
        <a className="nav__mark m-text-2" href="#opening" aria-label="Wrenfield Museum of Natural History, back to the top"><i aria-hidden="true" />Wrenfield</a>
        {" "}
        <nav className="nav__links m-text-2" aria-label="Main">
          <a href="#halls">Halls</a>
          {" "}
          <a href="#exhibition">Exhibition</a>
          {" "}
          <a href="#drawers">Collections</a>
          {" "}
          <a href="#learn">Learn</a>
          {" "}
          <a href="#visit">Visit</a>
        </nav>
        <div className="nav__social">
          <a data-8b-placeholder="social" className="m-icon" href="https://www.instagram.com/" aria-label="Wrenfield on Instagram">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
            </svg>
          </a>
          {" "}
          <a data-8b-placeholder="social" className="m-icon" href="https://www.youtube.com/" aria-label="Wrenfield on YouTube">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
              <path d="M10.2 9.2v5.6l4.8-2.8z" fill="currentColor" stroke="none" />
            </svg>
          </a>
        </div>
        <div className="nav__own">
          <a className="m-icon" href="#support" aria-label="Become a member">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z" />
            </svg>
          </a>
          {" "}
          <a className="m-icon" href="#visit" aria-label="Book a free ticket">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M3.5 7.5h17v3a1.8 1.8 0 0 0 0 3.6v3h-17v-3a1.8 1.8 0 0 0 0-3.6z" />
              <path d="M14.5 7.5v10" strokeDasharray="1.6 1.6" />
            </svg>
          </a>
          {" "}
          <button ref={openRef} className="m-icon nav__menu-btn" type="button" aria-label="Open the menu" aria-expanded={open} aria-controls="nav-overlay" onClick={() => toggle(true)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M4 9h16M4 15h16" />
            </svg>
          </button>
        </div>
      </div>
      <div className={`nav__overlay${open ? ' is-open' : ''}`} id="nav-overlay" role="dialog" aria-modal="true" aria-label="Menu" onKeyDown={e => { if (e.key === 'Escape') toggle(false); }}>
        <button ref={closeRef} className="m-icon nav__close" type="button" aria-label="Close the menu" onClick={() => toggle(false)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
        {" "}
        <ul className="m-text-3">
          <li>
            <a href="#halls" onClick={followLink}>Halls</a>
          </li>
          <li>
            <a href="#exhibition" onClick={followLink}>Exhibition</a>
          </li>
          <li>
            <a href="#drawers" onClick={followLink}>Collections</a>
          </li>
          <li>
            <a href="#learn" onClick={followLink}>Learn</a>
          </li>
          <li>
            <a href="#visit" onClick={followLink}>Visit</a>
          </li>
        </ul>
        <p className="nav__overlay-note m-text-2">Free entry · Tuesday to Sunday · 10:00–17:30</p>
      </div>
    </header>
  );
}
