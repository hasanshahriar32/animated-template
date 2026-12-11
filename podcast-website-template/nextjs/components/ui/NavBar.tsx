'use client';

import { Fragment, useEffect, useRef, useState } from 'react';

const LINKS = [
  { href: '#plus', label: 'Gabble Plus', note: 'paid shelf' },
  { href: '#episode', label: 'This week', note: 'episode' },
  { href: '#shows', label: 'Shows', note: 'all topics' },
  { href: '#authors', label: 'Authors', note: 'the people' },
  { href: '#studio', label: 'Studio', note: 'free booth' },
  { href: '#submit', label: 'Add podcast', note: 'three steps' },
  { href: '#live', label: 'Live', note: 'tapings' },
  { href: '#letters', label: 'Voice notes', note: 'ask a show' },
  { href: '#faq', label: 'Questions', note: 'FAQ' },
  { href: '#contact', label: 'Contact', note: 'say hello' }
];

const FACES = [
  'https://images.unsplash.com/photo-1790575187751-bb1f1e01a894?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTh8fGhlYWRzaG90JTIwd29tYW4lMjBsYXVnaGluZ3xlbnwxfDF8fHwxNzkxMzIxOTM2fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=40&h=40&q=60',
  'https://images.unsplash.com/photo-1746813629025-67ccab1f4edd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8aGVhZHNob3QlMjBtYW4lMjBzbWlsaW5nfGVufDF8MXx8fDE3OTEzMjE5MzZ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=40&h=40&q=60',
  'https://images.unsplash.com/photo-1635595532662-c5485633a840?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8c21pbGluZyUyMHBvcnRyYWl0JTIwY29sb3JmdWwlMjBiYWNrZ3JvdW5kfGVufDF8MXx8fDE3OTEzMjE5MTV8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=40&h=40&q=60'
];

/** navigation: sticky top bar: wordmark, search field, author count with three faces, Log in, Join, a menu button; hides on scroll down; menu overlay with search and ten links */
export default function NavBar() {
  const [open, setOpen] = useState(false);
  // null: never hidden yet (no class attribute); false after a hide keeps an empty class, as classList.remove does
  const [hidden, setHiddenRaw] = useState<boolean | null>(null);
  const setHidden = (value: boolean) => setHiddenRaw(prev => (value ? true : prev === null ? null : false));
  const openRef = useRef(false);
  const openButton = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  const setMenu = (value: boolean) => {
    openRef.current = value;
    setOpen(value);
  };

  // Hide the bar on scroll down, show it on scroll up; never while the menu is open.
  useEffect(() => {
    let last = scrollY, travel = 0;
    const onScroll = () => {
      const y = scrollY, d = y - last;
      last = y;
      if (openRef.current) return;
      if (y < 120) { travel = 0; setHidden(false); return; }
      travel = Math.sign(d) === Math.sign(travel) ? travel + d : d;
      if (travel > 24) setHidden(true);
      else if (travel < -24) setHidden(false);
    };
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  // After opening: show the bar, stop the smooth wheel and focus the search field.
  useEffect(() => {
    if (!open) return;
    setHidden(false);
    window.motionKit?.wheel?.stop();
    panel.current?.querySelector('input')?.focus();
  }, [open]);

  const close = () => {
    setMenu(false);
    window.motionKit?.wheel?.start();
    openButton.current?.focus();
  };
  const closeFromLink = () => {
    setMenu(false);
    window.motionKit?.wheel?.start();
  };

  return (
    <header id="nav" data-8b-section="navigation" className={hidden ? 'is-hidden' : hidden === false ? '' : undefined} onFocus={() => setHidden(false)}>
      <a className="nav-logo" href="#opening" aria-label="Gabble, back to the top">
        {" "}
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <path d="M9 27c7 1 14-3 14-10a6 6 0 0 0-12 0c0 7 8 12 16 12 3 0 5-1 6-3" />
        </svg>
        {" "}
        <span>gabble</span>
        {" "}
      </a>
      {" "}
      <form data-8b-placeholder="form" className="nav-search" role="search" action="/search" method="get">
        <label className="u-sr" htmlFor="nav-q">Search shows</label>
        {" "}
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-4-4" />
        </svg>
        {" "}
        <input className="m-field" id="nav-q" name="q" type="search" placeholder="Search shows" />
      </form>
      {" "}
      <span className="nav-spacer" />
      {" "}
      <a className="nav-authors" href="#authors">
        {" "}
        <span className="nav-faces">
          {" "}
          {FACES.map(src => (
            <Fragment key={src}>
              <img loading="lazy" className="m-avatar" src={src} alt="" width="36" height="36" />
              {" "}
            </Fragment>
          ))}
        </span>
        {" "}
        <span>+1.2k authors</span>
        {" "}
      </a>
      {" "}
      <a className="m-btn-2 nav-login" href="/login">Log in</a>
      {" "}
      <a className="m-btn-4 nav-join" href="#submit">Join</a>
      {" "}
      <button className="m-icon nav-menu" type="button" aria-expanded={open} aria-controls="nav-panel" aria-label="Open menu" ref={openButton} onClick={() => setMenu(true)}>
        {" "}
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 9h16M4 15h16" />
        </svg>
        {" "}
      </button>
      {" "}
      <div className="nav-panel" id="nav-panel" hidden={!open} ref={panel} onKeyDown={event => { if (event.key === 'Escape') close(); }}>
        <div className="nav-panel__top">
          <form data-8b-placeholder="form" className="nav-panel__search" role="search" action="/search" method="get">
            <label className="u-sr" htmlFor="nav-q2">Search shows</label>
            {" "}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>
            {" "}
            <input className="m-field" id="nav-q2" name="q" type="search" placeholder="Search shows" />
          </form>
          {" "}
          <button className="m-icon nav-close" type="button" aria-label="Close menu" onClick={close}>
            {" "}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
            {" "}
          </button>
        </div>
        <nav className="nav-links" aria-label="Sections">
          {LINKS.map((link, i) => (
            <Fragment key={link.href}>
              <a href={link.href} onClick={closeFromLink}>{link.label} <span>{link.note}</span></a>
              {i < LINKS.length - 1 ? " " : null}
            </Fragment>
          ))}
        </nav>
        <div className="nav-panel__foot">
          <a className="m-btn-2" href="/login" onClick={closeFromLink}>Log in</a>
          {" "}
          <a className="m-btn-4" href="#submit" onClick={closeFromLink}>Join</a>
        </div>
      </div>
    </header>
  );
}
