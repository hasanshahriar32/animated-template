'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { cart } from '@/lib/cart';

const LINKS = [
  { href: '#motivation', label: 'Studio' },
  { href: '#course', label: 'Course' },
  { href: '#live', label: 'Live' },
  { href: '#teams', label: 'Teams' },
  { href: '#journal', label: 'Journal' },
  { href: '#contact', label: 'Contact' }
];

/** navigation: top bar with email and phone, a sticky bar with a boxed wordmark, six boxed links and a cart, a left rail of social icons, a phone menu overlay */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const count = useSyncExternalStore(cart.subscribe, cart.get, cart.getServer);
  const openRef = useRef(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  openRef.current = open;

  // Hide the bar when scrolling down, show it when scrolling up; never while the menu is open.
  useEffect(() => {
    let last = window.scrollY, travel = 0;
    const onScroll = () => {
      const y = window.scrollY, delta = y - last;
      last = y;
      if (openRef.current) return;
      if (delta === 0) return;
      if (Math.sign(delta) !== Math.sign(travel)) travel = 0;
      travel += delta;
      if (y < 160) setHidden(false);
      else if (travel > 40) setHidden(true);
      else if (travel < -40) setHidden(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // The overlay is shown only after React renders it: move focus into it then.
  useEffect(() => {
    if (open) closeButton.current?.focus();
  }, [open]);

  const openMenu = () => {
    setOpen(true);
    window.motionKit?.wheel?.stop();
  };
  const closeMenu = () => {
    setOpen(false);
    window.motionKit?.wheel?.start();
    toggle.current?.focus();
  };
  const leaveMenu = () => {
    setOpen(false);
    window.motionKit?.wheel?.start();
  };

  return (
    <header id="navigation" className={'nav' + (hidden ? ' is-hidden' : '') + (open ? ' is-open' : '')} data-8b-section="navigation">
      <div className="nav__top">
        <p className="m-text-5">Write to us: <a data-8b-placeholder="email" className="m-link" href="mailto:hello@senti.example">hello@senti.example</a></p>
        <p className="m-text-5 nav__phone">Call: <a data-8b-placeholder="phone" className="m-link" href="tel:+15550000000">+1 555 000 0000</a></p>
      </div>
      <div className="nav__bar">
        <a className="nav__logo" href="#opening" aria-label="SENTI, back to the top">SENTI</a>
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
          <a className="m-icon-btn nav__cart" href="#journal" aria-label={count > 0 ? `Cart: ${count} items, go to the journal` : 'Cart: no items yet'} data-cart-link="" data-label-empty="Cart: no items yet" data-label-items="Cart: {n} items, go to the journal">
            {" "}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 8.5h14l-1.2 12H6.2z" />
              <path d="M9 8.5V7a3 3 0 0 1 6 0v1.5" />
            </svg>
            {" "}
            <span className="nav__count" data-cart-count="" data-count={String(count)}>{count}</span>
            {" "}
          </a>
          {" "}
          <button className="m-icon-btn nav__toggle" type="button" aria-expanded={open} aria-controls="menu" aria-label="Open the menu" ref={toggle} onClick={openMenu}>
            {" "}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 8.5h16M4 15.5h16" />
            </svg>
            {" "}
          </button>
        </div>
      </div>
      <ul className="nav__rail" aria-label="SENTI elsewhere">
        <li>
          <a data-8b-placeholder="social" className="m-icon-btn" href="https://instagram.com/" aria-label="SENTI on Instagram">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <path d="M17.2 6.6v.4" />
            </svg>
          </a>
        </li>
        <li>
          <a data-8b-placeholder="social" className="m-icon-btn" href="https://tiktok.com/" aria-label="SENTI on TikTok">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M14 3.5v11.3a3.8 3.8 0 1 1-3.4-3.8" />
              <path d="M14 3.5c.6 2.6 2.4 4.3 5 4.5" />
            </svg>
          </a>
        </li>
        <li>
          <a data-8b-placeholder="social" className="m-icon-btn" href="https://youtube.com/" aria-label="SENTI on YouTube">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="2.5" y="5.5" width="19" height="13" rx="3.5" />
              <path d="M10 9.3v5.4l4.6-2.7z" />
            </svg>
          </a>
        </li>
        <li>
          <a data-8b-placeholder="email" className="m-icon-btn" href="mailto:hello@senti.example" aria-label="Email SENTI">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="5.5" width="18" height="13" />
              <path d="M3 6.5l9 6.5 9-6.5" />
            </svg>
          </a>
        </li>
      </ul>
      <div className="nav__overlay" id="menu" hidden={!open} onKeyDown={event => { if (event.key === 'Escape') closeMenu(); }}>
        <div className="nav__overlay-head">
          <span className="nav__logo">SENTI</span>
          {" "}
          <button className="m-icon-btn nav__close" type="button" aria-label="Close the menu" ref={closeButton} onClick={closeMenu}>
            {" "}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5.5 5.5l13 13M18.5 5.5l-13 13" />
            </svg>
            {" "}
          </button>
        </div>
        <nav aria-label="Menu">
          <ul className="nav__overlay-list" data-8b-items=":scope > li">
            {LINKS.map(link => (
              <li key={link.href}>
                <a href={link.href} onClick={leaveMenu}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="m-text-5 nav__overlay-foot">Call: <a data-8b-placeholder="phone" className="m-link" href="tel:+15550000000">+1 555 000 0000</a></p>
      </div>
    </header>
  );
}
