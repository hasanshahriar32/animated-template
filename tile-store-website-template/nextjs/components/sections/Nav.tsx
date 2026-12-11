'use client';

import { useEffect, useRef, useState } from 'react';

const LINKS = [
  { href: '#bonds', label: 'Bonds' },
  { href: '#materials', label: 'Materials' },
  { href: '#rooms', label: 'Bathrooms' },
  { href: '#glazes', label: 'Glazes' },
  { href: '#samples', label: 'Samples' },
  { href: '#contact', label: 'Showroom' }
];

/** navigation: wordmark with a yellow block, six links, sample box and basket icons, and a menu button on phones */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);
  const openRef = useRef(false);
  openRef.current = open;

  // Hide on scroll down, show on scroll up; never while the menu is open.
  useEffect(() => {
    let last = window.scrollY, travel = 0;
    const onScroll = () => {
      const y = window.scrollY, delta = y - last;
      last = y;
      if (openRef.current) return;
      if (y < 80) { setHidden(false); travel = 0; return; }
      if (Math.sign(delta) !== Math.sign(travel)) travel = 0;
      travel += delta;
      if (travel > 24) setHidden(true);
      else if (travel < -12) setHidden(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Mark the link of the section in the middle of the screen.
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const seen = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) setCurrent(`#${entry.target.id}`);
    }), { rootMargin: '-45% 0px -50% 0px' });
    LINKS.forEach(link => {
      const target = document.querySelector(link.href);
      if (target) seen.observe(target);
    });
    return () => seen.disconnect();
  }, []);

  return (
    <header id="navigation" data-8b-section="navigation" data-open={open ? '' : undefined} data-hidden={hidden ? '' : undefined} onFocus={() => setHidden(false)}>
      <div className="nav__grid">
        <span className="nav__edge" aria-hidden="true" />
        {" "}
        <div className="nav__brand">
          <a className="nav__logo" href="#opening" aria-label="TEGEL, back to the top">TEGEL</a>
          {" "}
          <span className="nav__yellow" aria-hidden="true" />
        </div>
        {" "}
        <span className="nav__mobile-yellow" aria-hidden="true" />
        {" "}
        <nav className="nav__links" aria-label="Main">
          <ul id="nav-list" className="nav__list" data-8b-items=":scope > li" onClick={event => { if ((event.target as Element).closest('a')) setOpen(false); }}>
            {LINKS.map(link => (
              <li key={link.href}>
                <a className="m-link-2" href={link.href} aria-current={current === link.href ? 'true' : undefined}>{link.label}</a>
              </li>
            ))}
          </ul>
          <div className="nav__tools">
            <a className="m-icon" href="#samples" aria-label="Sample box">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" />
              </svg>
            </a>
            {" "}
            <a className="m-icon nav__basket" href="#opening" aria-label="Basket, items: 0" data-label="Basket, items: {n}">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 8h14l-1.4 12H6.4zM9 8V6a3 3 0 0 1 6 0v2" />
              </svg>
              <span className="nav__count" aria-hidden="true">0</span>
            </a>
            {" "}
            <button className="m-icon nav__menu" type="button" aria-expanded={open} aria-controls="nav-list" aria-label="Menu" onClick={() => setOpen(!open)}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </nav>
        {" "}
        <span className="nav__red" aria-hidden="true" />
      </div>
    </header>
  );
}
