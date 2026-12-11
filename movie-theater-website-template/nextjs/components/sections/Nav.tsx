'use client';

import { Fragment, useEffect, useRef, useState } from 'react';

const MENU_LINKS = [
  { href: '#programme', label: 'Programme' },
  { href: '#booth', label: 'On film' },
  { href: '#membership', label: 'Membership' },
  { href: '#seasons', label: 'Seasons' },
  { href: '#visit', label: 'Visit' }
];

/** navigation: fixed rounded white bar: wordmark, three links, Book tickets button; hides on scroll down; phone menu overlay */
export default function Nav() {
  const [open, setOpen] = useState(false);
  // null until the bar was hidden once: the original's classList leaves class="" behind afterwards, never before.
  const [hidden, setHidden] = useState<boolean | null>(null);
  const show = () => setHidden(h => (h === null ? null : false));
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  // Hide the bar on scroll down, show it again on scroll up.
  useEffect(() => {
    let last = window.scrollY, turn = window.scrollY, dir = 0;
    const onScroll = () => {
      const y = window.scrollY;
      const d = y > last ? 1 : y < last ? -1 : 0;
      if (d && d !== dir) { dir = d; turn = last; }
      if (dir === 1 && y > 140 && y - turn > 24) setHidden(true);
      if (dir === -1 && turn - y > 12) setHidden(h => (h === null ? null : false));
      if (y < 40) setHidden(h => (h === null ? null : false));
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openMenu = () => {
    setOpen(true);
    window.motionKit?.wheel?.stop();
  };
  const closeMenu = (focus: boolean) => {
    setOpen(false);
    window.motionKit?.wheel?.start();
    if (focus) openButton.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    closeButton.current?.focus();
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') closeMenu(true); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header id="site-nav" data-8b-section="navigation" className={hidden ? 'is-hidden' : hidden === false ? '' : undefined}
      onFocus={show}>
      <div className="nav__bar">
        <a className="nav__mark" href="#opening" aria-label="Halide cinema, back to the top">
          {" "}
          <svg viewBox="0 0 40 40" aria-hidden="true">
            <polygon fill="currentColor" points="20.0,1.0 22.2,11.7 29.5,3.5 26.1,13.9 36.5,10.5 28.3,17.8 39.0,20.0 28.3,22.2 36.5,29.5 26.1,26.1 29.5,36.5 22.2,28.3 20.0,39.0 17.8,28.3 10.5,36.5 13.9,26.1 3.5,29.5 11.7,22.2 1.0,20.0 11.7,17.8 3.5,10.5 13.9,13.9 10.5,3.5 17.8,11.7" />
            <circle cx="30.5" cy="30.5" r="5.2" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
          {" "}
          <span className="nav__word">Halide</span>
          {" "}
        </a>
        {" "}
        <nav className="nav__links" aria-label="Main">
          <a className="m-link-2" href="#programme">Programme</a>
          {" "}
          <a className="m-link-2" href="#membership">Membership</a>
          {" "}
          <a className="m-link-2" href="#visit">Visit</a>
        </nav>
        {" "}
        <a className="m-btn nav__cta" href="#programme">
          <span className="m-btn__label">Book tickets</span>
        </a>
        {" "}
        <button className="m-icon-btn nav__menu" type="button" aria-label="Open menu" aria-expanded={open} aria-controls="site-menu" ref={openButton} onClick={openMenu}>
          <span className="m-icon-btn__icon" aria-hidden="true" />
        </button>
      </div>
      <div className="nav__overlay" id="site-menu" hidden={!open}>
        <div className="nav__overlay-top">
          <span className="nav__word">Halide</span>
          {" "}
          <button className="m-icon-btn nav__close" type="button" aria-label="Close menu" ref={closeButton} onClick={() => closeMenu(true)}>
            <span className="m-icon-btn__icon" aria-hidden="true" />
          </button>
        </div>
        <nav className="nav__overlay-links" aria-label="Menu">
          {MENU_LINKS.map((link, i) => (
            <Fragment key={link.href}>
              {i > 0 ? " " : null}
              <a href={link.href} onClick={() => closeMenu(false)}>{link.label}</a>
            </Fragment>
          ))}
        </nav>
        {" "}
        <a className="m-btn" href="#programme">
          <span className="m-btn__label">Book tickets</span>
        </a>
      </div>
    </header>
  );
}
