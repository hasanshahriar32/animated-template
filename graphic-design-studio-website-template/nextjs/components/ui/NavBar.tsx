'use client';

import { Fragment, useEffect, useRef, useState } from 'react';

const OVERLAY_LINKS = [
  { href: '#work', label: 'work' },
  { href: '#method', label: 'method' },
  { href: '#make', label: 'what we make' },
  { href: '#process', label: 'process' },
  { href: '#print-room', label: 'print room' },
  { href: '#studio', label: 'studio' },
  { href: '#contact', label: 'contact' }
];

/** navigation: fixed top bar: wordmark, a turning arrows mark, four section links and a Start a project button; hides on scroll down; phone menu overlay of seven links */
export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [hiddenBar, setHiddenBar] = useState(false);
  // classList.remove leaves an empty class attribute behind in the original: keep it the same.
  const wasHidden = useRef(false);
  if (hiddenBar) wasHidden.current = true;
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const openRef = useRef(false);

  // Hide the bar on scroll down, show it again on scroll up.
  useEffect(() => {
    let lastY = window.scrollY, travel = 0;
    const onScroll = () => {
      const y = window.scrollY, delta = y - lastY;
      lastY = y;
      if (y < 80) { travel = 0; setHiddenBar(false); return; }
      if (delta > 0) {
        travel = travel > 0 ? travel + delta : delta;
        if (travel > 60) setHiddenBar(true);
      } else if (delta < 0) {
        travel = travel < 0 ? travel + delta : delta;
        if (travel < -6) setHiddenBar(false);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const show = () => {
    openRef.current = true;
    setOpen(true);
    window.motionKit?.wheel?.stop();
  };

  // The overlay is hidden until React commits: move focus into it afterwards.
  useEffect(() => {
    if (open) closeButton.current?.focus();
  }, [open]);
  const hide = (focusOpen: boolean) => {
    openRef.current = false;
    setOpen(false);
    window.motionKit?.wheel?.start();
    if (focusOpen) openButton.current?.focus();
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && openRef.current) hide(true);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header id="nav" data-8b-section="navigation" data-loop="" className={hiddenBar ? 'is-hidden' : wasHidden.current ? '': undefined}>
      <a className="nav__logo" href="#opening" aria-label="Misprint, to the top of the page">misprint</a>
      {" "}
      <a className="m-iconbtn nav__mark" href="#opening" aria-label="Back to the top">
        {" "}
        <svg className="m-iconbtn__icon" viewBox="0 0 40 20" aria-hidden="true" focusable="false">
          <path d="M15 6.2A6.4 6.4 0 1 0 16.4 11" />
          <path d="M11.6 3.4l3.4 2.8-3.3 2.9" />
          <path d="M25 6.2A6.4 6.4 0 1 1 23.6 11" />
          <path d="M28.4 3.4L25 6.2l3.3 2.9" />
        </svg>
        {" "}
      </a>
      {" "}
      <nav className="nav__links" aria-label="Main">
        <a className="m-link" href="#work">work</a>
        {" "}
        <a className="m-link" href="#method">method</a>
        {" "}
        <a className="m-link" href="#print-room">print room</a>
        {" "}
        <a className="m-link" href="#studio">studio</a>
        {" "}
        <a className="m-btn" href="#contact">
          <span className="m-btn__label">start a project</span>
        </a>
      </nav>
      {" "}
      <button className="m-iconbtn nav__menu" type="button" aria-expanded={open} aria-controls="nav-overlay" aria-label="Open menu" ref={openButton} onClick={show}>
        {" "}
        <svg className="m-iconbtn__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M4 9h16M4 15h16" />
        </svg>
        {" "}
      </button>
      {" "}
      <div
        className="nav__overlay on-ink"
        id="nav-overlay"
        hidden={!open}
        onClick={event => { if ((event.target as HTMLElement).closest('a')) hide(false); }}
      >
        <div className="nav__overlay-top">
          <span className="m-text-6">misprint</span>
          {" "}
          <button className="m-iconbtn nav__close" type="button" aria-label="Close menu" ref={closeButton} onClick={() => hide(true)}>
            {" "}
            <svg className="m-iconbtn__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
            {" "}
          </button>
        </div>
        <nav className="nav__overlay-links" aria-label="Menu">
          {OVERLAY_LINKS.map((link, i) => (
            <Fragment key={link.href}>
              <a href={link.href}>{link.label}</a>
              {i < OVERLAY_LINKS.length - 1 ? " " : null}
            </Fragment>
          ))}
        </nav>
        <p className="m-text-3">Graphic design studio and riso print room. Open Tuesday to Saturday, ten to six.</p>
      </div>
    </header>
  );
}
