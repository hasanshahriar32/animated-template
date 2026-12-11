'use client';

import { useEffect, useRef, useState } from 'react';

const add = (list: string[], name: string) => (list.includes(name) ? list : [...list, name]);
const remove = (list: string[], name: string) => (list.includes(name) ? list.filter(c => c !== name) : list);

/** The top bar: hides on scroll down, turns solid below the first screen, and opens the full-screen menu. */
export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [extra, setExtra] = useState<string[]>([]);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const focusTarget = useRef<'close' | 'open' | null>(null);

  useEffect(() => {
    let last = window.scrollY, travel = 0;
    const hero = document.querySelector<HTMLElement>('#opening .op-hero');
    const onScroll = () => {
      const y = window.scrollY, dy = y - last;
      last = y;
      if (dy === 0) return;
      travel = Math.sign(dy) === Math.sign(travel) ? travel + dy : dy;
      if (y < 80) setExtra(list => remove(list, 'is-hidden'));
      else if (travel > 24) setExtra(list => add(list, 'is-hidden'));
      else if (travel < -24) setExtra(list => remove(list, 'is-hidden'));
      const solid = y > (hero ? hero.offsetHeight - 90 : 400);
      setExtra(list => (solid ? add(list, 'is-solid') : remove(list, 'is-solid')));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Escape closes the open menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenu(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  // Move focus once the menu has rendered.
  useEffect(() => {
    if (focusTarget.current === 'close') closeButton.current?.focus();
    else if (focusTarget.current === 'open') openButton.current?.focus();
    focusTarget.current = null;
  }, [open]);

  function setMenu(next: boolean) {
    setOpen(next);
    if (next) { window.motionKit?.wheel?.stop(); focusTarget.current = 'close'; }
    else { window.motionKit?.wheel?.start(); focusTarget.current = 'open'; }
  }

  function followLink() {
    setOpen(false);
    window.motionKit?.wheel?.start();
  }

  return (
    <header id="nav" className={['nav', ...extra].join(' ')} data-8b-section="navigation">
      <a className="nav-logo m-notch" href="#main" aria-label="Kurvo, back to top">
        <span className="nav-dot" aria-hidden="true" />
        <span className="nav-word">Kurvo</span>
      </a>
      {" "}
      <nav className="nav-links" aria-label="Main">
        <a className="m-text-4" href="#curve">Plans</a>
        {" "}
        <a className="m-text-4" href="#coaches">Coaches</a>
        {" "}
        <a className="m-text-4" href="#app">The app</a>
        {" "}
        <a className="m-text-4" href="#pricing">Pricing</a>
      </nav>
      {" "}
      <a className="m-btn nav-cta" href="#get-app">
        <span className="m-btn__label">Get the app</span>
      </a>
      {" "}
      <button className="m-icon-btn nav-menu" type="button" aria-expanded={open} aria-controls="menu" aria-label="Open menu" ref={openButton} onClick={() => setMenu(true)}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 8h16M4 16h16" />
        </svg>
      </button>
      {" "}
      <div id="menu" className="menu" hidden={!open}>
        <div className="menu__top">
          <span className="menu__brand">Kurvo</span>
          <button className="m-icon-btn menu__close" type="button" aria-label="Close menu" ref={closeButton} onClick={() => setMenu(false)}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        <nav className="menu__links" aria-label="Menu">
          <a className="m-text-2" href="#curve" onClick={followLink}>Plans</a>
          {" "}
          <a className="m-text-2" href="#coaches" onClick={followLink}>Coaches</a>
          {" "}
          <a className="m-text-2" href="#app" onClick={followLink}>The app</a>
          {" "}
          <a className="m-text-2" href="#pricing" onClick={followLink}>Pricing</a>
          {" "}
          <a className="m-text-2" href="#contact" onClick={followLink}>Contact</a>
        </nav>
        {" "}
        <a className="m-btn-2" href="#get-app" onClick={followLink}>
          <span className="m-btn__label">Get the app</span>
        </a>
      </div>
    </header>
  );
}
