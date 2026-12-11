'use client';

import { useEffect, useRef, useState } from 'react';

/** navigation: fixed bar: wordmark, five links, two icon buttons, Sign up button; phone menu overlay with phone and email */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  // Hide on scroll down, show on scroll up, mark once the page has moved.
  useEffect(() => {
    let lastY = window.scrollY, travel = 0;
    const onScroll = () => {
      const y = window.scrollY, dy = y - lastY;
      lastY = y;
      setScrolled(y > 24);
      if (y < 120) { travel = 0; setHidden(false); return; }
      travel = (Math.sign(dy) === Math.sign(travel)) ? travel + dy : dy;
      if (travel > 10) setHidden(true);
      else if (travel < -6) setHidden(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // The menu covers the page: stop the smooth wheel under it and move focus into it.
  useEffect(() => {
    if (open === wasOpen.current) return;
    wasOpen.current = open;
    if (open) { window.motionKit?.wheel?.stop(); closeButton.current?.focus(); }
    else window.motionKit?.wheel?.start();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); openButton.current?.focus(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header id="site-nav" data-8b-section="navigation" data-scrolled={scrolled ? '' : undefined} data-hidden={hidden ? '' : undefined}>
      <div className="wrap nav__bar">
        <a className="nav__brand" href="#opening">Spare Hour</a>
        {" "}
        <nav aria-label="Main">
          <ul className="nav__links" data-8b-items=":scope > li">
            <li>
              <a className="m-link-2" href="#hours">Open hours</a>
            </li>
            <li>
              <a className="m-link-2" href="#causes">Causes</a>
            </li>
            <li>
              <a className="m-link-2" href="#groups">For groups</a>
            </li>
            <li>
              <a className="m-link-2" href="#give">Give</a>
            </li>
            <li>
              <a className="m-link-2" href="#faq">Questions</a>
            </li>
          </ul>
        </nav>
        <div className="nav__tools">
          <a className="m-icon nav__search" href="#hours" aria-label="Search this week's open hours">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m15.5 15.5 5 5" />
            </svg>
          </a>
          {" "}
          <a className="m-icon" href="#give" aria-label="Give to Spare Hour">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 20s-7.5-4.6-7.5-10.1A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20Z" />
            </svg>
          </a>
          {" "}
          <a className="m-btn-2" href="#contact">
            <span className="m-btn-2__label">Sign up</span>
          </a>
          {" "}
          <button className="m-icon nav__menu" type="button" aria-expanded={open} aria-controls="menu" aria-label="Open the menu" ref={openButton} onClick={() => setOpen(true)}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 8h16M4 16h16" />
            </svg>
          </button>
        </div>
      </div>
      <div className="menu" id="menu" hidden={!open} onClick={event => { if ((event.target as HTMLElement).closest('a')) setOpen(false); }}>
        <div className="menu__top">
          <a className="nav__brand" href="#opening">Spare Hour</a>
          {" "}
          <button className="m-icon menu__close" type="button" aria-label="Close the menu" ref={closeButton} onClick={() => { setOpen(false); openButton.current?.focus(); }}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        <ul className="menu__links" data-8b-items=":scope > li">
          <li>
            <a href="#hours">Open hours</a>
          </li>
          <li>
            <a href="#causes">Causes</a>
          </li>
          <li>
            <a href="#groups">For groups</a>
          </li>
          <li>
            <a href="#give">Give</a>
          </li>
          <li>
            <a href="#faq">Questions</a>
          </li>
          <li>
            <a href="#contact">Sign up</a>
          </li>
        </ul>
        <div className="menu__foot m-text">
          <a data-8b-placeholder="phone" className="m-link" href="tel:+441410000000">0141 000 0000</a>
          {" "}
          <a data-8b-placeholder="email" className="m-link" href="mailto:hello@sparehour.example">hello@sparehour.example</a>
        </div>
      </div>
    </header>
  );
}
