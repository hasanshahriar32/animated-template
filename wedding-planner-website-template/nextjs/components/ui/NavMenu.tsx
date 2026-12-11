'use client';

import { Fragment, useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';

const LINKS = [
  { href: '#planning', label: 'Planning' },
  { href: '#seasons', label: 'Seasons' },
  { href: '#handover', label: 'Hand it over' },
  { href: '#day', label: 'The day' },
  { href: '#weddings', label: 'Weddings' },
  { href: '#planners', label: 'Planners' },
  { href: '#words', label: 'Kind words' },
  { href: '#questions', label: 'Questions' },
  { href: '#journal', label: 'Journal' },
  { href: '#contact', label: 'Contact' }
];

/** navigation: top bar with the logo, a Check your date button and a dot-grid menu button; full-screen menu with ten links, email and phone */
export default function NavMenu() {
  const [open, setOpen] = useState(false);
  const [offTop, setOffTop] = useState(false);
  const [hidden, setHidden] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);

  // Hide the bar when scrolling down, show it again when scrolling up.
  useEffect(() => {
    let lastY = window.scrollY, travel = 0, ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const delta = y - lastY;
      lastY = y;
      if (Math.sign(delta) !== Math.sign(travel)) travel = 0;
      travel += delta;
      setOffTop(y > 24);
      if (y < 120 || travel < -24) setHidden(false);
      else if (travel > 48) setHidden(true);
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openMenu = () => {
    setOpen(true);
    window.motionKit?.wheel?.stop();
    document.documentElement.style.overflow = 'hidden';
  };

  // Once the menu shows, move focus to its first link.
  useEffect(() => {
    if (open) menu.current?.querySelector<HTMLElement>('.menu__links a')?.focus();
  }, [open]);
  const shut = (returnFocus = true) => {
    setOpen(false);
    document.documentElement.style.overflow = '';
    window.motionKit?.wheel?.start();
    if (returnFocus) toggle.current?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') shut();
    if (event.key === 'Tab') {
      const focusable = [...(menu.current?.querySelectorAll<HTMLElement>('a, button') ?? [])];
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  };

  const classes = ['nav', offTop ? 'is-off-top' : '', hidden ? 'is-hidden' : ''].filter(Boolean).join(' ');

  return (
    <header id="nav" className={classes} data-8b-section="navigation">
      <div className="nav__bar">
        <a className="nav__logo" href="#opening" aria-label="Aubade, back to the top">
          <svg viewBox="0 0 12 12" aria-hidden="true">
            <path d="M6 1v10M1 6h10" />
          </svg>
        </a>
        {" "}
        <div className="nav__actions">
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Check your date</span>
          </a>
          {" "}
          <button className="nav__menu" type="button" aria-expanded={open} aria-controls="menu" aria-label="Open the menu" ref={toggle} onClick={openMenu}>
            {" "}
            <span className="nav__dots" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
            </span>
            {" "}
          </button>
        </div>
      </div>
      <div id="menu" className={open ? 'menu is-open' : 'menu'} hidden={!open} role="dialog" aria-modal="true" aria-label="Menu" ref={menu} onKeyDown={onKeyDown}>
        <div className="menu__top">
          <a className="menu__brand" href="#opening" onClick={() => shut(false)}>Aubade</a>
          {" "}
          <button className="m-icon-btn-2 menu__close" type="button" aria-label="Close the menu" onClick={() => shut()}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <nav className="menu__links" aria-label="Sections">
          {LINKS.map((link, i) => (
            <Fragment key={link.href}>
              {i > 0 ? " " : null}
              <a href={link.href} onClick={() => shut(false)}>{link.label}</a>
            </Fragment>
          ))}
        </nav>
        <div className="menu__contact m-text-2">
          <a data-8b-placeholder="email" href="mailto:hello@aubade.example">hello@aubade.example</a>
          {" "}
          <a data-8b-placeholder="phone" href="tel:+441220000000">+44 1220 000 000</a>
          {" "}
          <span>Studio visits by appointment, Bath</span>
        </div>
      </div>
    </header>
  );
}
