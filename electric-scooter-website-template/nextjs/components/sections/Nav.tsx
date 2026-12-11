'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';

/** navigation: fixed top bar: menu button, four section links, wordmark, Test ride, phone and Order buttons; hides on scroll down; full-screen menu overlay */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hiddenBar, setHiddenBar] = useState(false);
  const openRef = useRef(false);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const focusBack = useRef<'close' | 'open' | null>(null);
  openRef.current = open;

  // Hide the bar on scroll down, show it on scroll up; not while the menu is open.
  useEffect(() => {
    let last = window.scrollY, travel = 0;
    const onScroll = () => {
      const y = window.scrollY, d = y - last;
      last = y;
      setScrolled(y > 8);
      if (openRef.current || d === 0) return;
      if (d > 0) {
        travel = Math.max(0, travel) + d;
        if (travel > 48 && y > 140) setHiddenBar(true);
      } else {
        travel = Math.min(0, travel) + d;
        if (travel < -24 || y < 140) setHiddenBar(false);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Focus moves after the menu has rendered open or closed.
  useEffect(() => {
    if (focusBack.current === 'close') closeButton.current?.focus();
    else if (focusBack.current === 'open') openButton.current?.focus();
    focusBack.current = null;
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') shut();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const show = () => {
    setOpen(true);
    window.motionKit?.wheel?.stop();
    focusBack.current = 'close';
  };
  const shut = (focus = true) => {
    setOpen(false);
    window.motionKit?.wheel?.start();
    focusBack.current = focus ? 'open' : null;
  };
  const onMenuClick = (event: MouseEvent<HTMLElement>) => {
    const link = (event.target as Element).closest('a[href^="#"]');
    if (!link) return;
    const target = document.querySelector(link.getAttribute('href') || '');
    if (!target) return;
    event.preventDefault();
    shut(false);
    target.scrollIntoView();
  };

  const barClass = [scrolled && 'is-scrolled', hiddenBar && 'is-hidden'].filter(Boolean).join(' ');
  return (
    <header id="nav" data-8b-section="navigation" className={barClass || undefined}>
      <div className="nav__bar">
        <div className="nav__left">
          <button className="m-icon-btn nav__menu" type="button" aria-expanded={open} aria-controls="menu" aria-label="Open menu" ref={openButton} onClick={show}>
            <span className="m-icon-btn__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M5 9h14M5 15h9" />
              </svg>
            </span>
            <span className="m-icon-btn__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M5 9h14M5 15h9" />
              </svg>
            </span>
          </button>
          {" "}
          <nav className="nav__links" aria-label="Main">
            <a className="m-link m-text-4 nav__link" href="#lineup">Models</a>
            {" "}
            <a className="m-link m-text-4 nav__link" href="#paint">Paint</a>
            {" "}
            <a className="m-link m-text-4 nav__link" href="#service">Service</a>
            {" "}
            <a className="m-link m-text-4 nav__link" href="#ownership">Ownership</a>
          </nav>
        </div>
        {" "}
        <a className="nav__logo" href="#opening" aria-label="Hush. electric mopeds, back to the top">
          <svg className="nav__mark" viewBox="0 0 30 30" aria-hidden="true">
            <path fill="currentColor" d="M7 0H23A7 7 0 0 1 30 7V23A7 7 0 0 1 23 30H17A4 4 0 0 1 13 26V21A4 4 0 0 0 9 17H4A4 4 0 0 1 0 13V7A7 7 0 0 1 7 0Z" />
          </svg>
          <span className="nav__word">Hush.</span>
        </a>
        {" "}
        <div className="nav__right">
          <a className="m-btn-2 nav__ride" href="#contact">
            <span className="m-btn-2__label">Test ride</span>
          </a>
          {" "}
          <a data-8b-placeholder="phone" className="m-icon-btn nav__call" href="tel:+442000000000" aria-label="Call Hush on 020 0000 0000">
            <span className="m-icon-btn__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
                <path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2Z" />
              </svg>
            </span>
            <span className="m-icon-btn__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
                <path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2Z" />
              </svg>
            </span>
          </a>
          {" "}
          <a className="m-btn-2 nav__order" href="#ownership">
            <span className="m-btn-2__label">Order</span>
            <span className="m-btn-2__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
                <path d="M5 8h14l-1 12H6L5 8Z" />
                <path d="M9 8V6a3 3 0 0 1 6 0v2" />
              </svg>
            </span>
          </a>
        </div>
      </div>
      <div className="menu" id="menu" hidden={!open} onClick={onMenuClick}>
        <div className="menu__top">
          <span className="nav__word">Hush.</span>
          {" "}
          <button className="m-icon-btn menu__close" type="button" aria-label="Close menu" ref={closeButton} onClick={() => shut()}>
            <span className="m-icon-btn__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </span>
            <span className="m-icon-btn__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </span>
          </button>
        </div>
        <nav className="menu__list" aria-label="All sections">
          <a href="#lineup">Models</a>
          {" "}
          <a href="#battery">Battery</a>
          {" "}
          <a href="#paint">Paint</a>
          {" "}
          <a href="#details">Details</a>
          {" "}
          <a href="#ownership">Ownership</a>
          {" "}
          <a href="#service">Service</a>
          {" "}
          <a href="#contact">Test ride</a>
        </nav>
        <div className="menu__foot m-text-6">
          <a data-8b-placeholder="phone" className="m-link" href="tel:+442000000000">020 0000 0000</a>
          {" "}
          <a data-8b-placeholder="email" className="m-link" href="mailto:ride@hush.example">ride@hush.example</a>
          {" "}
          <span>1 Example Street, London E8</span>
        </div>
      </div>
    </header>
  );
}
