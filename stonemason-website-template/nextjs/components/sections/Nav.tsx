'use client';

import { useEffect, useRef, useState } from 'react';

/** navigation: floating bar: mark and wordmark, a Menu button, a Book a site visit button and a Call the yard link; a full-screen menu of ten numbered links */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  // Where focus goes once the menu has re-rendered: the close button on open, the Menu button on close.
  const focusNext = useRef<'close' | 'toggle' | null>(null);

  const change = (state: boolean) => {
    focusNext.current = state ? 'close' : 'toggle';
    if (state) window.motionKit?.wheel?.stop(); else window.motionKit?.wheel?.start();
    setOpen(state);
  };

  useEffect(() => {
    const target = focusNext.current;
    focusNext.current = null;
    if (target === 'close') close.current?.focus();
    else if (target === 'toggle') toggle.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') change(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY, delta = y - last;
      if (Math.abs(delta) < 3) return;
      if (delta > 0 && y > 140) setHidden(true);
      else if (delta < 0) setHidden(false);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header id="navigation" data-8b-section="navigation" data-hidden={hidden ? '' : undefined} onFocus={() => setHidden(false)}>
      <nav className="nav-bar" aria-label="Main">
        <a className="nav-logo" href="#opening" aria-label="Bankermark, back to the top">
          {" "}
          <svg className="m-mark" viewBox="0 0 48 48" aria-hidden="true">
            <path d="M24 6V42M8 15L40 33M40 15L8 33" />
          </svg>
          {" "}
          <span className="nav-logo__name">Bankermark</span>
          {" "}
        </a>
        {" "}
        <div className="nav-pill">
          <button className="nav-menu m-text-4" type="button" aria-expanded={open} aria-controls="site-menu" ref={toggle} onClick={() => change(!open)}>
            {" "}
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M2 5H14M2 11H14" />
            </svg>
            {" "}
            <span>Menu</span>
            {" "}
          </button>
          {" "}
          <a className="nav-book m-text-4" href="#contact">
            <span className="nav-book__label">Book a site visit</span>
          </a>
        </div>
        {" "}
        <a data-8b-placeholder="phone" className="nav-call m-text-4" href="tel:+441249000000">
          {" "}
          <span className="m-icon-btn" aria-hidden="true">
            <svg className="m-icon-btn__icon" viewBox="0 0 24 24">
              <path d="M5 12H19M13 6L19 12L13 18" />
            </svg>
          </span>
          {" "}
          <span className="nav-call__label">Call the yard 01249 000 000</span>
          {" "}
        </a>
      </nav>
      <div className="nav-overlay" id="site-menu" hidden={!open} onClick={event => {
        if ((event.target as HTMLElement).closest('a')) { setOpen(false); window.motionKit?.wheel?.start(); }
      }}>
        <button className="m-icon-btn nav-overlay__close" type="button" aria-label="Close the menu" ref={close} onClick={() => change(false)}>
          <svg className="m-icon-btn__icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6L18 18M18 6L6 18" />
          </svg>
        </button>
        {" "}
        <ul className="nav-overlay__list" data-8b-items=":scope > li">
          <li>
            <a href="#trades"><span className="m-text-4">01</span>Three trades</a>
          </li>
          <li>
            <a href="#stones"><span className="m-text-4">02</span>Our stones</a>
          </li>
          <li>
            <a href="#banker"><span className="m-text-4">03</span>How a stone is made</a>
          </li>
          <li>
            <a href="#masons"><span className="m-text-4">04</span>The masons</a>
          </li>
          <li>
            <a href="#work"><span className="m-text-4">05</span>Recent work</a>
          </li>
          <li>
            <a href="#lettering"><span className="m-text-4">06</span>Letter cutting</a>
          </li>
          <li>
            <a href="#lime"><span className="m-text-4">07</span>Lime mortar</a>
          </li>
          <li>
            <a href="#reviews"><span className="m-text-4">08</span>Clients</a>
          </li>
          <li>
            <a href="#faq"><span className="m-text-4">09</span>Questions</a>
          </li>
          <li>
            <a href="#contact"><span className="m-text-4">10</span>Contact the yard</a>
          </li>
        </ul>
      </div>
    </header>
  );
}
