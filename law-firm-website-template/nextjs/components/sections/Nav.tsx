'use client';

import { Fragment, useEffect, useRef, useState } from 'react';

const LINKS = [
  { href: '#practice', label: 'Practice' },
  { href: '#principles', label: 'Principles' },
  { href: '#matters', label: 'Matters' },
  { href: '#offices', label: 'Offices' },
  { href: '#people', label: 'Partners' },
  { href: '#fees', label: 'Fees' },
  { href: '#contact', label: 'Contact' }
];

function Links({ onClick }: { onClick?: () => void }) {
  return LINKS.map((link, i) => (
    <Fragment key={link.href}>
      {i > 0 && " "}
      <a className="m-link-2" href={link.href} onClick={onClick}>{link.label}</a>
    </Fragment>
  ));
}

/** navigation: fixed bar: logo, seven section links and a Book a first call button; hides on scroll down; full-screen menu below 1000 px */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const openRef = useRef(false);
  const first = useRef(true);

  // Hide the bar on scroll down, show it on scroll up and near the top (not while the menu is open).
  useEffect(() => {
    let last = window.scrollY, travel = 0;
    const onScroll = () => {
      const y = window.scrollY, step = y - last;
      last = y;
      if (openRef.current || !step) return;
      travel = Math.sign(step) === Math.sign(travel) ? travel + step : step;
      if (y < 120 || travel < -10) setHidden(false);
      else if (travel > 10) setHidden(true);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // The menu covers the page: stop the smooth wheel scrolling under it and move focus into it.
  useEffect(() => {
    openRef.current = open;
    if (first.current) { first.current = false; return; }
    if (open) {
      window.motionKit?.wheel?.stop();
      close.current?.focus();
    } else window.motionKit?.wheel?.start();
  }, [open]);

  // While open, Escape closes the menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); toggle.current?.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header id="nav" className={hidden ? 'nav is-hidden' : 'nav'} data-8b-section="navigation" onFocus={() => setHidden(false)}>
      <div className="nav__bar">
        <a className="nav__logo" href="#opening" aria-label="Fellgate, back to the top">
          <span className="nav__mark" aria-hidden="true" />
          <span>Fellgate</span>
        </a>
        {" "}
        <nav className="nav__links" aria-label="Main">
          <Links />
        </nav>
        {" "}
        <a className="m-btn nav__cta" href="#contact">
          <span className="m-btn__label">Book a first call</span>
        </a>
        {" "}
        <button className="m-icon nav__toggle" type="button" aria-expanded={open} aria-controls="nav-menu" ref={toggle} onClick={() => setOpen(true)}>
          <span className="sr-only">Open the menu</span>
          <span className="m-icon__glyph" aria-hidden="true" />
        </button>
      </div>
      <div className="nav__menu" id="nav-menu" hidden={!open} onClick={event => { if ((event.target as HTMLElement).closest('a')) setOpen(false); }}>
        <button className="m-icon nav__close" type="button" ref={close} onClick={() => { setOpen(false); toggle.current?.focus(); }}>
          <span className="sr-only">Close the menu</span>
          <span className="m-icon__glyph" aria-hidden="true" />
        </button>
        {" "}
        <nav className="nav__menu-links" aria-label="Menu">
          <Links />
        </nav>
        {" "}
        <a className="m-btn" href="#contact">
          <span className="m-btn__label">Book a first call</span>
        </a>
      </div>
    </header>
  );
}
