'use client';

import { useEffect, useRef, useState } from 'react';

const LINKS = [
  { href: '#treatments', label: 'Treatments' },
  { href: '#work', label: 'Work' },
  { href: '#process', label: 'Process' },
  { href: '#studio', label: 'Studio' },
  { href: '#contact', label: 'Book' }
];

/** navigation: fixed bar: wordmark, five section links in the page's own link style, Menu button on phones with a full-screen overlay */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const openRef = useRef(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  // Scroll: the bar gets a tint after 24px and slides away while scrolling down (never while the menu is open).
  useEffect(() => {
    let lastY = window.scrollY;
    let direction = 0;
    let turnY = lastY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const step = y > lastY ? 1 : y < lastY ? -1 : 0;
      if (step && step !== direction) { direction = step; turnY = lastY; }
      lastY = y;
      if (openRef.current) return;
      if (direction > 0 && y > 140 && y - turnY > 8) setHidden(true);
      else if ((direction < 0 && turnY - y > 12) || y < 140) setHidden(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const change = (next: boolean, focus: boolean) => {
    openRef.current = next;
    setOpen(next);
    setHidden(false);
    if (next) window.motionKit?.wheel?.stop();
    else { window.motionKit?.wheel?.start(); if (focus) toggle.current?.focus(); }
  };

  // The overlay is shown by now: move focus to its Close button.
  useEffect(() => { if (open) closeButton.current?.focus(); }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape' && openRef.current) change(false, true); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header id="nav" className="nav" data-8b-section="navigation" data-scrolled={scrolled ? '' : undefined} data-hidden={hidden ? '' : undefined}>
      <a className="m-text-5 nav__logo" href="#opening" aria-label="Vernis, back to the top">Vernis</a>
      {" "}
      <nav aria-label="Main">
        <ul className="nav__list">
          {LINKS.map(link => (
            <li key={link.href}>
              <a className="m-link" href={link.href}>
                <span className="m-link__label">{link.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {" "}
      <button className="m-link nav__toggle" type="button" aria-expanded={open} aria-controls="menu" ref={toggle} onClick={() => change(true, false)}>
        <span className="m-link__label">Menu</span>
      </button>
      {" "}
      <div className="nav__overlay" id="menu" hidden={!open} onClick={event => {
        if ((event.target as HTMLElement).closest('a')) change(false, false);
      }}>
        <div className="nav__overlay-top">
          <span className="m-text-5 nav__logo" aria-hidden="true">Vernis</span>
          {" "}
          <button className="m-link nav__close" type="button" ref={closeButton} onClick={() => change(false, true)}>
            <span className="m-link__label">Close</span>
          </button>
        </div>
        <ul className="nav__overlay-list">
          {LINKS.map(link => (
            <li key={link.href}>
              <a className="m-text-2" href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
        <p className="m-text nav__overlay-foot">Unit 4, Example Works, Ancoats, Manchester M4 0ZZ · <a data-8b-placeholder="phone" href="tel:+441610000000">0161 000 0000</a></p>
      </div>
    </header>
  );
}
