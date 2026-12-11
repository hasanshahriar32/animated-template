'use client';

import { useEffect, useRef, useState } from 'react';

const LINKS = [
  { href: '#opening', label: 'Roastery' },
  { href: '#beans', label: 'Beans' },
  { href: '#roast-days', label: 'Roast days' },
  { href: '#counter', label: 'The counter' },
  { href: '#refills', label: 'Refills' },
  { href: '#cupping', label: 'Cupping' },
  { href: '#visit', label: 'Visit' }
];

/** navigation: wordmark, a bag icon with a count, a phone link and a Menu button that opens a rail of seven links */
export default function NavHeader() {
  const [open, setOpenState] = useState(false);
  const [touched, setTouched] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);
  const openRef = useRef(false);
  const button = useRef<HTMLButtonElement>(null);

  const setOpen = (value: boolean) => {
    openRef.current = value;
    setTouched(true);
    setOpenState(value);
    if (value) window.motionKit?.wheel?.stop(); else window.motionKit?.wheel?.start();
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && openRef.current) { setOpen(false); button.current?.focus(); }
    };
    const wide = window.matchMedia('(min-width: 1024px)');
    const onChange = () => setOpen(false);
    document.addEventListener('keydown', onKey);
    wide.addEventListener('change', onChange);

    const targets = LINKS.map(link => document.querySelector(link.href)).filter((t): t is Element => !!t);
    const seen = new Map<string, boolean>();
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => seen.set(entry.target.id, entry.isIntersecting));
      const now = targets.filter(t => seen.get(t.id)).pop();
      if (now) setCurrent('#' + now.id);
    }, { rootMargin: '-45% 0px -50% 0px' });
    targets.forEach(target => observer.observe(target));
    return () => {
      document.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onChange);
      observer.disconnect();
    };
  }, []);

  return (
    <header id="nav" data-8b-section="navigation" className={open ? 'is-open' : touched ? '' : undefined}>
      <div className="nav__bar">
        <a className="nav__logo m-text-7" href="#opening" aria-label="Little Drum Coffee Roasters, back to the top">Little Drum</a>
        {" "}
        <div className="nav__tools">
          <a className="m-icon-btn nav__bag" href="#beans" aria-label="Your bag: 0 items, choose beans">
            {" "}
            <svg className="m-icon-btn__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M5 8h14l-1.2 12H6.2z" />
              <path d="M9 8V6a3 3 0 0 1 6 0v2" />
            </svg>
            <span>0</span>
            {" "}
          </a>
          {" "}
          <a data-8b-placeholder="phone" className="m-link m-text-4 nav__phone" href="tel:+441140000000">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2z" />
            </svg>
            <span className="nav__phone-num">0114 000 0000</span>
            <span className="visually-hidden nav__phone-label">Call the counter</span>
          </a>
          {" "}
          <button className="m-icon-btn nav__menu-btn" type="button" aria-expanded={open} aria-controls="nav-rail" ref={button} onClick={() => setOpen(!openRef.current)}>
            <svg className="m-icon-btn__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <circle cx="12" cy="12" r="8.5" />
              <path d="M8 10.5h8M8 13.5h8" />
            </svg>
            <span className="nav__menu-label">{open ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </div>
      <nav className="nav__rail" id="nav-rail" aria-label="Main" onClick={event => { if ((event.target as Element).closest('a')) setOpen(false); }}>
        <ul className="nav__list" data-8b-items=":scope > li">
          {LINKS.map(link => (
            <li key={link.href}>
              <a className="m-link m-text-4" href={link.href} aria-current={current === link.href ? 'true' : undefined}>{link.label}</a>
            </li>
          ))}
        </ul>
        <p className="nav__note m-text-4"><strong>Roast day</strong>Thursday, from 7 am</p>
      </nav>
    </header>
  );
}
