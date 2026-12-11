'use client';

import { useEffect, useRef, useState } from 'react';

const MENU_LINKS = [
  { href: '#course', label: 'Course' },
  { href: '#mentors', label: 'Mentors' },
  { href: '#projects', label: 'Projects' },
  { href: '#fees', label: 'Fees' },
  { href: '#faq', label: 'Questions' }
];

const BAR_LINKS = MENU_LINKS.slice(0, 4);

/** navigation: the header turns solid after 24 px of scroll and hides while scrolling down; full-screen menu */
export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const previous = useRef(false);
  const focusBack = useRef(false);

  useEffect(() => {
    let last = window.scrollY, travel = 0;
    const onScroll = () => {
      const y = window.scrollY, delta = y - last;
      last = y;
      setSolid(y > 24);
      if (Math.sign(delta) !== Math.sign(travel)) travel = 0;
      travel += delta;
      if (y < 120 || travel < -6) setHidden(false);
      else if (travel > 6) setHidden(true);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (open === previous.current) return;
    previous.current = open;
    if (open) {
      window.motionKit?.wheel?.stop();
      closeButton.current?.focus();
    } else {
      window.motionKit?.wheel?.start();
      if (focusBack.current) openButton.current?.focus();
    }
  }, [open]);

  const close = (focus: boolean) => {
    focusBack.current = focus;
    setOpen(false);
  };

  // Like classList: once a class has been set, the attribute stays (empty) after the classes are removed.
  const classed = useRef(false);
  const names = [solid ? 'is-solid' : '', hidden ? 'is-hidden' : ''].filter(Boolean).join(' ');
  if (names) classed.current = true;
  const className = names || (classed.current ? '' : undefined);

  return (
    <header id="nav" data-8b-section="navigation" className={className} onFocus={() => setHidden(false)}>
      <div className="wrap nav__bar">
        <a className="nav__logo" href="#hero" aria-label="Refactor, back to the top">
          {" "}
          <span className="m-glyph" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
            <i />
          </span>
          {" "}
          <span className="nav__word" aria-hidden="true">refactor</span>
          {" "}
        </a>
        {" "}
        <nav aria-label="Main">
          <ul className="nav__links" data-8b-items=":scope > li">
            {BAR_LINKS.map(link => (
              <li key={link.href}>
                <a className="m-link nav__link" href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        {" "}
        <a className="m-btn nav__cta" href="#contact">
          <span className="m-btn__label">Apply now</span>
        </a>
        {" "}
        <button className="nav__menu" type="button" aria-expanded={open} aria-controls="menu" ref={openButton} onClick={() => { focusBack.current = false; setOpen(true); }}>Menu</button>
      </div>
      <div id="menu" className="menu" hidden={!open} role="dialog" aria-modal="true" aria-label="Menu" onKeyDown={event => { if (event.key === 'Escape') close(true); }}>
        <div className="menu__top">
          <span className="m-text-4">Refactor</span>
          {" "}
          <button className="menu__close" type="button" ref={closeButton} onClick={() => close(true)}>Close</button>
        </div>
        <ul className="menu__links" data-8b-items=":scope > li">
          {MENU_LINKS.map(link => (
            <li key={link.href}>
              <a href={link.href} onClick={() => close(false)}>{link.label}</a>
            </li>
          ))}
        </ul>
        {" "}
        <a className="m-btn-2 menu__cta" href="#contact">
          <span className="m-btn-2__label">Apply now</span>
        </a>
      </div>
    </header>
  );
}
