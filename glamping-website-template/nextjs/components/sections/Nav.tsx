'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';

const LINKS = [
  { href: '#ridges', label: 'Ridges' },
  { href: '#stays', label: 'Stays' },
  { href: '#night', label: 'One night' },
  { href: '#table', label: 'Supper' },
  { href: '#hosts', label: 'Hosts' },
  { href: '#pledge', label: 'Our pledge' },
  { href: '#arrival', label: 'Getting there' },
  { href: '#faq', label: 'Questions' }
];

/** navigation: a floating pill with the logo mark and name, a Book a stay pill and a menu button; a full-screen menu panel with eight section links, hours and phone */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [barHidden, setBarHidden] = useState(false);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const focusAfter = useRef<'open' | 'close' | null>(null);
  const wasOpen = useRef(false);

  // The bar hides while scrolling down and returns on scrolling up or near the top.
  useEffect(() => {
    let lastY = window.scrollY, travel = 0;
    const onScroll = () => {
      const y = window.scrollY, delta = y - lastY;
      lastY = y;
      if (!delta) return;
      travel = Math.sign(delta) === Math.sign(travel) ? travel + delta : delta;
      if (y < 80) setBarHidden(false);
      else if (travel > 24) setBarHidden(true);
      else if (travel < -8) setBarHidden(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // The menu covers the page: stop the smooth wheel scrolling under it and move focus as the original does.
  useEffect(() => {
    if (open === wasOpen.current) return;
    wasOpen.current = open;
    if (open) window.motionKit?.wheel?.stop();
    else window.motionKit?.wheel?.start();
    const target = focusAfter.current;
    focusAfter.current = null;
    if (target === 'close') closeButton.current?.focus();
    else if (target === 'open') openButton.current?.focus();
  }, [open]);

  // While open: Escape closes.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { focusAfter.current = 'open'; setOpen(false); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const show = () => { focusAfter.current = 'close'; setOpen(true); };
  const hide = () => { focusAfter.current = 'open'; setOpen(false); };
  const onOverlayClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) hide();
    if (event.target instanceof Element && event.target.closest('a')) { focusAfter.current = null; setOpen(false); }
  };

  return (
    <header id="navigation" className="nav" data-8b-section="navigation">
      <div className="nav__bar" data-hidden={barHidden ? '' : undefined}>
        <a className="m-btn-2 nav__brand" href="#opening">
          <span className="m-mark" aria-hidden="true" />
          <span className="m-btn-2__label">
            <span className="m-btn-2__text">Farlight</span>
          </span>
        </a>
        {" "}
        <div className="nav__end">
          <a className="m-btn-2 nav__book" href="#contact">
            <span className="m-btn-2__label">
              <span className="m-btn-2__text">Book a stay</span>
            </span>
            <svg className="m-btn-2__arrow" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 17 17 7M9 7h8v8" />
            </svg>
          </a>
          {" "}
          <button className="m-icon nav__menu" type="button" aria-expanded={open} aria-controls="menu" ref={openButton} onClick={show}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 8h16M4 16h16" />
            </svg>
            <span className="sr-only">Open the menu</span>
          </button>
        </div>
      </div>
      <div className="nav__overlay" id="menu" hidden={!open} onClick={onOverlayClick}>
        <div className="nav__panel" role="dialog" aria-modal="true" aria-label="Menu">
          <button className="m-icon nav__close" type="button" ref={closeButton} onClick={hide}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
            <span className="sr-only">Close the menu</span>
          </button>
          {" "}
          <nav aria-label="Main">
            <ul className="nav__links" data-8b-items=":scope > li">
              {LINKS.map(link => (
                <li key={link.href}>
                  <a className="m-link" href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="nav__foot">
            <p className="m-text">Hosts answer from 8 am to 8 pm, <a data-8b-placeholder="phone" className="m-link" href="tel:+17600000000">+1 760 000 0000</a></p>
            {" "}
            <a className="m-btn-2" href="#contact">
              <span className="m-btn-2__label">
                <span className="m-btn-2__text">Book a stay</span>
              </span>
              <svg className="m-btn-2__arrow" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
