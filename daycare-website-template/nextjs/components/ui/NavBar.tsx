'use client';

import { useEffect, useRef, useState } from 'react';

const LINKS = [
  { href: '#rooms', label: 'Rooms' },
  { href: '#settling', label: 'Settling in' },
  { href: '#fees', label: 'Fees' },
  { href: '#visit', label: 'Visit' }
];

const CTA_ICON = (
  <span className="m-btn-2__icon" aria-hidden="true">
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="5" width="16" height="15" rx="4" />
      <path d="M8 3v4M16 3v4M4 10h16" />
    </svg>
  </span>
);

/** navigation: top bar with the brand, four links, a Book a visit button and a menu button; full-screen menu */
export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [floating, setFloating] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);
  const openRef = useRef(false);
  const hadClass = useRef(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);

  const setMenu = (state: boolean) => {
    openRef.current = state;
    setOpen(state);
    if (state) {
      window.motionKit?.wheel?.stop();
      document.documentElement.style.overflow = 'hidden';
    } else {
      window.motionKit?.wheel?.start();
      document.documentElement.style.overflow = '';
    }
  };

  // Focus moves into the menu once it is shown.
  useEffect(() => {
    if (open) close.current?.focus();
  }, [open]);

  useEffect(() => {
    let lastY = window.scrollY, travel = 0;
    const onScroll = () => {
      const y = window.scrollY, delta = y - lastY;
      lastY = y;
      setFloating(y > 40);
      if (openRef.current || !delta) return;
      if (Math.sign(delta) !== Math.sign(travel)) travel = 0;
      travel += delta;
      if (y < 160) setHidden(false);
      else if (travel > 24) setHidden(true);
      else if (travel < -24) setHidden(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && openRef.current) { setMenu(false); toggle.current?.focus(); }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('keydown', onKey);

    let observer: IntersectionObserver | undefined;
    const targets = LINKS.map(link => document.querySelector(link.href)).filter((el): el is Element => Boolean(el));
    if ('IntersectionObserver' in window && targets.length) {
      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setCurrent('#' + entry.target.id);
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      targets.forEach(target => observer?.observe(target));
    }
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('keydown', onKey);
      observer?.disconnect();
    };
  }, []);

  const classes = [floating && 'is-floating', hidden && 'is-hidden'].filter(Boolean).join(' ');

  // The original toggles classes on an element that starts without a class attribute: once one was set, an empty attribute stays.
  if (classes) hadClass.current = true;

  return (
    <header id="navigation" data-8b-section="navigation" className={classes || (hadClass.current ? '' : undefined)} onFocus={() => setHidden(false)}>
      <div className="nav__bar">
        <a className="nav__brand" href="#rooms" aria-label="Mallow House, back to the top">
          {" "}
          <span className="nav__mark" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
          {" "}
          <span className="nav__word">Mallow House</span>
          {" "}
        </a>
        {" "}
        <nav className="nav__links" aria-label="Main">
          <ul data-8b-items=":scope > li">
            {LINKS.map(link => (
              <li key={link.href}>
                <a className="nav__link m-text-7" href={link.href} aria-current={current === null ? undefined : current === link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        {" "}
        <a className="m-btn-2 nav__cta" href="#visit">
          {CTA_ICON}
          <span className="m-btn-2__label">Book a visit</span>
        </a>
        {" "}
        <button className="m-iconbtn nav__menu" type="button" aria-expanded={open} aria-controls="menu" aria-label="Open the menu" ref={toggle} onClick={() => setMenu(true)}>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
            <path d="M5 9h14M5 15h14" />
          </svg>
        </button>
      </div>
      <div id="menu" className="menu" hidden={!open} onClick={event => { if ((event.target as Element).closest('a')) setMenu(false); }}>
        <div className="menu__top">
          <span className="nav__word">Mallow House</span>
          {" "}
          <button className="m-iconbtn menu__close" type="button" aria-label="Close the menu" ref={close} onClick={() => { setMenu(false); toggle.current?.focus(); }}>
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <ul className="menu__links" data-8b-items=":scope > li">
          {LINKS.map(link => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
        {" "}
        <a className="m-btn-2" href="#visit">
          {CTA_ICON}
          <span className="m-btn-2__label">Book a visit</span>
        </a>
      </div>
    </header>
  );
}
