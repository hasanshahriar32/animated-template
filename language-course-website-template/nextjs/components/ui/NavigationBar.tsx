'use client';

import { useEffect, useRef, useState } from 'react';

const LINKS = [
  { href: '#syllabus', label: 'The syllabus' },
  { href: '#languages', label: 'Languages' },
  { href: '#teachers', label: 'Teachers' },
  { href: '#clubs', label: 'After class' },
  { href: '#trips', label: 'Trips' },
  { href: '#fees', label: 'Fees' },
  { href: '#contact', label: 'Contact' }
];

/** navigation: fixed bar that hides on scroll down, and the full-screen menu */
export default function NavigationBar() {
  const [open, setOpen] = useState(false);
  const [hiddenBar, setHiddenBar] = useState(false);
  const openRef = useRef(false);
  const openButton = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let last = scrollY, travel = 0;
    const onScroll = () => {
      const y = scrollY, delta = y - last;
      last = y;
      if (delta === 0) return;
      if (Math.sign(delta) !== Math.sign(travel)) travel = 0;
      travel += delta;
      if (y < 160 || travel < -8) setHiddenBar(false);
      else if (travel > 8 && !openRef.current) setHiddenBar(true);
    };
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  const show = () => {
    openRef.current = true;
    setOpen(true);
    window.motionKit?.wheel?.stop();
  };
  const close = (returnFocus = true) => {
    openRef.current = false;
    setOpen(false);
    window.motionKit?.wheel?.start();
    if (returnFocus) openButton.current?.focus();
  };

  // After the menu is shown, focus its first link.
  useEffect(() => {
    if (open) menu.current?.querySelector<HTMLElement>('.menu__link')?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <div className={hiddenBar ? 'nav__bar is-hidden' : 'nav__bar'}>
        <a className="nav__logo" href="#opening" aria-label="Small Talk, back to the top">Small Talk</a>
        {" "}
        <div className="nav__actions">
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Free trial</span>
          </a>
          {" "}
          <button className="m-icon-btn nav__menu-btn" type="button" aria-expanded={open ? 'true' : 'false'} aria-controls="menu" ref={openButton} onClick={show}>
            <span className="u-sr">Open the menu</span>
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="M5 9h14M5 15h14" />
            </svg>
          </button>
        </div>
      </div>
      <div className="menu" id="menu" hidden={!open} ref={menu} onClick={event => { if ((event.target as HTMLElement).closest('a')) close(false); }}>
        <div className="menu__in">
          <div className="menu__top">
            <a className="nav__logo" href="#opening">Small Talk</a>
            {" "}
            <button className="m-icon-btn menu__close" type="button" onClick={() => close()}>
              <span className="u-sr">Close the menu</span>
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          <nav aria-label="Main">
            <ul className="menu__list" data-8b-items=":scope > li">
              {LINKS.map(link => (
                <li key={link.href}>
                  <a className="menu__link" href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <p className="m-text-2">1 Example Street, Chicago · <a data-8b-placeholder="phone" className="m-link" href="tel:+13120000000">(312) 000-0000</a></p>
        </div>
      </div>
    </>
  );
}
