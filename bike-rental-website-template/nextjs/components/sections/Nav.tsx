'use client';

import { useEffect, useRef, useState } from 'react';

/** navigation: round starburst logo, eight links in two columns and a menu button that opens a full-screen overlay */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [barHidden, setBarHidden] = useState(false);
  const openRef = useRef(false);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  // Hide the bar when scrolling down, show it when scrolling up; never while the menu is open.
  useEffect(() => {
    let last = window.scrollY, travel = 0;
    const onScroll = () => {
      const y = window.scrollY, delta = y - last;
      last = y;
      if (openRef.current) return;
      if (Math.sign(delta) !== Math.sign(travel)) travel = 0;
      travel += delta;
      if (y < 120 || travel < -24) setBarHidden(false);
      else if (travel > 48) setBarHidden(true);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Opening: show the bar, stop the smooth wheel, focus the close button (rendered visible by now).
  useEffect(() => {
    if (!open) return;
    window.motionKit?.wheel?.stop();
    closeButton.current?.focus();
  }, [open]);

  const show = () => { openRef.current = true; setBarHidden(false); setOpen(true); };
  const close = (focusOpen: boolean) => {
    openRef.current = false;
    setOpen(false);
    window.motionKit?.wheel?.start();
    if (focusOpen) openButton.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') close(true); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div id="nav" data-8b-section="navigation">
      <header className={barHidden ? 'nav__bar is-hidden' : 'nav__bar'}>
        <a className="nav__logo" href="#start" aria-label="Kickstand, back to the top">
          <svg viewBox="0 0 40 40" aria-hidden="true">
            <path d="M20 1 22.6 14.4 33.4 6.6 25.6 17.4 39 20 25.6 22.6 33.4 33.4 22.6 25.6 20 39 17.4 25.6 6.6 33.4 14.4 22.6 1 20 14.4 17.4 6.6 6.6 17.4 14.4Z" />
          </svg>
        </a>
        {" "}
        <nav className="nav__links" aria-label="Main">
          <ul className="nav__col">
            <li>
              <a className="m-link-2" href="#fleet">The bikes</a>
            </li>
            <li>
              <a className="m-link-2" href="#stands">Five stands</a>
            </li>
            <li>
              <a className="m-link-2" href="#routes">Routes</a>
            </li>
            <li>
              <a className="m-link-2" href="#rides">Saturday rides</a>
            </li>
          </ul>
          <ul className="nav__col">
            <li>
              <a className="m-link-2" href="#hire">How hire works</a>
            </li>
            <li>
              <a className="m-link-2" href="#prices">Prices</a>
            </li>
            <li>
              <a className="m-link-2" href="#faq">Questions</a>
            </li>
            <li>
              <a className="m-link-2" href="#contact">Book &amp; contact</a>
            </li>
          </ul>
        </nav>
        {" "}
        <button className="nav__menu" type="button" aria-expanded={open} aria-controls="menu" ref={openButton} onClick={show}>
          <span className="sr">Open the menu</span>
          <span className="nav__lines" aria-hidden="true" />
        </button>
      </header>
      <div className="menu on-dark" id="menu" hidden={!open} onClick={event => { if ((event.target as HTMLElement).closest('.menu__list a')) close(false); }}>
        <div className="menu__top">
          <span className="m-text-4">Menu</span>
          {" "}
          <button className="m-disc menu__close" type="button" aria-label="Close the menu" ref={closeButton} onClick={() => close(true)}>
            <span className="m-disc__face">
              <svg className="m-disc__arrow" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 6 18 18M18 8.5V18H8.5" />
              </svg>
            </span>
          </button>
        </div>
        <nav className="menu__list" aria-label="Menu">
          <a href="#fleet">
            <span className="m-text-3">The bikes</span>
          </a>
          {" "}
          <a href="#stands">
            <span className="m-text-3">Five stands</span>
          </a>
          {" "}
          <a href="#routes">
            <span className="m-text-3">Routes</span>
          </a>
          {" "}
          <a href="#hire">
            <span className="m-text-3">How hire works</span>
          </a>
          {" "}
          <a href="#rides">
            <span className="m-text-3">Saturday rides</span>
          </a>
          {" "}
          <a href="#prices">
            <span className="m-text-3">Prices</span>
          </a>
          {" "}
          <a href="#contact">
            <span className="m-text-3">Book a bike</span>
          </a>
        </nav>
        <p className="m-text-4">Open every day · 8:00–20:00</p>
      </div>
    </div>
  );
}
