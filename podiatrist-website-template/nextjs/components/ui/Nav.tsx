'use client';

import { Fragment, useEffect, useRef, useState } from 'react';

const LINKS = [
  { href: '#visit', label: 'First visit' },
  { href: '#conditions', label: 'Conditions' },
  { href: '#gait', label: 'Gait lab' },
  { href: '#orthotics', label: 'Insoles' },
  { href: '#prices', label: 'Prices' },
  { href: '#contact', label: 'Contact' }
];

/** navigation: top bar that hides while scrolling down, and the phone menu sheet */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [hiddenBar, setHiddenBar] = useState(false);
  const openRef = useRef(false);
  const pendingFocus = useRef<'close' | 'menu' | null>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  const change = (state: boolean, focus: boolean) => {
    openRef.current = state;
    pendingFocus.current = focus ? (state ? 'close' : 'menu') : null;
    if (state) window.motionKit?.wheel?.stop(); else window.motionKit?.wheel?.start();
    setOpen(state);
  };

  // Focus moves once the sheet is shown or hidden again.
  useEffect(() => {
    if (pendingFocus.current === 'close') closeButton.current?.focus();
    else if (pendingFocus.current === 'menu') menuButton.current?.focus();
    pendingFocus.current = null;
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') change(false, true); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    let last = window.scrollY, travel = 0;
    const onScroll = () => {
      const y = window.scrollY, delta = y - last;
      last = y;
      if (openRef.current) return;
      if (y < 80) { setHiddenBar(false); travel = 0; return; }
      if (Math.sign(delta) !== Math.sign(travel)) travel = 0;
      travel += delta;
      if (travel > 24) setHiddenBar(true);
      else if (travel < -24) setHiddenBar(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header id="nav" data-8b-section="navigation" data-hidden={hiddenBar ? '' : undefined} onFocus={() => setHiddenBar(false)}>
      <a className="nav__logo" href="#opening">Footnote</a>
      {" "}
      <nav className="nav__links" aria-label="Main">
        {LINKS.map((link, index) => (
          <Fragment key={link.href}>
            {index > 0 ? " " : null}
            <a className="m-link" href={link.href}>{link.label}</a>
          </Fragment>
        ))}
      </nav>
      <div className="nav__end">
        <a className="m-btn" href="#contact">
          <span className="m-btn__label">Book a visit</span>
          <span className="m-btn__cap" aria-hidden="true">
            <svg viewBox="0 0 16 16">
              <path d="M4 12 12 4M5 4h7v7" />
            </svg>
          </span>
        </a>
        {" "}
        <button className="m-iconbtn nav__menu" type="button" aria-expanded={open ? 'true' : 'false'} aria-controls="nav-sheet" ref={menuButton} onClick={() => change(true, true)}>
          <span className="visually-hidden">Menu</span>
          <span className="m-iconbtn__mark" aria-hidden="true" />
        </button>
      </div>
      <div className="nav__sheet" id="nav-sheet" hidden={!open} onClick={event => { if ((event.target as HTMLElement).closest('a')) change(false, false); }}>
        <div className="nav__sheet-top">
          <span className="nav__logo">Footnote</span>
          {" "}
          <button className="m-iconbtn nav__close" type="button" ref={closeButton} onClick={() => change(false, true)}>
            <span className="visually-hidden">Close menu</span>
            <span className="m-iconbtn__mark" aria-hidden="true" />
          </button>
        </div>
        <ul data-8b-items=":scope > li">
          {LINKS.map(link => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
