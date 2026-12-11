'use client';

import { Fragment, useEffect, useRef, useState } from 'react';

const BAR_LINKS = [
  { href: '#programme', label: 'Programme' },
  { href: '#rooms', label: 'Rooms' },
  { href: '#artists', label: 'Artists' },
  { href: '#contact', label: 'Contact' }
];

const MENU_LINKS = [
  { href: '#tonight', label: 'Tonight' },
  { href: '#programme', label: 'The season' },
  { href: '#rooms', label: 'The rooms' },
  { href: '#artists', label: 'Residents' },
  { href: '#screening', label: 'Midnight screening' },
  { href: '#pass', label: 'Night Pass' },
  { href: '#contact', label: 'Visit and contact' }
];

/** The navigation header: the bar hides on scroll down; the Menu button opens the overlay. */
export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const changed = useRef(false);

  // The bar hides on scroll down (past half a screen) and returns on scroll up.
  useEffect(() => {
    let last = window.scrollY;
    let isHidden = false;
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - last;
      if (Math.abs(delta) < 6 && y > 8) return;
      const hide = delta > 0 && y > window.innerHeight * 0.5;
      if (hide !== isHidden) { isHidden = hide; setHidden(hide); }
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Open: stop the smooth wheel and focus the close button (once it is shown).
  useEffect(() => {
    if (!changed.current) { changed.current = true; return; }
    if (open) {
      window.motionKit?.wheel?.stop();
      closeButton.current?.focus();
    }
  }, [open]);

  // Close: restart the smooth wheel and focus the Menu button, at once as the original does.
  const close = () => {
    setOpen(false);
    window.motionKit?.wheel?.start();
    openButton.current?.focus({ preventScroll: true });
  };

  const closeRef = useRef(close);
  closeRef.current = close;
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') closeRef.current(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header id="nav" data-8b-section="navigation">
      <div className={hidden ? 'nav-bar is-hidden' : 'nav-bar'}>
        <a className="nav-logo" href="#opening" aria-label="Nocturna, back to the top">
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <path fillRule="evenodd" d="M4 31V15a12 12 0 0 1 24 0v16H4zm8-3V19a4 4 0 0 1 8 0v9h-8z" />
          </svg>
        </a>
        {" "}
        <span className="nav-dot" aria-hidden="true" />
        {" "}
        <nav className="nav-links" aria-label="Main" data-8b-items=":scope > a">
          {BAR_LINKS.map((link, i) => (
            <Fragment key={link.href}>
              {i > 0 ? " " : null}
              <a className="m-link-2" href={link.href}>{link.label}</a>
            </Fragment>
          ))}
        </nav>
        {" "}
        <button className="m-iconbtn nav-menu" type="button" aria-expanded={open} aria-controls="menu" ref={openButton} onClick={() => setOpen(true)}>
          <span className="m-iconbtn__label">Menu</span>
        </button>
      </div>
      <div className="nav-overlay" id="menu" hidden={!open} onClick={event => { if ((event.target as Element).closest('a')) close(); }}>
        <button className="m-iconbtn-2 nav-close" type="button" ref={closeButton} onClick={close}>
          <span className="m-iconbtn-2__label">Close</span>
        </button>
        {" "}
        <div className="nav-overlay__aside">
          <p className="m-text-5">Open tonight</p>
          <p className="m-text-3">Thursday – Sunday, 21:00 – 02:00<br />Example Street 1, Rotterdam</p>
        </div>
        <nav aria-label="Menu">
          <ul className="nav-overlay__list" data-8b-items=":scope > li">
            {MENU_LINKS.map(link => (
              <li key={link.href + link.label}>
                <a className="m-link-2" href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
