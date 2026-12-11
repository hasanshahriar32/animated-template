'use client';

import { Fragment, useEffect, useRef, useState } from 'react';

const MENU_LINKS = [
  { href: '#styles', label: 'Styles' },
  { href: '#first-class', label: 'First class' },
  { href: '#timetable', label: 'Timetable' },
  { href: '#teachers', label: 'Teachers' },
  { href: '#pricing', label: 'Prices' },
  { href: '#faq', label: 'Questions' }
];

/** navigation: fixed top bar: wordmark, four section links, Timetable link, Free first class button, menu button; full-screen menu overlay */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  // Solid background after a few pixels, bar hides when scrolling down and returns when scrolling up.
  useEffect(() => {
    let last = window.scrollY, travel = 0;
    const onScroll = () => {
      const y = window.scrollY, delta = y - last;
      last = y;
      setSolid(y > 8);
      if (Math.sign(delta) !== Math.sign(travel)) travel = 0;
      travel += delta;
      if (y < 120) setHidden(false);
      else if (travel > 24) setHidden(true);
      else if (travel < -24) setHidden(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Opening the menu moves focus to its close button.
  useEffect(() => {
    if (open) closeButton.current?.focus();
  }, [open]);

  // Escape closes the open menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  function show() {
    setOpen(true);
    window.motionKit?.wheel?.stop();
  }
  function close() {
    setOpen(false);
    window.motionKit?.wheel?.start();
    openButton.current?.focus();
  }
  function closeFromLink() {
    setOpen(false);
    window.motionKit?.wheel?.start();
  }

  // The original script leaves an empty class attribute behind once a class was removed: keep that.
  const classed = useRef(false);
  const joined = [solid ? 'is-solid' : '', hidden ? 'is-hidden' : ''].filter(Boolean).join(' ');
  if (joined) classed.current = true;
  const className = joined || (classed.current ? '' : undefined);

  return (
    <header id="navigation" data-8b-section="navigation" className={className} onFocus={() => setHidden(false)}>
      <div className="nav__bar wrap">
        <a className="nav__brand" href="#opening" aria-label="Twirl, back to the top">Twirl</a>
        {" "}
        <nav className="nav__links" aria-label="Main">
          <a className="nav__link m-text-3" href="#styles">Styles</a>
          {" "}
          <a className="nav__link m-text-3" href="#first-class">First class</a>
          {" "}
          <a className="nav__link m-text-3" href="#teachers">Teachers</a>
          {" "}
          <a className="nav__link m-text-3" href="#pricing">Prices</a>
        </nav>
        <div className="nav__end">
          <a className="nav__link nav__login m-text-3" href="#timetable">Timetable</a>
          {" "}
          <a className="m-btn nav__btn" href="#contact">
            <span className="m-btn__label">Free first class</span>
          </a>
          {" "}
          <button className="m-icon-btn nav__menu" type="button" aria-expanded={open} aria-controls="menu" aria-label="Open the menu" ref={openButton} onClick={show}>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <rect x="2" y="5" width="16" height="2" />
              <rect x="2" y="13" width="16" height="2" />
            </svg>
          </button>
        </div>
      </div>
      <div id="menu" className="menu" hidden={!open} onClick={event => { if ((event.target as HTMLElement).closest('a')) closeFromLink(); }}>
        <div className="menu__top">
          <span className="nav__brand">Twirl</span>
          {" "}
          <button className="m-icon-btn menu__close" type="button" aria-label="Close the menu" ref={closeButton} onClick={close}>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M4.2 2.8 10 8.6l5.8-5.8 1.4 1.4L11.4 10l5.8 5.8-1.4 1.4L10 11.4l-5.8 5.8-1.4-1.4L8.6 10 2.8 4.2z" />
            </svg>
          </button>
        </div>
        <nav className="menu__list" aria-label="Menu">
          {MENU_LINKS.map((link, i) => (
            <Fragment key={link.href}>
              {i > 0 ? " " : null}
              <a className="m-text-2" href={link.href}>{link.label}</a>
            </Fragment>
          ))}
        </nav>
        <div className="menu__foot">
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Book a free first class</span>
          </a>
          {" "}
          <p className="m-text-6">Unit 1, Example Mills, Leeds LS9</p>
        </div>
      </div>
    </header>
  );
}
