'use client';

import { useEffect, useRef, useState } from 'react';

/** navigation: four links, a wordmark with a round mark, the phone, a Book a free call button and a Menu button; a menu overlay with five links. The bar hides when scrolling down and returns when scrolling up. */
export default function NavHeader() {
  const [open, setOpen] = useState(false);
  const [hiddenBar, setHiddenBar] = useState(false);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const first = useRef(true);

  // Hide on scroll down, show on scroll up (or near the top).
  useEffect(() => {
    let last = window.scrollY, travel = 0;
    const onScroll = () => {
      const y = window.scrollY, delta = y - last;
      last = y;
      if (y < 120) { setHiddenBar(false); travel = 0; return; }
      if (delta === 0) return;
      if (Math.sign(delta) !== Math.sign(travel)) travel = 0;
      travel += delta;
      if (travel > 40) setHiddenBar(true);
      else if (travel < -40) setHiddenBar(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // The menu covers the page: stop the smooth wheel scrolling under it and move focus into it.
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (open) { window.motionKit?.wheel?.stop(); closeButton.current?.focus(); }
    else window.motionKit?.wheel?.start();
  }, [open]);

  // While open, Escape closes the menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); openButton.current?.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header id="navigation" className={hiddenBar ? 'nav is-hidden' : 'nav'} data-8b-section="navigation">
      <div className="nav__bar">
        <nav className="nav__links" aria-label="Main">
          <a className="m-link" href="#method">How it works</a>
          {" "}
          <a className="m-link" href="#advisers">Advisers</a>
          {" "}
          <a className="m-link" href="#stories">Stories</a>
          {" "}
          <a className="m-link" href="#faq">FAQ</a>
        </nav>
        {" "}
        <a className="nav__logo" href="#opening" aria-label="Keylight Mortgages, back to the top">
          <span className="nav__mark" aria-hidden="true" />
          <span className="nav__word">keylight</span>
        </a>
        {" "}
        <div className="nav__actions">
          <a data-8b-placeholder="phone" className="nav__tel m-link" href="tel:+441130000000">0113 000 0000</a>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Book a free call</span>
          </a>
          {" "}
          <button className="m-iconbtn nav__menu" type="button" aria-expanded={open} aria-controls="menu" ref={openButton} onClick={() => setOpen(true)}>
            <span className="visually-hidden">Open menu</span>
            <span className="m-iconbtn__icon" aria-hidden="true" />
          </button>
        </div>
      </div>
      <div id="menu" className="menu" hidden={!open} onClick={event => { if ((event.target as Element).closest('a')) setOpen(false); }}>
        <div className="menu__top">
          <span className="nav__logo">
            <span className="nav__mark" aria-hidden="true" />
            <span className="nav__word">keylight</span>
          </span>
          {" "}
          <button className="m-iconbtn menu__close" type="button" ref={closeButton} onClick={() => { setOpen(false); openButton.current?.focus(); }}>
            <span className="visually-hidden">Close menu</span>
            <span className="m-iconbtn__icon" aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Menu">
          <ul className="menu__list" role="list">
            <li>
              <a className="m-link" href="#method">How it works</a>
            </li>
            <li>
              <a className="m-link" href="#included">What's included</a>
            </li>
            <li>
              <a className="m-link" href="#advisers">Advisers</a>
            </li>
            <li>
              <a className="m-link" href="#stories">Stories</a>
            </li>
            <li>
              <a className="m-link" href="#faq">FAQ</a>
            </li>
          </ul>
        </nav>
        <div className="menu__foot">
          <a data-8b-placeholder="phone" className="m-link" href="tel:+441130000000">0113 000 0000</a>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Book a free call</span>
          </a>
        </div>
      </div>
    </header>
  );
}
