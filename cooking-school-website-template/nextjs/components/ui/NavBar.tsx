'use client';

import { useEffect, useRef, useState } from 'react';

const LINKS = [
  { href: '#kitchens', label: 'Kitchens' },
  { href: '#courses', label: 'Courses' },
  { href: '#teachers', label: 'Teachers' },
  { href: '#term', label: 'Term' },
  { href: '#house', label: 'Visit' }
];

/** navigation: header that hides on scroll down, and the phone menu */
export default function NavBar() {
  const [open, setOpenState] = useState(false);
  const [hidden, setHidden] = useState(false);
  const openRef = useRef(false);
  const menu = useRef<HTMLButtonElement>(null);

  const setOpen = (value: boolean) => {
    openRef.current = value;
    setOpenState(value);
    if (value) window.motionKit?.wheel?.stop(); else window.motionKit?.wheel?.start();
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && openRef.current) {
        openRef.current = false;
        setOpenState(false);
        window.motionKit?.wheel?.start();
        menu.current?.focus();
      }
    };
    let last = window.scrollY, travel = 0;
    const onScroll = () => {
      const y = window.scrollY, dy = y - last; last = y;
      if (openRef.current) return;
      travel = Math.sign(dy) === Math.sign(travel) ? travel + dy : dy;
      if (y < 120) setHidden(false);
      else if (travel > 24) setHidden(true);
      else if (travel < -24) setHidden(false);
    };
    document.addEventListener('keydown', onKey);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <header id="navigation" data-8b-section="navigation" data-open={open ? '' : undefined} data-hidden={hidden ? '' : undefined} onFocus={() => setHidden(false)}>
      <a className="nav__logo m-display-2" href="#opening">Grist</a>
      {" "}
      <nav aria-label="Main">
        <ul className="nav__links" id="nav-links">
          {LINKS.map(link => (
            <li key={link.href}>
              <a className="m-label m-link" href={link.href} onClick={() => setOpen(false)}>{link.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      {" "}
      <button className="nav__menu m-btn-2" type="button" aria-expanded={open} aria-controls="nav-links" ref={menu} onClick={() => setOpen(!openRef.current)}>
        <span className="m-btn-2__label" data-close="Close">{open ? 'Close' : 'Menu'}</span>
      </button>
      {" "}
      <a className="nav__book m-btn" href="#term">
        <span className="m-btn__label">Book a class</span>
      </a>
    </header>
  );
}
