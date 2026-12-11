'use client';

import { useEffect, useRef, useState } from 'react';

const LINKS = [
  { href: '#method', label: 'How we wash' },
  { href: '#prices', label: 'Wash menu' },
  { href: '#inside', label: 'Interiors' },
  { href: '#protect', label: 'Protection' },
  { href: '#crew', label: 'The crew' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#club', label: 'Wash Club' },
  { href: '#faq', label: 'Questions' },
  { href: '#book', label: 'Book a slot' }
];

/** navigation: floating pill bar with a menu button, the wordmark, a booking button and a call button; full-screen menu with nine links */
export default function SiteNav() {
  const [open, setOpen] = useState(false);
  // undefined: never tucked (no class attribute), '' : tucked once and shown again (empty class attribute), 'is-tucked'
  const [tuck, setTuck] = useState<string | undefined>(undefined);
  const header = useRef<HTMLElement>(null);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const first = useRef(true);
  const refocus = useRef(false);

  // Opening stops the smooth wheel scrolling and focuses the close button; closing with the close button or Escape
  // starts it again and returns focus to the menu button. A link click closes without moving focus.
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (open) { window.motionKit?.wheel?.stop(); closeButton.current?.focus(); }
    else {
      window.motionKit?.wheel?.start();
      if (refocus.current) openButton.current?.focus();
    }
    refocus.current = false;
  }, [open]);

  // The header tucks away while scrolling down and returns when scrolling up.
  useEffect(() => {
    let last = window.scrollY, travel = 0;
    const onScroll = () => {
      const y = window.scrollY, delta = y - last;
      last = y;
      if (!delta) return;
      travel = Math.sign(delta) === Math.sign(travel) ? travel + delta : delta;
      if (y < 120 || travel < -24) setTuck(t => (t === 'is-tucked' ? '' : t));
      else if (travel > 24 && !header.current?.contains(document.activeElement)) setTuck('is-tucked');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => { refocus.current = true; setOpen(false); };

  return (
    <header id="top" data-8b-section="navigation" className={tuck} ref={header} onFocus={() => setTuck(t => (t === 'is-tucked' ? '' : t))}>
      <div className="nav__wrap">
        <div className="nav__bar">
          <button className="m-icon-btn nav__open" type="button" aria-label="Open menu" aria-expanded={open} aria-controls="menu" ref={openButton} onClick={() => setOpen(true)}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 7h14M5 12h9M5 17h12" />
            </svg>
          </button>
          {" "}
          <a className="nav__logo" href="#wash">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 0C13 7 17 11 24 12C17 13 13 17 12 24C11 17 7 13 0 12C7 11 11 7 12 0Z" />
            </svg>
            <span>Two Buckets</span>
          </a>
          {" "}
          <div className="nav__actions">
            <a className="m-btn nav__book" href="#book">
              <span className="m-btn__label">Book a wash</span>
              <svg className="m-btn__icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h13M13 6l6 6-6 6" />
              </svg>
            </a>
            {" "}
            <a data-8b-placeholder="phone" className="m-btn-3 nav__call" href="tel:+441140000000">
              <span className="m-btn__square" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
                </svg>
              </span>
              <span className="m-btn__label">Call the bay</span>
            </a>
          </div>
        </div>
      </div>
      <div className="menu" id="menu" hidden={!open} onKeyDown={event => { if (event.key === 'Escape') close(); }}>
        <div className="menu__head">
          <p className="menu__title">Two Buckets</p>
          {" "}
          <button className="m-icon-btn menu__close" type="button" aria-label="Close menu" ref={closeButton} onClick={close}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        <nav aria-label="Sections">
          <ul className="menu__list" data-8b-items=":scope > li">
            {LINKS.map(link => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setOpen(false)}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="menu__foot m-text-4">Unit 1, Example Yard, Sheffield S1 0ZZ · Mon–Sat 8:00–18:00, Sun 9:00–16:00</p>
      </div>
    </header>
  );
}
