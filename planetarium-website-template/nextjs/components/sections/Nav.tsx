'use client';

import { useEffect, useRef, useState } from 'react';

const LINKS = [
  { href: '#shows', label: 'Shows' },
  { href: '#dome', label: 'The dome' },
  { href: '#roof', label: 'Roof' },
  { href: '#schools', label: 'Schools' },
  { href: '#contact', label: 'Visit' }
];

/** navigation: round mark and wordmark top-left, five links, a Book seats button and a Menu button that opens a full-screen overlay */
export default function Nav() {
  const [open, setOpenState] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);

  // Scroll state: a backdrop after 40px, hidden when scrolling down, back when scrolling up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (y < 80) setHidden(false);
      else if (y > last + 2) setHidden(true);
      else if (y < last - 2) setHidden(false);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const setOpen = (value: boolean) => {
    setOpenState(value);
    if (value) { window.motionKit?.wheel?.stop(); close.current?.focus(); }
    else { window.motionKit?.wheel?.start(); toggle.current?.focus(); }
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  // The close button is hidden until the state renders, so focus it once it is visible.
  useEffect(() => { if (open) close.current?.focus(); }, [open]);

  return (
    <header id="navigation" data-8b-section="navigation" data-scrolled={scrolled ? '' : undefined} data-hidden={hidden ? '' : undefined}>
      <a className="nav__logo" href="#opening" aria-label="Zenith Planetarium, back to the top">
        {" "}
        <svg className="nav__mark" viewBox="0 0 32 32" aria-hidden="true">
          <circle cx="16" cy="3.5" r="2.2" />
          <circle cx="24.8" cy="7.2" r="2.2" />
          <circle cx="28.5" cy="16" r="2.2" />
          <circle cx="24.8" cy="24.8" r="2.2" />
          <circle cx="16" cy="28.5" r="2.2" />
          <circle cx="7.2" cy="24.8" r="2.2" />
          <circle cx="3.5" cy="16" r="2.2" />
          <circle cx="7.2" cy="7.2" r="2.2" />
          <circle cx="16" cy="16" r="3" />
          <circle cx="16" cy="9.6" r="1.4" />
          <circle cx="22.4" cy="16" r="1.4" />
          <circle cx="16" cy="22.4" r="1.4" />
          <circle cx="9.6" cy="16" r="1.4" />
        </svg>
        {" "}
        <span className="nav__word">Zenith</span>
        {" "}
      </a>
      {" "}
      <nav className="nav__menu" aria-label="Main">
        <ul className="nav__list" data-8b-items=":scope > li">
          {LINKS.map(link => (
            <li key={link.href}>
              <a className="m-link-2" href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="nav__end">
        <a className="m-btn-2 nav__cta" href="#shows">
          <span className="m-btn-2__label">Book seats</span>
        </a>
        {" "}
        <button className="m-btn nav__toggle" type="button" aria-expanded={open} aria-controls="site-menu" ref={toggle} onClick={() => setOpen(true)}>
          <span className="m-btn__label">Menu</span>
        </button>
      </div>
      <div className="nav__overlay" id="site-menu" hidden={!open}>
        <div className="nav__overlay-top">
          <span className="nav__word">Zenith</span>
          {" "}
          <button className="m-icon nav__close" type="button" aria-label="Close the menu" ref={close} onClick={() => setOpen(false)}>
            <svg className="m-icon__glyph" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
        </div>
        <ul className="nav__overlay-list" data-8b-items=":scope > li">
          {LINKS.map(link => (
            <li key={link.href}>
              <a className="nav__overlay-link" href={link.href} onClick={() => { setOpenState(false); window.motionKit?.wheel?.start(); }}>{link.label}</a>
            </li>
          ))}
        </ul>
        <p className="m-text-5">Tuesday to Sunday, 10:00 to 22:00. Late shows on Fridays and Saturdays.</p>
      </div>
    </header>
  );
}
