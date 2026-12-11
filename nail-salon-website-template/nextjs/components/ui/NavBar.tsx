'use client';

import { Fragment, useEffect, useRef, useState } from 'react';

const LINKS = [
  { href: '#finishes', label: 'Finishes' },
  { href: '#layers', label: 'Layers' },
  { href: '#studio', label: 'Studio' },
  { href: '#prices', label: 'Prices' },
  { href: '#visit', label: 'Visit' }
];

/** The top bar: docks at the top, floats and hides on scroll down, and holds the phone menu. */
export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<'docked' | 'floating'>('docked');
  const [hidden, setHidden] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);

  // Scroll: docked near the top, otherwise floating; hides after scrolling down, returns on scroll up or focus.
  useEffect(() => {
    let lastY = window.scrollY, travel = 0, frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY, delta = y - lastY;
      lastY = y;
      if (y < 24) { setMode('docked'); setHidden(false); travel = 0; return; }
      setMode('floating');
      if (!delta) return;
      if (Math.sign(delta) !== Math.sign(travel)) travel = 0;
      travel += delta;
      if (travel > 6 && !nav.current?.contains(document.activeElement)) setHidden(true);
      else if (travel < -6) setHidden(false);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Opening the menu stops the smooth wheel and moves focus to its first link.
  useEffect(() => {
    if (!open) return;
    window.motionKit?.wheel?.stop();
    menu.current?.querySelector('a')?.focus();
  }, [open]);

  // Escape closes the open menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { close(); toggle.current?.focus(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  function close() {
    setOpen(false);
    window.motionKit?.wheel?.start();
  }

  const className = ['nav', mode === 'docked' ? 'is-docked' : 'is-floating', hidden ? 'is-hidden' : ''].filter(Boolean).join(' ');

  return (
    <header className={className} id="nav" data-8b-section="navigation" ref={nav} onFocus={() => setHidden(false)}>
      <div className="nav__bar">
        <a className="nav__logo" href="#opening">
          <span className="nav__mark">Glaze</span>
          <span className="nav__sub">nail studio</span>
        </a>
        {" "}
        <nav className="nav__links" aria-label="Main">
          {LINKS.map((link, i) => (
            <Fragment key={link.href}>
              {i > 0 ? " " : null}
              <a className="m-link-2" href={link.href}>{link.label}</a>
            </Fragment>
          ))}
        </nav>
        {" "}
        <button className="m-icon-btn nav__toggle" type="button" aria-expanded={open} aria-controls="site-menu" ref={toggle} onClick={() => setOpen(true)}>
          <span className="m-icon-btn__icon" aria-hidden="true" />
          <span className="sr-only">Open menu</span>
        </button>
      </div>
      <div className="menu" id="site-menu" hidden={!open} ref={menu} onClick={event => { if ((event.target as HTMLElement).closest('a')) close(); }}>
        <div className="menu__top">
          <span className="nav__mark">Glaze</span>
          {" "}
          <button className="m-icon-btn menu__close" type="button" onClick={() => { close(); toggle.current?.focus(); }}>
            <span className="m-icon-btn__icon" aria-hidden="true" />
            <span className="sr-only">Close menu</span>
          </button>
        </div>
        <nav className="menu__list" aria-label="Menu">
          {LINKS.map((link, i) => (
            <Fragment key={link.href}>
              {i > 0 ? " " : null}
              <a href={link.href}>{link.label}</a>
            </Fragment>
          ))}
        </nav>
        <div className="menu__foot">
          <a data-8b-placeholder="phone" className="m-link" href="tel:+442000000000">+44 20 0000 0000</a>
          {" "}
          <p className="m-text">1 Example Street, London E8</p>
        </div>
      </div>
    </header>
  );
}
