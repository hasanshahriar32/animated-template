'use client';

import { Fragment, useEffect, useRef, useState } from 'react';

const LINKS = [
  { href: '#leagues', label: 'Leagues' },
  { href: '#kitchen', label: 'Kitchen' },
  { href: '#glow', label: 'Glow Fridays' },
  { href: '#parties', label: 'Parties' },
  { href: '#contact', label: 'Book a lane' }
];

/** navigation: two-line wordmark, a Gift cards button, a Book a lane button and a menu icon; the menu opens a full-screen overlay with five links */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [hiddenBar, setHiddenBar] = useState(false);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  // The bar turns solid after 40px and hides while scrolling down past 120px.
  useEffect(() => {
    let last = window.scrollY, ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY, dy = y - last;
      setSolid(y > 40);
      if (y < 120) setHiddenBar(false);
      else if (dy > 3) setHiddenBar(true);
      else if (dy < -3) setHiddenBar(false);
      last = y;
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // The overlay covers the page: lock the page scroll, stop the smooth wheel and move focus into it.
  useEffect(() => {
    if (!open) return;
    window.motionKit?.wheel?.stop();
    closeButton.current?.focus();
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = '';
      window.motionKit?.wheel?.start();
    };
  }, [open]);

  // While open: Escape closes and returns focus to the menu button.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); openButton.current?.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const barClass = 'nv-bar' + (solid ? ' is-solid' : '') + (hiddenBar ? ' is-hidden' : '');

  return (
    <header id="nav" data-8b-section="navigation">
      <div className={barClass}>
        <a className="nv-logo" href="#roof" aria-label="Pinfall Lanes, back to the top">
          <span>Pinfall</span>
          <span>Lanes</span>
        </a>
        {" "}
        <button className="m-icon nv-menu" type="button" aria-expanded={open} aria-controls="menu" ref={openButton} onClick={() => setOpen(true)}>
          <span className="sr-only">Open the menu</span>
          <span className="m-icon__glyph" aria-hidden="true">
            <span className="nv-burger">
              <i />
              <i />
              <i />
            </span>
          </span>
        </button>
        {" "}
        <div className="nv-actions">
          <a className="m-btn-2" href="#contact">
            <span className="m-btn-2__label">Gift cards</span>
          </a>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Book a lane</span>
          </a>
        </div>
      </div>
      <div className="nv-overlay" id="menu" role="dialog" aria-modal="true" aria-label="Menu" hidden={!open} onClick={event => { if ((event.target as HTMLElement).closest('a')) setOpen(false); }}>
        <div className="nv-overlay__top">
          <a className="nv-logo" href="#roof">
            <span>Pinfall</span>
            <span>Lanes</span>
          </a>
          {" "}
          <button className="m-icon nv-close" type="button" ref={closeButton} onClick={() => { setOpen(false); openButton.current?.focus(); }}>
            <span className="sr-only">Close the menu</span>
            <span className="m-icon__glyph" aria-hidden="true">
              <span className="nv-x">
                <i />
                <i />
              </span>
            </span>
          </button>
        </div>
        <nav className="nv-links" aria-label="Main">
          {LINKS.map((link, i) => (
            <Fragment key={link.href + i}>
              {i > 0 ? " " : null}
              <a className="m-text" href={link.href}>{link.label}</a>
            </Fragment>
          ))}
        </nav>
      </div>
    </header>
  );
}
