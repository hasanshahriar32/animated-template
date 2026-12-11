'use client';

import { useEffect, useRef, useState } from 'react';

const BAR_LINKS = [
  { href: '#tonight', label: 'Tonight' },
  { href: '#week', label: 'The week' },
  { href: '#openmic', label: 'Open mic' },
  { href: '#bar', label: 'The bar' },
  { href: '#visit', label: 'Visit' }
];

const MENU_LINKS = [
  { href: '#tonight', label: 'Tonight' },
  { href: '#week', label: 'The week' },
  { href: '#room', label: 'The room' },
  { href: '#rules', label: 'House rules' },
  { href: '#openmic', label: 'Open mic' },
  { href: '#alumni', label: 'Alumni' },
  { href: '#bar', label: 'The bar' },
  { href: '#hire', label: 'Hire the arch' },
  { href: '#faq', label: 'Questions' },
  { href: '#visit', label: 'Visit' }
];

function Burger() {
  return (
    <span className="m-iconbtn__icon" aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
  );
}

/** navigation: fixed top bar that hides on scroll down, and the full-screen menu overlay */
export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  // Hide the bar while scrolling down, show it again after scrolling up a little.
  useEffect(() => {
    let lastY = window.scrollY, travel = 0, dir = 0;
    const onScroll = () => {
      const y = window.scrollY, step = y - lastY;
      lastY = y;
      if (y < 120) { setHidden(false); travel = 0; return; }
      const now = Math.sign(step);
      if (!now) return;
      if (now !== dir) { dir = now; travel = 0; }
      travel += Math.abs(step);
      if (travel > 28) setHidden(dir > 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // The open menu locks the page scroll.
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    return () => { document.documentElement.style.overflow = ''; };
  }, [open]);

  const show = () => {
    setOpen(true);
    window.motionKit?.wheel?.stop();
    // The menu is still hidden in this render: focus once it is shown.
    requestAnimationFrame(() => closeButton.current?.focus());
  };
  const hide = (focus: boolean) => {
    setOpen(false);
    window.motionKit?.wheel?.start();
    if (focus) openButton.current?.focus();
  };

  return (
    <header id="nav" data-8b-section="navigation" data-hidden={hidden ? '' : undefined}>
      <nav className="nav__bar" aria-label="Main">
        <a className="nav__logo" href="#opening" aria-label="Snort comedy club, back to the top">Snort<sup aria-hidden="true">18+</sup></a>
        {" "}
        <ul className="nav__links" data-8b-items=":scope > li">
          {BAR_LINKS.map(link => (
            <li key={link.href}>
              <a className="m-link-2" href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
        {" "}
        <button className="m-iconbtn nav__menu" type="button" aria-expanded={open} aria-controls="menu" ref={openButton} onClick={show}>
          <span className="m-iconbtn__label">Menu</span>
          <Burger />
        </button>
      </nav>
      <div className="menu" id="menu" hidden={!open} role="dialog" aria-modal="true" aria-label="Menu" onKeyDown={event => { if (event.key === 'Escape') hide(true); }}>
        <div className="menu__top">
          <span className="menu__brand">Snort</span>
          {" "}
          <button className="m-iconbtn menu__close" type="button" ref={closeButton} onClick={() => hide(true)}>
            <span className="m-iconbtn__label">Close</span>
            <Burger />
          </button>
        </div>
        <ul className="menu__list" data-8b-items=":scope > li">
          {MENU_LINKS.map(link => (
            <li key={link.href}>
              <a className="m-text-4" href={link.href} onClick={() => hide(false)}>{link.label}</a>
            </li>
          ))}
        </ul>
        <div className="menu__foot">
          <p className="m-text-3">Box office <a data-8b-placeholder="phone" href="tel:+441130000000">0113 000 0000</a></p>
          {" "}
          <a className="m-btn-2" href="#week" onClick={() => hide(false)}>
            <span className="m-btn__label">Book tickets</span>
          </a>
        </div>
      </div>
    </header>
  );
}
