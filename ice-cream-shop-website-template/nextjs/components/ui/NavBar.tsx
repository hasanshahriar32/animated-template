'use client';

import { useEffect, useRef, useState } from 'react';

const LINKS = [
  { href: '#flavours', label: 'Flavours' },
  { href: '#morning', label: 'Mornings' },
  { href: '#questions', label: 'Questions' },
  { href: '#prices', label: 'Prices' },
  { href: '#visit', label: 'Visit' }
];

const OVERLAY_LINKS = [
  { href: '#flavours', label: 'Flavours' },
  { href: '#morning', label: 'Mornings' },
  { href: '#questions', label: 'Questions' },
  { href: '#prices', label: 'Prices' },
  { href: '#club', label: 'Pint Club' },
  { href: '#visit', label: 'Visit' }
];

/** navigation: fixed melty. logo pill at the top; fixed bottom bar that hides on scroll down; phone overlay */
export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const overlay = useRef<HTMLDivElement>(null);
  // What to focus after the next open/close render: the first overlay link, the menu button or nothing.
  const focusNext = useRef<'first' | 'button' | null>(null);

  // The bottom bar hides while scrolling down and comes back on scrolling up.
  useEffect(() => {
    let last = window.scrollY, run = 0;
    const onScroll = () => {
      const y = window.scrollY, d = y - last;
      last = y;
      if (d === 0) return;
      if (Math.sign(d) !== Math.sign(run)) run = 0;
      run += d;
      setScrolled(y > 60);
      if (y < 160 || run < -24) setHidden(false);
      else if (run > 48) setHidden(true);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // The overlay covers the page: stop the smooth wheel scrolling under it.
  useEffect(() => {
    if (open) window.motionKit?.wheel?.stop();
    else window.motionKit?.wheel?.start();
    if (focusNext.current === 'first') overlay.current?.querySelector('a')?.focus();
    else if (focusNext.current === 'button') menuButton.current?.focus();
    focusNext.current = null;
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { focusNext.current = 'button'; setOpen(false); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const toggle = () => {
    focusNext.current = open ? 'button' : 'first';
    setOpen(!open);
  };

  return (
    <header id="navigation" data-8b-section="navigation" className="nav" data-scrolled={scrolled ? '' : undefined} data-hidden={hidden ? '' : undefined}>
      <div className="nav__top">
        <a className="nav__logo" href="#opening" aria-label="Melty, back to the top">melty.</a>
      </div>
      <div className="nav__bottom">
        <p className="nav__open m-text-5">Open daily from noon</p>
        <nav className="nav__bar" aria-label="Main">
          <ul className="nav__links" data-8b-items=":scope > li">
            {LINKS.map(link => (
              <li key={link.href}>
                <a className="nav__link" href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        {" "}
        <button className="nav__menu" type="button" aria-expanded={open} aria-controls="site-menu" ref={menuButton} onClick={toggle}>
          <span>Menu</span>
          <span className="nav__menu-lines" aria-hidden="true" />
        </button>
        {" "}
        <a className="m-btn nav__cta" href="#club">
          <span className="m-btn__label">Order a pint</span>
          <span className="m-btn__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M7 17 17 7M9 7h8v8" />
            </svg>
          </span>
        </a>
      </div>
      <div className="nav__overlay" id="site-menu" hidden={!open} ref={overlay}>
        <button className="m-icon-btn nav__close" type="button" aria-label="Close the menu" onClick={() => { focusNext.current = 'button'; setOpen(false); }}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
        {" "}
        <ul className="nav__overlay-links" data-8b-items=":scope > li">
          {OVERLAY_LINKS.map(link => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setOpen(false)}>{link.label}</a>
            </li>
          ))}
        </ul>
        <p className="m-text-5">Open daily from noon · 1 Example Street</p>
      </div>
    </header>
  );
}
