'use client';

import { useEffect, useRef, useState } from 'react';

const LINKS = [
  { href: '#rides', label: 'The rides' },
  { href: '#zones', label: 'Zones' },
  { href: '#band', label: 'Season band' },
  { href: '#after-dark', label: 'After Dark' },
  { href: '#passes', label: 'Prices' },
  { href: '#lessons', label: 'Swim school' },
  { href: '#visit', label: 'Getting here' }
];

/** navigation: top bar: four small black social tags, the Cannonball logo tab (appears after the first section), a Tickets button and a menu button; full-screen menu overlay */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [logo, setLogo] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

  // The logo tab shows once the first section has scrolled out of the first screen.
  useEffect(() => {
    const first = document.querySelector('main > section');
    const update = () => setLogo(!first || first.getBoundingClientRect().bottom <= innerHeight + 2);
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { ticking = false; update(); });
    };
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    update();
    return () => {
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', onScroll);
    };
  }, []);

  // Open: stop the smooth wheel scrolling and move focus into the menu. Closed again: start it.
  useEffect(() => {
    if (open) {
      window.motionKit?.wheel?.stop();
      menu.current?.querySelector('a')?.focus();
    } else if (wasOpen.current) window.motionKit?.wheel?.start();
    wasOpen.current = open;
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); button.current?.focus(); }
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [open]);

  const shut = () => { setOpen(false); button.current?.focus(); };

  return (
    <header id="nav" data-8b-section="navigation" data-logo={logo ? 'on' : 'off'}>
      <nav className="nav__bar" aria-label="Main">
        <ul className="nav__social">
          <li>
            <a data-8b-placeholder="social" className="m-link-2" href="https://www.instagram.com/" aria-label="Instagram">IG</a>
          </li>
          <li>
            <a data-8b-placeholder="social" className="m-link-2" href="https://www.tiktok.com/" aria-label="TikTok">TT</a>
          </li>
          <li>
            <a data-8b-placeholder="social" className="m-link-2" href="https://www.youtube.com/" aria-label="YouTube">YT</a>
          </li>
          <li>
            <a data-8b-placeholder="email" className="m-link-2" href="mailto:hello@cannonball.example">Email</a>
          </li>
        </ul>
        {" "}
        <a className="nav__logo" href="#opening" aria-label="Cannonball, back to the top">
          <span className="nav__logo-text">Cannonball<sup>®</sup></span>
        </a>
        {" "}
        <div className="nav__end">
          <a className="m-btn nav__cta" href="#passes">
            <span className="m-btn__label">Tickets</span>
          </a>
          {" "}
          <button className="m-icon-btn nav__menu-btn" type="button" aria-expanded={open} aria-controls="menu" ref={button} onClick={() => (open ? shut() : setOpen(true))}>
            <span className="m-icon-btn__lines" aria-hidden="true" />
            <span className="sr">Open the menu</span>
          </button>
        </div>
      </nav>
      <div className="menu" id="menu" hidden={!open} ref={menu} role="dialog" aria-modal="true" aria-label="Menu" onClick={event => { if ((event.target as Element).closest('a')) setOpen(false); }}>
        <div className="menu__top">
          <button className="m-icon-btn menu__close" type="button" onClick={shut}>
            <span className="m-icon-btn__lines" aria-hidden="true" />
            <span className="sr">Close the menu</span>
          </button>
        </div>
        <ul className="menu__list">
          {LINKS.map(link => (
            <li key={link.href}>
              <a className="m-link" href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
        <p className="menu__foot m-text">Open every day from 10:00 · Weir Road, Leeds</p>
      </div>
    </header>
  );
}
