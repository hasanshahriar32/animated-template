'use client';

import { useEffect, useRef, useState } from 'react';

const LINKS = [
  { href: '#opening', label: 'Home' },
  { href: '#method', label: 'About' },
  { href: '#board', label: 'Our faces' },
  { href: '#shows', label: 'Shows' },
  { href: '#contact', label: 'Contact us' }
];

const SOCIAL = [
  { href: 'https://www.youtube.com/', label: 'YouTube' },
  { href: 'https://www.tiktok.com/', label: 'TikTok' },
  { href: 'https://www.instagram.com/', label: 'Instagram' }
];

/** navigation: fixed white panel with the wordmark and five links, a hairline, three yellow social pills; hides on scroll down; phone menu overlay on black */
export default function SiteNav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const openRef = useRef(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const changed = useRef(false);

  const set = (value: boolean) => {
    changed.current = true;
    openRef.current = value;
    setOpen(value);
    setHidden(false);
    if (!value) toggle.current?.focus();
  };

  // Hide on scroll down, show on scroll up (not while the menu is open).
  useEffect(() => {
    let last = window.scrollY, run = 0;
    const onScroll = () => {
      const y = window.scrollY, d = y - last;
      last = y;
      if (openRef.current) return;
      if (y < 80) { setHidden(false); run = 0; return; }
      run = Math.sign(d) === Math.sign(run) ? run + d : d;
      if (run > 12) setHidden(true);
      else if (run < -12) setHidden(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Wheel scrolling and focus follow the menu, but only after the first open or close.
  useEffect(() => {
    if (!changed.current) return;
    if (open) { window.motionKit?.wheel?.stop(); close.current?.focus(); }
    else window.motionKit?.wheel?.start();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') set(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const classes = ['site-nav', open ? 'is-open' : '', hidden ? 'is-hidden' : ''].filter(Boolean).join(' ');

  return (
    <header className={classes} id="site-nav" data-8b-section="navigation">
      <nav className="nv-panel" aria-label="Main">
        <a className="nv-logo" href="#opening">SpottedMGMT</a>
        {" "}
        <ul className="nv-links">
          {LINKS.map(link => (
            <li key={link.href}>
              <a className="m-link" href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
        {" "}
        <button className="m-btn-3 nv-menu" type="button" aria-expanded={open} aria-controls="nv-overlay" ref={toggle} onClick={() => set(true)}>Menu</button>
      </nav>
      {" "}
      <span className="nv-line" aria-hidden="true" />
      {" "}
      <ul className="nv-social">
        {SOCIAL.map(link => (
          <li key={link.label}>
            <a data-8b-placeholder="social" className="m-btn-3" href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
      <div className="nv-overlay" id="nv-overlay" hidden={!open} onClick={event => { if ((event.target as HTMLElement).closest('a')) set(false); }}>
        <div className="nv-overlay-top">
          <span className="nv-logo">SpottedMGMT</span>
          {" "}
          <button className="m-btn-3 nv-close" type="button" ref={close} onClick={() => set(false)}>Close</button>
        </div>
        <ul className="nv-overlay-links">
          {LINKS.map(link => (
            <li key={link.href}>
              <a className="m-link" href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
        <ul className="nv-overlay-social">
          {SOCIAL.map(link => (
            <li key={link.label}>
              <a data-8b-placeholder="social" className="m-btn-3" href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
