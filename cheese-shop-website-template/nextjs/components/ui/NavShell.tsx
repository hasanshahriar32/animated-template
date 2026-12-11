'use client';

import { useEffect, useRef, useState } from 'react';

const BAR_LINKS = [
  { href: '#opening', label: 'Home', current: true },
  { href: '#counter', label: 'Cheeses' },
  { href: '#cellar', label: 'Cellar' },
  { href: '#visit', label: 'Visit' }
];

const MENU_LINKS = [
  { href: '#counter', label: 'On the counter' },
  { href: '#cellar', label: 'The cellar' },
  { href: '#milks', label: 'Three milks' },
  { href: '#farms', label: 'Our farms' },
  { href: '#tastings', label: 'Tastings' },
  { href: '#club', label: 'Cellar club' },
  { href: '#visit', label: 'Visit' }
];

/** navigation: bar with the wordmark, four links and a menu button; full-screen overlay with seven links, address, phone and email */
export default function NavShell() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const openBtn = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const openRef = useRef(false);
  const focusClose = useRef(false);

  useEffect(() => { openRef.current = open; }, [open]);

  // Hide on scroll down, show on scroll up; frozen while the menu is open.
  useEffect(() => {
    let last = window.scrollY, travel = 0;
    const onScroll = () => {
      const y = window.scrollY, delta = y - last;
      last = y;
      setScrolled(y > 8);
      if (openRef.current) return;
      if (delta !== 0 && Math.sign(delta) !== Math.sign(travel)) travel = 0;
      travel += delta;
      if (y < 120 || travel < -24) setHidden(false);
      else if (travel > 48) setHidden(true);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (open && focusClose.current) closeBtn.current?.focus();
    focusClose.current = false;
  }, [open]);

  const openMenu = () => {
    setHidden(false);
    focusClose.current = true;
    setOpen(true);
    window.motionKit?.wheel?.stop();
  };
  const closeMenu = (focusBack = true) => {
    setOpen(false);
    window.motionKit?.wheel?.start();
    if (focusBack) openBtn.current?.focus();
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape' && openRef.current) closeMenu(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  // classList.remove leaves an empty class attribute behind once a class was set: keep that.
  const everSet = useRef(false);
  const className = [scrolled && 'is-scrolled', hidden && 'is-hidden'].filter(Boolean).join(' ');
  if (className) everSet.current = true;

  return (
    <header id="navigation" data-8b-section="navigation" className={className || (everSet.current ? '' : undefined)}>
      <div className="nav__bar">
        <a className="nav__brand" href="#opening">Affina.</a>
        {" "}
        <nav aria-label="Main">
          <ul className="nav__links">
            {BAR_LINKS.map(link => (
              <li key={link.label}>
                <a className="m-link-2" href={link.href} aria-current={link.current ? 'page' : undefined}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        {" "}
        <button className="m-icon-btn nav__menu-btn" type="button" aria-expanded={open} aria-controls="menu" ref={openBtn} onClick={openMenu}>
          <span className="m-icon-btn__line" />
          <span className="m-icon-btn__line" />
          <span className="visually-hidden">Menu</span>
        </button>
      </div>
      <div className="nav__overlay" id="menu" role="dialog" aria-modal="true" aria-label="Menu" hidden={!open} onClick={event => { if ((event.target as HTMLElement).closest('a')) closeMenu(false); }}>
        <div className="nav__overlay-top">
          <a className="nav__brand" href="#opening">Affina.</a>
          {" "}
          <button className="m-icon-btn nav__close" type="button" aria-expanded="true" aria-controls="menu" ref={closeBtn} onClick={() => closeMenu()}>
            <span className="m-icon-btn__line" />
            <span className="m-icon-btn__line" />
            <span className="visually-hidden">Close menu</span>
          </button>
        </div>
        <ul className="nav__overlay-links">
          {MENU_LINKS.map(link => (
            <li key={link.label}>
              <a href={link.href}>
                <span className="m-text-3">{link.label}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="nav__overlay-foot m-text-4">
          <span>1 Example Street, York YO1 0ZZ</span>
          {" "}
          <a data-8b-placeholder="phone" href="tel:+441904000000">01904 000 000</a>
          {" "}
          <a data-8b-placeholder="email" href="mailto:hello@affina.example">hello@affina.example</a>
        </div>
      </div>
    </header>
  );
}
