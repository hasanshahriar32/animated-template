'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';

const LINKS = [
  { href: '#house', label: 'The house' },
  { href: '#rooms', label: 'Rooms' },
  { href: '#hours', label: 'A day here' },
  { href: '#table', label: 'The table' },
  { href: '#sea', label: 'From the mole' },
  { href: '#harbour', label: 'The harbour' },
  { href: '#faq', label: 'Questions' },
  { href: '#contact', label: 'Write to us' }
];

/** navigation: fixed bar with a Menu button, the wordmark and a Book a room button; full-screen menu with eight links, address, phone and email */
export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const focusFirst = useRef(false);

  // After the menu opens, move focus to its first link.
  useEffect(() => {
    if (open && focusFirst.current) menu.current?.querySelector('a')?.focus();
    focusFirst.current = false;
  }, [open]);

  // The bar hides while scrolling down and returns on scrolling up.
  useEffect(() => {
    let last = window.scrollY, travel = 0;
    const onScroll = () => {
      const y = window.scrollY, delta = y - last;
      last = y;
      if (!delta) return;
      travel = Math.sign(delta) === Math.sign(travel) ? travel + delta : delta;
      if (y < 80 || travel < -24) setHidden(false);
      else if (travel > 24) setHidden(true);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openMenu = () => {
    focusFirst.current = true;
    setOpen(true);
    window.motionKit?.wheel?.stop();
  };
  const shut = (returnFocus = true) => {
    setOpen(false);
    window.motionKit?.wheel?.start();
    if (returnFocus) toggle.current?.focus();
  };
  const onLink = (event: MouseEvent<HTMLAnchorElement>) => {
    const href = event.currentTarget.getAttribute('href');
    const target = href ? document.querySelector(href) : null;
    if (!target) return;
    event.preventDefault();
    event.stopPropagation();
    shut(false);
    const lenis = (window as unknown as { lenis?: { scrollTo(target: Element): void } }).lenis;
    if (lenis) lenis.scrollTo(target); else target.scrollIntoView();
  };

  return (
    <header id="navigation" className="nav" data-8b-section="navigation" data-hidden={hidden ? '' : undefined}>
      <div className="nav__bar">
        <button className="m-btn nav__menu" type="button" aria-expanded={open} aria-controls="menu" ref={toggle} onClick={() => (open ? shut() : openMenu())}>
          <span className="m-btn__label">Menu</span>
        </button>
        {" "}
        <a className="nav__logo" href="#opening" aria-label="Hotel Ostro, back to the top">
          <span className="nav__logo-word">Ostro</span>
        </a>
        {" "}
        <a className="m-btn nav__book" href="#contact">
          <span className="m-btn__label">Book a room</span>
        </a>
      </div>
      <div className="menu" id="menu" hidden={!open} ref={menu} onKeyDown={event => { if (event.key === 'Escape') shut(); }}>
        <div className="menu__head">
          <p className="m-text-4">Hotel Ostro · Marina di Serra</p>
          {" "}
          <button className="m-icon-btn menu__close" type="button" aria-label="Close the menu" onClick={() => shut()}>
            <span className="m-icon-btn__bar" />
            <span className="m-icon-btn__bar" />
          </button>
        </div>
        <nav aria-label="Main">
          <ul className="menu__list" data-8b-items=":scope > li">
            {LINKS.map(link => (
              <li key={link.href}>
                <a className="m-text-2 m-link menu__link" href={link.href} onClick={onLink}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="menu__foot m-text-4">
          <span>Example Mole 1, Marina di Serra</span>
          <a data-8b-placeholder="phone" className="m-link" href="tel:+390830000000">+39 0833 000 000</a>
          <a data-8b-placeholder="email" className="m-link" href="mailto:stay@ostro.example">stay@ostro.example</a>
        </p>
      </div>
    </header>
  );
}
