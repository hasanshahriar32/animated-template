'use client';

import { useEffect, useRef, useState } from 'react';

const LINKS = [
  { href: '#counter', label: 'Copy & print' },
  { href: '#paper', label: 'Paper' },
  { href: '#posters', label: 'Posters' },
  { href: '#finishing', label: 'Finishing' },
  { href: '#contact', label: 'Contact' }
];

// True while a sticky first child of a section fills the whole screen: the bar then tucks away at once.
const held = () => [...document.querySelectorAll('main > section')].some(section => {
  const box = section.getBoundingClientRect();
  const first = section.firstElementChild;
  return box.top <= 1 && box.bottom >= innerHeight - 1 && first && getComputedStyle(first).position === 'sticky';
});

/** navigation: a vertical Same-day print! label, a strip with address and status, the wordmark, five square button links and a send-files icon; the bar tucks away on scroll */
export default function NavBar() {
  const [open, setOpenState] = useState(false);
  const [tucked, setTucked] = useState(false);
  const openRef = useRef(false);
  const last = useRef(0);
  const menu = useRef<HTMLButtonElement>(null);

  const setOpen = (value: boolean) => {
    openRef.current = value;
    setOpenState(value);
    if (value) { setTucked(false); window.motionKit?.wheel?.stop(); } else window.motionKit?.wheel?.start();
  };

  useEffect(() => {
    last.current = window.scrollY;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && openRef.current) { setOpen(false); menu.current?.focus(); }
    };
    const onScroll = () => {
      const y = window.scrollY, dy = y - last.current;
      if (openRef.current) { last.current = y; return; }
      if (y >= 140 && held()) setTucked(true);
      else if (y < 140) setTucked(false);
      else if (dy > 3) setTucked(true);
      else if (dy < -3) setTucked(false);
      last.current = y;
    };
    document.addEventListener('keydown', onKey);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('scroll', onScroll);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const className = ['nav', open ? 'is-open' : '', tucked ? 'is-tucked' : ''].filter(Boolean).join(' ');

  return (
    <header id="navigation" className={className} data-8b-section="navigation" onFocus={() => setTucked(false)}>
      <p className="nav__rail m-text-6" aria-hidden="true">Same-day print!</p>
      <div className="nav__strip">
        <p className="m-text-4">Walk in: <a className="nav__addr m-link" href="#contact">1 Example Street, Leicester</a></p>
        <p className="m-text-4 nav__status">Open today 8:00–19:00 · Files in by 2 pm, printed today</p>
      </div>
      <div className="nav__bar">
        <a className="nav__logo m-text-3" href="#opening">Shortrun</a>
        {" "}
        <button className="m-btn-2 nav__menu" type="button" aria-expanded={open} aria-controls="nav-links" ref={menu} onClick={() => setOpen(!openRef.current)}>Menu</button>
        {" "}
        <nav className="nav__links" id="nav-links" aria-label="Main" onClick={event => { if ((event.target as HTMLElement).closest('a')) setOpen(false); }}>
          <ul className="nav__list" data-8b-items=":scope > li">
            {LINKS.map(link => (
              <li key={link.href}>
                <a className="m-btn-2" href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
          {" "}
          <a className="m-icon" href="#preflight" aria-label="Send files">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M11 16V7.8l-3.3 3.3-1.4-1.4L12 4l5.7 5.7-1.4 1.4L13 7.8V16h-2Zm-6 4v-5h2v3h10v-3h2v5H5Z" />
            </svg>
          </a>
        </nav>
      </div>
    </header>
  );
}
