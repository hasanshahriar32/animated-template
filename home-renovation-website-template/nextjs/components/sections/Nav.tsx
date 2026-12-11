'use client';

import { useEffect, useRef, useState } from 'react';

const LINKS = [
  { href: '#method', label: 'Method' },
  { href: '#rooms', label: 'Rooms' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#projects', label: 'Projects' },
  { href: '#faq', label: 'FAQ' }
];

/** navigation: fixed paper strip: four-tile logo, wordmark, five links, Book a site visit button; two pencil notes in the corners; phone menu overlay */
export default function Nav() {
  const [open, setOpen] = useState(false);
  // null: never hidden yet. Once hidden and shown again, the original leaves an empty class attribute behind; kept.
  const [hiddenState, setHiddenState] = useState<boolean | null>(null);
  const hidden = hiddenState === true;
  const setHidden = (value: boolean) => setHiddenState(prev => (value ? true : prev === true ? false : prev));
  const openRef = useRef(false);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  const show = () => {
    openRef.current = true;
    setOpen(true);
    window.motionKit?.wheel?.stop();
  };
  const hide = (focus: boolean) => {
    openRef.current = false;
    setOpen(false);
    window.motionKit?.wheel?.start();
    if (focus) openButton.current?.focus();
  };

  // Opening moves focus into the menu, once it is visible.
  useEffect(() => {
    if (open) closeButton.current?.focus();
  }, [open]);

  // The bar slides away when scrolling down, unless the menu is open.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      setHidden(y > last && y > 160 && !openRef.current);
      last = y;
    };
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape' && openRef.current) hide(true); };
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <header id="nav" className={hidden ? 'is-hidden' : hiddenState === false ? '' : undefined} data-8b-section="navigation" onFocus={() => setHidden(false)}>
      <div className="nv-bar m-surface">
        <a className="nv-logo" href="#opening" aria-label="Squarefoot, back to the top">
          {" "}
          <span className="nv-mark" aria-hidden="true">
            {" "}
            <span className="m-tile">
              <svg viewBox="0 0 40 40" aria-hidden="true" focusable="false">
                <rect x="7" y="8" width="26" height="6" rx="1" />
                <rect x="7" y="17" width="26" height="6" rx="1" />
                <rect x="7" y="26" width="26" height="6" rx="1" />
              </svg>
            </span>
            {" "}
            <span className="m-tile">
              <svg viewBox="0 0 40 40" aria-hidden="true" focusable="false">
                <path d="M5 23 20 9l15 14v9L20 18 5 32Z" />
              </svg>
            </span>
            {" "}
            <span className="m-tile">
              <svg viewBox="0 0 40 40" aria-hidden="true" focusable="false">
                <path d="M20 6a14 14 0 1 1 0 28 14 14 0 0 1 0-28Zm0 7a7 7 0 1 0 0 14 7 7 0 0 0 0-14Z" />
              </svg>
            </span>
            {" "}
            <span className="m-tile">
              <svg viewBox="0 0 40 40" aria-hidden="true" focusable="false">
                <path d="M7 7v26h26A26 26 0 0 0 7 7Z" />
              </svg>
            </span>
            {" "}
          </span>
          {" "}
          <span className="nv-word">squarefoot</span>
          {" "}
        </a>
        {" "}
        <ul className="nv-links" data-8b-items=":scope > li">
          {LINKS.map(link => (
            <li key={link.href}>
              <a className="m-link" href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
        {" "}
        <a className="m-btn nv-cta" href="#contact">
          <span className="m-btn__tile" aria-hidden="true">
            <svg viewBox="0 0 16 16">
              <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" />
            </svg>
          </span>
          <span className="m-btn__label">Book a site visit</span>
        </a>
        {" "}
        <button className="m-icon nv-menu" type="button" aria-label="Open menu" aria-expanded={open} aria-controls="nv-overlay" ref={openButton} onClick={show}>
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M3 6h14M3 10h14M3 14h14" />
          </svg>
        </button>
      </div>
      <p className="m-note nv-corner nv-corner--left">since 2011</p>
      {" "}
      <a data-8b-placeholder="phone" className="m-note m-link nv-corner nv-corner--right" href="tel:+441610000000">0161 000 0000</a>
      {" "}
      <div className="nv-overlay" id="nv-overlay" hidden={!open} onClick={event => { if ((event.target as Element).closest('a')) hide(false); }}>
        <button className="m-icon nv-close" type="button" aria-label="Close menu" ref={closeButton} onClick={() => hide(true)}>
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M5 5l10 10M15 5 5 15" />
          </svg>
        </button>
        {" "}
        <ul data-8b-items=":scope > li">
          {LINKS.map(link => (
            <li key={link.href}>
              <a className="m-link" href={link.href}>{link.label}</a>
            </li>
          ))}
          <li>
            <a className="m-link" href="#contact">Contact</a>
          </li>
        </ul>
        {" "}
        <a className="m-btn" href="#contact">
          <span className="m-btn__tile" aria-hidden="true">
            <svg viewBox="0 0 16 16">
              <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" />
            </svg>
          </span>
          <span className="m-btn__label">Book a site visit</span>
        </a>
        {" "}
        <a data-8b-placeholder="phone" className="m-note" href="tel:+441610000000">0161 000 0000</a>
      </div>
    </header>
  );
}
