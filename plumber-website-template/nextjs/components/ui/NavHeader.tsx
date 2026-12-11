'use client';

import { useEffect, useRef, useState } from 'react';

const BAR_LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#prices', label: 'Prices' },
  { href: '#work', label: 'Work' },
  { href: '#faq', label: 'FAQ' }
];

const MENU_LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#prices', label: 'Prices' },
  { href: '#visit', label: 'How a visit goes' },
  { href: '#work', label: 'Work' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' }
];

const AREAS = ['Sheffield', 'Rotherham', 'Barnsley', 'Chesterfield', 'Doncaster'];

/** The navigation header: phone menu overlay, hides on scroll down, and the area select that rewrites the area text. */
export default function NavHeader() {
  const [open, setOpen] = useState(false);
  // undefined until the header has been hidden once; afterwards '' when shown (the original leaves an empty class attribute).
  const [cls, setCls] = useState<string | undefined>(undefined);
  const setHidden = (hide: boolean) => setCls(prev => (hide ? 'is-hidden' : prev === undefined ? undefined : ''));
  const header = useRef<HTMLElement>(null);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const firstRun = useRef(true);

  // Opening the menu stops the smooth wheel scrolling and moves focus to Close; closing starts it again.
  useEffect(() => {
    if (firstRun.current) { firstRun.current = false; return; }
    if (open) { window.motionKit?.wheel?.stop(); closeButton.current?.focus(); }
    else window.motionKit?.wheel?.start();
  }, [open]);

  // While open, Escape closes the menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); openButton.current?.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  // Hide after more than 24px of scroll down, show after more than 24px up or near the top.
  useEffect(() => {
    let last = window.scrollY, travel = 0;
    const onScroll = () => {
      const y = window.scrollY, step = y - last;
      last = y;
      if (!step) return;
      travel = Math.sign(step) === Math.sign(travel) ? travel + step : step;
      if (y < 80 || travel < -24) setHidden(false);
      else if (travel > 24 && !header.current?.contains(document.activeElement)) setHidden(true);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header id="navigation" data-8b-section="navigation" className={cls} ref={header} onFocus={() => setHidden(false)}>
      <nav className="nav__bar" aria-label="Main">
        <a className="m-btn-3 nav__brand" href="#opening">
          <span>Ferrule<sup>®</sup></span>
        </a>
        {" "}
        <label className="m-field-2 nav__area">
          <span className="visually-hidden">Your area</span>
          <select
            className="m-field-2__select"
            data-area-select=""
            defaultValue="Sheffield"
            onChange={event => {
              const value = event.currentTarget.value;
              document.querySelectorAll('[data-area-text]').forEach(node => { node.textContent = value; });
            }}
          >
            {" "}
            {AREAS.map(area => (
              <option key={area} value={area}>{area}</option>
            ))}
            {" "}
          </select>
          <svg className="m-field-2__icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="m7 10 5 5 5-5" />
          </svg>
        </label>
        {" "}
        <ul className="nav__group">
          {BAR_LINKS.map(link => (
            <li key={link.href}>
              <a className="m-btn-3" href={link.href}>
                <span>{link.label}</span>
              </a>
            </li>
          ))}
        </ul>
        {" "}
        <a data-8b-placeholder="phone" className="m-btn-3 nav__phone" href="tel:+441140000000">
          <span>0114 000 0000</span>
        </a>
        {" "}
        <a className="m-btn-2 nav__book" href="#contact">
          <span>Book a visit</span>
        </a>
        {" "}
        <button className="m-btn-3 nav__menu" type="button" aria-expanded={open} aria-controls="menu" ref={openButton} onClick={() => setOpen(true)}>
          <span>Menu</span>
        </button>
      </nav>
      <div className="nav__overlay" id="menu" hidden={!open} onClick={event => { if ((event.target as HTMLElement).closest('a')) setOpen(false); }}>
        <div className="nav__overlay-top">
          <a className="m-btn-3 nav__brand" href="#opening">
            <span>Ferrule<sup>®</sup></span>
          </a>
          {" "}
          <button className="m-icon-btn nav__close" type="button" aria-label="Close menu" ref={closeButton} onClick={() => { setOpen(false); openButton.current?.focus(); }}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        <ul className="nav__overlay-links" data-8b-items=":scope > li">
          {MENU_LINKS.map(link => (
            <li key={link.href}>
              <a className="m-text-2" href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
        <div className="nav__overlay-foot">
          <a data-8b-placeholder="phone" className="m-btn-3" href="tel:+441140000000">
            <span>0114 000 0000</span>
          </a>
          {" "}
          <a className="m-btn-2" href="#contact">
            <span>Book a visit</span>
          </a>
        </div>
      </div>
    </header>
  );
}
