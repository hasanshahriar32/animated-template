'use client';

import { useEffect, useRef, useState } from 'react';

const BAR_LINKS = [
  { href: '#grill', label: 'The grill' },
  { href: '#rooms', label: 'Rooms' },
  { href: '#sets', label: 'Set menus' },
  { href: '#faq', label: 'Visit' },
  { href: '#contact', label: 'Book a table', last: true }
];

const MENU_LINKS = [
  { href: '#grill', label: 'What we fire', ko: '불판' },
  { href: '#rooms', label: 'The rooms', ko: '방' },
  { href: '#night', label: 'One night', ko: '하룻밤' },
  { href: '#sets', label: 'Set menus', ko: '세트' },
  { href: '#faq', label: 'Good to know', ko: '안내' },
  { href: '#contact', label: 'Book a grill', ko: '예약' }
];

/** navigation: white top bar: logo mark and wordmark, a red badge, five links and a menu button; full-screen black menu with Hangul names, phone, address and hours */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [barHidden, setBarHidden] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const openRef = useRef(false);
  const moveFocus = useRef(false);
  const mounted = useRef(false);

  const change = (next: boolean, focus: boolean) => {
    openRef.current = next;
    moveFocus.current = focus;
    setOpen(next);
  };

  // Keep the page offset variable in step with the bar height, and hide the bar while scrolling down.
  useEffect(() => {
    const setOffset = () => {
      if (bar.current) document.documentElement.style.setProperty('--nv-h', bar.current.offsetHeight + 'px');
    };
    setOffset();
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY, delta = y - lastY;
      if (Math.abs(delta) < 4) return;
      setBarHidden(delta > 0 && y > 160 && !openRef.current);
      lastY = y;
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && openRef.current) change(false, true);
    };
    window.addEventListener('resize', setOffset);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('resize', setOffset);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  // The menu covers the page: stop the smooth wheel scrolling under it and move focus.
  useEffect(() => {
    if (!mounted.current) { mounted.current = true; return; }
    if (open) {
      window.motionKit?.wheel?.stop();
      if (moveFocus.current) close.current?.focus();
    } else {
      window.motionKit?.wheel?.start();
      if (moveFocus.current) toggle.current?.focus();
    }
  }, [open]);

  return (
    <div id="nav" data-8b-section="navigation">
      <header className={barHidden ? 'nv is-hidden' : 'nv'} ref={bar}>
        <div className="l-wrap nv-bar">
          <div className="nv-brand">
            <a className="nv-logo" href="#opening" aria-label="Hwaro, back to the top">
              <span className="nv-mark" aria-hidden="true" />
              <span className="nv-word">hwaro<sup>®</sup></span>
            </a>
            {" "}
            <span className="nv-badge m-text-4">Charcoal since 2016</span>
          </div>
          <nav className="nv-links m-text-4" aria-label="Main">
            <ul data-8b-items=":scope > li">
              {BAR_LINKS.map(link => (
                <li key={link.href} className={link.last ? 'nv-last' : undefined}>
                  <a className="m-link" href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          {" "}
          <button className="m-icon nv-toggle" type="button" aria-expanded={open} aria-controls="menu" ref={toggle} onClick={() => change(!openRef.current, true)}>
            <span className="u-sr">Open the menu</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M3 8.5h18M8 15.5h13" />
            </svg>
          </button>
        </div>
      </header>
      <div id="menu" className="nv-menu" hidden={!open} onClick={event => { if ((event.target as HTMLElement).closest('a')) change(false, false); }}>
        <div className="l-wrap">
          <div className="nv-menu__bar">
            <span className="nv-word">hwaro<sup>®</sup></span>
            {" "}
            <button className="m-icon nv-close" type="button" ref={close} onClick={() => change(false, true)}>
              <span className="u-sr">Close the menu</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M5 5l14 14M19 5L5 19" />
              </svg>
            </button>
          </div>
          <ul className="nv-menu__list" data-8b-items=":scope > li">
            {MENU_LINKS.map(link => (
              <li key={link.href}>
                <a href={link.href}>{link.label} <span className="m-ko" lang="ko">{link.ko}</span></a>
              </li>
            ))}
          </ul>
          <div className="nv-menu__foot m-text-7">
            <a data-8b-placeholder="phone" className="m-link" href="tel:+441610000000">+44 161 000 0000</a>
            {" "}
            <span>1 Example Street, Ancoats, Manchester M4 0ZZ</span>
            {" "}
            <span>Daily 17:00–01:00</span>
          </div>
        </div>
      </div>
    </div>
  );
}
