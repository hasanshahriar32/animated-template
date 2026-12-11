'use client';

import { useEffect, useRef, useState } from 'react';

/** navigation: pill bar: logo, six section links between two rules, Log in link and Sign up button; hides on scroll down; phone menu overlay */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [hiddenBar, setHiddenBar] = useState(false);
  const openBtn = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const openRef = useRef(false);
  const wasOpen = useRef(false);
  const everHidden = useRef(false);
  openRef.current = open;
  // The original adds then removes the class, which leaves an empty class attribute behind.
  if (hiddenBar) everHidden.current = true;
  const wasHidden = everHidden.current;

  // The menu covers the page: stop the smooth wheel scrolling under it; move focus into it when it opens.
  useEffect(() => {
    if (open) {
      window.motionKit?.wheel?.stop();
      closeBtn.current?.focus();
    } else if (wasOpen.current) window.motionKit?.wheel?.start();
    wasOpen.current = open;
  }, [open]);

  useEffect(() => {
    let last = window.scrollY, dir = 0, run = 0;
    const onScroll = () => {
      const y = window.scrollY, d = y - last;
      last = y;
      if (!d) return;
      const s = Math.sign(d);
      if (s !== dir) { dir = s; run = 0; }
      run += Math.abs(d);
      if (y < 120 || (dir < 0 && run > 30)) setHiddenBar(false);
      else if (dir > 0 && run > 12 && !openRef.current) setHiddenBar(true);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && openRef.current) { setOpen(false); openBtn.current?.focus(); }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <header id="site-nav" data-8b-section="navigation" className={hiddenBar ? 'is-hidden' : wasHidden ? '' : undefined}>
      <div className="wrap">
        <nav className="nav__bar" aria-label="Main">
          <a className="nav__logo" href="#opening" aria-label="Overtone, back to top">
            {" "}
            <svg viewBox="0 0 30 22" aria-hidden="true">
              <rect x="14" y="4" width="14" height="14" rx="2" transform="rotate(-32 21 11)" fill="currentColor" opacity=".25" />
              <rect x="8" y="4" width="14" height="14" rx="2" transform="rotate(-32 15 11)" fill="currentColor" opacity=".55" />
              <rect x="2" y="4" width="14" height="14" rx="2" transform="rotate(-32 9 11)" fill="currentColor" />
            </svg>
            {" "}
            <span>Overtone</span>
            {" "}
          </a>
          {" "}
          <div className="nav__links">
            <ul>
              <li>
                <a className="m-link m-text-6" href="#programs">Programs</a>
              </li>
              <li>
                <a className="m-link m-text-6" href="#mentors">Mentors</a>
              </li>
              <li>
                <a className="m-link m-text-6" href="#masterclasses">Masterclasses</a>
              </li>
              <li>
                <a className="m-link m-text-6" href="#covers">Covers</a>
              </li>
              <li>
                <a className="m-link m-text-6" href="#pricing">Pricing</a>
              </li>
              <li>
                <a className="m-link m-text-6" href="#faq">FAQ</a>
              </li>
            </ul>
          </div>
          <div className="nav__actions">
            <a className="m-link m-text-6 nav__login" href="#contact">Log in</a>
            {" "}
            <a className="m-btn-3" href="#contact">Sign up</a>
            {" "}
            <button className="nav__menu-btn m-text-6" type="button" aria-expanded={open} aria-controls="site-menu" ref={openBtn} onClick={() => setOpen(true)}>Menu</button>
          </div>
        </nav>
      </div>
      <div className="nav__overlay on-dark" id="site-menu" hidden={!open} onClick={e => { if ((e.target as Element).closest('a')) setOpen(false); }}>
        <div className="nav__overlay-top">
          <span className="nav__logo">Overtone</span>
          {" "}
          <button className="nav__close m-text-6" type="button" ref={closeBtn} onClick={() => { setOpen(false); openBtn.current?.focus(); }}>Close</button>
        </div>
        <ul>
          <li>
            <a href="#programs">Programs</a>
          </li>
          <li>
            <a href="#mentors">Mentors</a>
          </li>
          <li>
            <a href="#masterclasses">Masterclasses</a>
          </li>
          <li>
            <a href="#covers">Covers</a>
          </li>
          <li>
            <a href="#pricing">Pricing</a>
          </li>
          <li>
            <a href="#faq">FAQ</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
        {" "}
        <a className="m-btn-3" href="#contact">Sign up</a>
      </div>
    </header>
  );
}
