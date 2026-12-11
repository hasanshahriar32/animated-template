'use client';

import { Fragment, useEffect, useRef, useState } from 'react';

const LINKS = [
  { href: '#signals', label: 'Signals' },
  { href: '#shifts', label: 'Shifts' },
  { href: '#field', label: 'Field notes' },
  { href: '#voices', label: 'Voices' },
  { href: '#report', label: 'Report' },
  { href: '#contact', label: 'Contact' }
];

const MENU_LINKS = [
  { href: '#signals', label: 'Signals' },
  { href: '#shifts', label: 'Shifts' },
  { href: '#field', label: 'Field notes' },
  { href: '#sessions', label: 'Live sessions' },
  { href: '#voices', label: 'Voices' },
  { href: '#report', label: 'Report' },
  { href: '#contact', label: 'Contact' }
];

/** navigation: fixed top bar: logo, six section links, a red live link; hides on scroll down; phone menu overlay */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const openRef = useRef(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  // Scroll: shadow state after 8px, hide on scroll down, show on scroll up (not while the menu is open).
  useEffect(() => {
    let last = window.scrollY;
    let run = 0;
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - last;
      last = y;
      setScrolled(y > 8);
      if (openRef.current || delta === 0) return;
      if ((delta > 0) !== (run > 0)) run = 0;
      run += delta;
      if (y < 90) setHidden(false);
      else if (run > 30) setHidden(true);
      else if (run < -30) setHidden(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const show = () => {
    openRef.current = true;
    setOpen(true);
    setHidden(false);
    window.motionKit?.wheel?.stop();
    document.documentElement.style.overflow = 'hidden';
  };
  const shut = (returnFocus = true) => {
    openRef.current = false;
    setOpen(false);
    document.documentElement.style.overflow = '';
    window.motionKit?.wheel?.start();
    if (returnFocus) menuButton.current?.focus();
  };

  // Focus moves into the menu once it is visible.
  useEffect(() => {
    if (open) closeButton.current?.focus();
  }, [open]);

  // While open: Escape closes.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') shut(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header id="nav" className="nav" data-8b-section="navigation" data-scrolled={scrolled ? '' : undefined} data-open={open ? '' : undefined} data-hidden={hidden ? '' : undefined} onFocus={() => setHidden(false)}>
      <div className="nav__bar">
        <a className="m-logo nav__logo" href="#thesis">Halyard</a>
        {" "}
        <nav className="nav__links" aria-label="Sections">
          {LINKS.map((link, i) => (
            <Fragment key={link.href}>
              {i > 0 ? " " : null}
              <a className="m-link" href={link.href}>{link.label}</a>
            </Fragment>
          ))}
        </nav>
        {" "}
        <a className="m-btn-3 nav__live" href="#sessions">
          <span className="m-btn-3__label">Live · 21 Oct</span>
        </a>
        {" "}
        <button className="m-btn-2 nav__menu" type="button" aria-expanded={open} aria-controls="nav-menu" ref={menuButton} onClick={show}>
          <span className="m-btn-2__label">Menu</span>
        </button>
      </div>
      <div id="nav-menu" className="nav__panel" hidden={!open} onClick={event => { if ((event.target as HTMLElement).closest('a')) shut(false); }}>
        <div className="nav__panel-top">
          <span className="m-logo">Halyard</span>
          {" "}
          <button className="m-btn-2 nav__close" type="button" ref={closeButton} onClick={() => shut()}>
            <span className="m-btn-2__label">Close</span>
          </button>
        </div>
        <nav className="nav__panel-links" aria-label="Menu">
          {MENU_LINKS.map((link, i) => (
            <Fragment key={link.href}>
              {i > 0 ? " " : null}
              <a className="m-text-2" href={link.href}>{link.label}</a>
            </Fragment>
          ))}
        </nav>
        <p className="m-text-4">Halyard Ahead · four live evenings · from 21 October 2026</p>
      </div>
    </header>
  );
}
