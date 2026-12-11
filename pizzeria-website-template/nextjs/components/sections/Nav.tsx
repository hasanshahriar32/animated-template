'use client';

import { Fragment, useEffect, useRef, useState } from 'react';

const LINKS = [
  { href: '#pies', label: 'My pies' },
  { href: '#dough', label: 'The dough' },
  { href: '#people', label: 'My people' },
  { href: '#nights', label: 'Nights' },
  { href: '#corner', label: 'Find me' },
  { href: '#contact', label: 'Book a table' }
];

/** navigation: an Instagram round button, the name Monella pizza and a round menu button; a full-screen menu with six links, address, phone and email */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [ground, setGround] = useState<string | undefined>(undefined);
  const [menuGround, setMenuGround] = useState<string | undefined>(undefined);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  // Hide on scroll down, show on scroll up; mark whether the bar and the menu button sit over a light ground.
  useEffect(() => {
    const lightGrounds = [...document.querySelectorAll('[data-ground="light"]')];
    let lastY = scrollY, travel = 0;
    const update = () => {
      const y = scrollY, delta = y - lastY;
      lastY = y;
      if (y < 80) { travel = 0; setHidden(false); }
      else if (delta > 0) { travel = Math.max(0, travel) + delta; if (travel > 24) setHidden(true); }
      else if (delta < 0) { travel = Math.min(0, travel) + delta; if (travel < -24) setHidden(false); }
      const onLight = (probe: number) => lightGrounds.some(el => { const r = el.getBoundingClientRect(); return r.top <= probe && r.bottom > probe; });
      const menuBox = menuButton.current?.getBoundingClientRect();
      setGround(onLight(44) ? 'light' : 'dark');
      if (menuBox) setMenuGround(onLight(menuBox.top + menuBox.height / 2) ? 'light' : 'dark');
    };
    addEventListener('scroll', update, { passive: true });
    update();
    return () => removeEventListener('scroll', update);
  }, []);

  // Move focus into the menu when it opens.
  useEffect(() => {
    if (open) closeButton.current?.focus();
  }, [open]);

  const openMenu = () => {
    setOpen(true);
    window.motionKit?.wheel?.stop();
  };
  const close = (returnFocus: boolean) => {
    setOpen(false);
    window.motionKit?.wheel?.start();
    if (returnFocus) menuButton.current?.focus();
  };

  return (
    <header id="navigation" data-8b-section="navigation" data-hidden={hidden ? '' : undefined} data-ground={ground} data-menu-ground={menuGround}>
      <div className="nav__bar">
        <a data-8b-placeholder="social" className="m-round nav__social" href="https://instagram.com/" aria-label="Monella on Instagram">
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.2" cy="6.8" r=".6" />
          </svg>
        </a>
        {" "}
        <a className="nav__logo" href="#opening" aria-label="Monella, back to the top">Monella<span className="m-lift">pizza</span></a>
        {" "}
        <button className="m-round nav__menu" type="button" aria-label="Open the menu" aria-expanded={open} aria-controls="site-menu" ref={menuButton} onClick={openMenu}>
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d="M5 8h14M5 12h14M5 16h14" />
          </svg>
        </button>
      </div>
      <div className="nav__overlay" id="site-menu" hidden={!open} onKeyDown={event => { if (event.key === 'Escape') close(true); }}>
        <div className="nav__overlay-top">
          <p className="m-text-4">Monella · 14 Example Street</p>
          {" "}
          <button className="m-round nav__close" type="button" aria-label="Close the menu" ref={closeButton} onClick={() => close(true)}>
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <nav className="nav__links" aria-label="Main">
          {LINKS.map((link, index) => (
            <Fragment key={link.href}>
              {index > 0 && " "}
              <a className="m-text-2" href={link.href} onClick={() => close(false)}>
                <span>{link.label}</span>
              </a>
            </Fragment>
          ))}
        </nav>
        <div className="nav__overlay-foot">
          <a data-8b-placeholder="phone" className="m-text-4 m-link" href="tel:+442000000000">020 0000 0000</a>
          {" "}
          <a data-8b-placeholder="email" className="m-text-4 m-link" href="mailto:ciao@monella.example">ciao@monella.example</a>
        </div>
      </div>
    </header>
  );
}
