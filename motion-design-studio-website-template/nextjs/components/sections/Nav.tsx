'use client';

import { Fragment, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

const LINKS = [
  { href: '#practice', label: 'Practice' },
  { href: '#work', label: 'Work' },
  { href: '#method', label: 'Method' },
  { href: '#studio', label: 'Studio' },
  { href: '#engage', label: 'Engage' }
];

/** navigation: logo, five section links and a Get in touch pill; on phones a Menu button opens a full-screen overlay */
export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  // The original's classList leaves class="" behind once a class was added and removed again.
  const [everClassed, setEverClassed] = useState(false);
  const [open, setOpenState] = useState(false);
  const openRef = useRef(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  const setOpen = (next: boolean, returnFocus = true) => {
    openRef.current = next;
    flushSync(() => setOpenState(next));
    if (next) { window.motionKit?.wheel?.stop(); closeButton.current?.focus(); }
    else { window.motionKit?.wheel?.start(); if (returnFocus) menuButton.current?.focus(); }
  };

  // Scroll: solid background after 40px, hide on scrolling down, show on scrolling up.
  useEffect(() => {
    let last = scrollY, travel = 0;
    const update = () => {
      const y = scrollY, delta = y - last;
      last = y;
      setSolid(y > 40);
      if (delta && Math.sign(delta) !== Math.sign(travel)) travel = 0;
      travel += delta;
      if (y < 160 || travel < -16) setHidden(false);
      else if (travel > 16) setHidden(true);
    };
    addEventListener('scroll', update, { passive: true });
    update();
    return () => removeEventListener('scroll', update);
  }, []);

  // Escape closes the menu.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && openRef.current) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const classes = [solid ? 'is-solid' : '', hidden ? 'is-hidden' : ''].filter(Boolean).join(' ');
  useEffect(() => { if (classes) setEverClassed(true); }, [classes]);

  return (
    <header id="site-nav" data-8b-section="navigation" className={classes || (everClassed ? '' : undefined)}>
      <div className="nav__bar">
        <a className="nav__logo" href="#opening" aria-label="Inertia, back to the top">
          {" "}
          <svg viewBox="0 0 28 28" aria-hidden="true">
            <circle cx="19" cy="6" r="4" fill="currentColor" />
            <rect x="11" y="12" width="7" height="14" rx="2" fill="currentColor" />
            <rect x="1" y="14" width="7" height="2.4" rx="1.2" fill="currentColor" opacity=".55" />
            <rect x="3" y="19.5" width="5" height="2.4" rx="1.2" fill="currentColor" opacity=".35" />
          </svg>
          {" "}
          <span>Inertia</span>
          {" "}
        </a>
        {" "}
        <nav className="nav__links" aria-label="Main">
          {LINKS.map((link, i) => (
            <Fragment key={link.href}>
              {i > 0 ? " " : null}
              <a className="m-link" href={link.href}>{link.label}</a>
            </Fragment>
          ))}
        </nav>
        {" "}
        <a className="m-btn-2 nav__cta" href="#contact">
          <span className="m-btn-2__streak" />
          <span className="m-btn-2__label">Get in touch</span>
        </a>
        {" "}
        <button className="m-btn-2 nav__menu" type="button" aria-expanded={open} aria-controls="menu" ref={menuButton} onClick={() => setOpen(!openRef.current)}>
          <span className="m-btn-2__streak" />
          <span className="m-btn-2__label">Menu</span>
        </button>
      </div>
      <div id="menu" className="nav__overlay" hidden={!open} onClick={event => { if ((event.target as HTMLElement).closest('a')) setOpen(false, false); }}>
        <button className="m-btn-2 nav__close" type="button" ref={closeButton} onClick={() => setOpen(false)}>
          <span className="m-btn-2__streak" />
          <span className="m-btn-2__label">Close</span>
        </button>
        {" "}
        <nav aria-label="Menu">
          {[...LINKS, { href: '#contact', label: 'Contact' }].map((link, i) => (
            <Fragment key={link.href}>
              {i > 0 ? " " : null}
              <a href={link.href}>{link.label}</a>
            </Fragment>
          ))}
        </nav>
      </div>
    </header>
  );
}
