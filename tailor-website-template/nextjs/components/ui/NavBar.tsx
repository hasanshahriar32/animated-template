'use client';

import { Fragment, useEffect, useRef, useState } from 'react';

const MENU_LINKS = [
  { href: '#cloth', label: 'The cloth' },
  { href: '#fittings', label: 'Fittings' },
  { href: '#cutters', label: 'Cutters' },
  { href: '#commissions', label: 'Commissions' },
  { href: '#visits', label: 'Trunk shows' },
  { href: '#faq', label: 'Questions' }
];

/** navigation: wordmark, three links and a booking button; a Menu button opens a full-screen overlay with six links, the booking button, address and phone */
export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hiddenBar, setHiddenBar] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef(false);
  const first = useRef(true);

  // Open: stop the smooth wheel and focus the close button. Close: restart it and, unless a link was followed, focus the Menu button.
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (open) {
      window.motionKit?.wheel?.stop();
      close.current?.focus();
    } else {
      window.motionKit?.wheel?.start();
      if (restoreFocus.current) toggle.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { restoreFocus.current = true; setOpen(false); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  // Hide the bar when scrolling down, show it when scrolling up.
  useEffect(() => {
    let last = window.scrollY, travel = 0, direction = 0;
    const update = () => {
      const y = window.scrollY;
      const delta = y - last;
      last = y;
      setScrolled(y > 8);
      if (!delta) return;
      const now = Math.sign(delta);
      if (now !== direction) { direction = now; travel = 0; }
      travel += Math.abs(delta);
      if (direction > 0 && y > 160 && travel > 12) setHiddenBar(true);
      if (direction < 0 && travel > 12) setHiddenBar(false);
      if (y <= 8) setHiddenBar(false);
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => window.removeEventListener('scroll', update);
  }, []);

  const className = ['nv', scrolled ? 'is-scrolled' : '', hiddenBar ? 'is-hidden' : ''].filter(Boolean).join(' ');

  return (
    <header id="nav" className={className} data-8b-section="navigation" onFocus={() => setHiddenBar(false)}>
      <div className="nv-bar">
        <a className="nv-mark" href="#opening">Haldane</a>
        {" "}
        <nav className="nv-links" aria-label="Main" data-8b-items=":scope > a">
          <a className="m-link-2" href="#cloth">The cloth</a>
          {" "}
          <a className="m-link-2" href="#fittings">Fittings</a>
          {" "}
          <a className="m-link-2" href="#visits">Trunk shows</a>
        </nav>
        <div className="nv-cta">
          <a className="m-btn-2" href="#contact">
            <span className="m-btn-2__label">Book a fitting online</span>
          </a>
          {" "}
          <span className="m-spark nv-spark" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M12 0C12.7 7.3 16.7 11.3 24 12 16.7 12.7 12.7 16.7 12 24 11.3 16.7 7.3 12.7 0 12 7.3 11.3 11.3 7.3 12 0Z" />
            </svg>
          </span>
        </div>
        {" "}
        <button className="m-iconbtn nv-menu" type="button" aria-expanded={open} aria-controls="menu" ref={toggle} onClick={() => setOpen(true)}>
          <span className="u-sr">Open menu</span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 8h18M3 16h18" />
          </svg>
        </button>
        {" "}
        <span className="nv-line" aria-hidden="true" />
      </div>
      <div className="nv-overlay" id="menu" hidden={!open} onClick={event => { if ((event.target as HTMLElement).closest('a')) { restoreFocus.current = false; setOpen(false); } }}>
        <div className="nv-overlay__top">
          <a className="nv-mark" href="#opening">Haldane</a>
          {" "}
          <button className="m-iconbtn nv-close" type="button" ref={close} onClick={() => { restoreFocus.current = true; setOpen(false); }}>
            <span className="u-sr">Close menu</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
        </div>
        <nav className="nv-overlay__links" aria-label="Menu" data-8b-items=":scope > a">
          {MENU_LINKS.map((link, i) => (
            <Fragment key={link.href}>
              {i > 0 ? " " : null}
              <a href={link.href}>{link.label}</a>
            </Fragment>
          ))}
        </nav>
        <div className="nv-overlay__foot">
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Book a fitting online</span>
          </a>
          {" "}
          <p className="m-text-7">1 Example Street, Edinburgh · <a data-8b-placeholder="phone" href="tel:+441310000000">+44 131 000 0000</a></p>
        </div>
      </div>
    </header>
  );
}
