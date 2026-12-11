'use client';

import { Fragment, useEffect, useRef, useState } from 'react';

const LINKS = [
  { href: '#box', label: 'The box' },
  { href: '#growers', label: 'Growers' },
  { href: '#day', label: 'The day' },
  { href: '#promises', label: 'Promises' },
  { href: '#boxes', label: 'Prices' },
  { href: '#faq', label: 'FAQ' }
];

function Star() {
  return (
    <svg className="m-btn-2__star" viewBox="-100 -100 200 200" aria-hidden="true" focusable="false">
      <g fill="currentColor">
        <rect x="-100" y="-19" width="200" height="38" />
        <rect x="-100" y="-19" width="200" height="38" transform="rotate(60)" />
        <rect x="-100" y="-19" width="200" height="38" transform="rotate(120)" />
      </g>
    </svg>
  );
}

/** navigation: top bar that turns solid and hides on scroll down, and the full-screen menu overlay */
export default function NavBar() {
  const [solid, setSolid] = useState(false);
  const [hiddenBar, setHiddenBar] = useState(false);
  const [open, setOpen] = useState(false);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);
  const hadClass = useRef(false);

  useEffect(() => {
    let last = window.scrollY, travel = 0;
    const onScroll = () => {
      const y = window.scrollY, d = y - last;
      last = y;
      setSolid(y > 24);
      if (y < 80) { setHiddenBar(false); travel = 0; return; }
      if (d > 0) { travel = 0; setHiddenBar(true); }
      else if (d < 0) { travel -= d; if (travel > 12) setHiddenBar(false); }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Opening stops the smooth wheel scrolling and focuses the close button; closing restarts it.
  useEffect(() => {
    if (open) { window.motionKit?.wheel?.stop(); closeButton.current?.focus(); }
    else if (wasOpen.current) window.motionKit?.wheel?.start();
    wasOpen.current = open;
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); openButton.current?.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const cls = [solid ? 'is-solid' : '', hiddenBar ? 'is-hidden' : ''].filter(Boolean).join(' ');
  // Like the original classList, an emptied class attribute stays on the element as class="".
  if (cls) hadClass.current = true;

  return (
    <header id="nav" className={cls || (hadClass.current ? '' : undefined)} data-8b-section="navigation">
      <div className="nav__bar">
        <a className="nav__logo" href="#opening" aria-label="Furrow, back to the top">FURROW</a>
        {" "}
        <nav className="nav__links" aria-label="Main">
          {LINKS.map((link, i) => (
            <Fragment key={link.href}>
              {i > 0 ? " " : null}
              <a className="m-link-2" href={link.href}>{link.label}</a>
            </Fragment>
          ))}
        </nav>
        <div className="nav__end">
          <a className="m-btn-2 nav__cta" href="#boxes">
            <span className="m-btn-2__label">Start a box</span>
            <Star />
          </a>
          {" "}
          <button className="m-icon-btn nav__menu" type="button" aria-label="Open the menu" aria-expanded={open} aria-controls="menu" ref={openButton} onClick={() => setOpen(true)}>
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M3 8h18M3 16h18" stroke="currentColor" strokeWidth="1.8" fill="none" />
            </svg>
          </button>
        </div>
      </div>
      <div className="menu" id="menu" hidden={!open} onClick={event => { if ((event.target as HTMLElement).closest('a')) setOpen(false); }}>
        <div className="menu__top">
          <span className="nav__logo" aria-hidden="true">FURROW</span>
          {" "}
          <button className="m-icon-btn menu__close" type="button" aria-label="Close the menu" ref={closeButton} onClick={() => { setOpen(false); openButton.current?.focus(); }}>
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.8" fill="none" />
            </svg>
          </button>
        </div>
        <nav className="menu__links" aria-label="Menu">
          {[...LINKS, { href: '#contact', label: 'Contact' }].map((link, i) => (
            <Fragment key={link.href}>
              {i > 0 ? " " : null}
              <a className="m-link-2 m-text-3" href={link.href}>{link.label}</a>
            </Fragment>
          ))}
        </nav>
        {" "}
        <a className="m-btn-2" href="#boxes">
          <span className="m-btn-2__label">Start a box</span>
          <Star />
        </a>
      </div>
    </header>
  );
}
