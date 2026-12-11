'use client';

import { useEffect, useRef, useState } from 'react';

/** navigation: white top bar: wordmark, five section links and a menu button that opens a full-screen overlay with seven links; hides on scroll down */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [hiddenBar, setHiddenBar] = useState(false);
  const openRef = useRef(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);

  const change = (next: boolean) => {
    openRef.current = next;
    setOpen(next);
    if (next) window.motionKit?.wheel?.stop(); else window.motionKit?.wheel?.start();
  };

  useEffect(() => {
    if (open) close.current?.focus();
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && openRef.current) { change(false); toggle.current?.focus(); }
    };
    document.addEventListener('keydown', onKey);
    let onScroll: (() => void) | undefined;
    if (document.documentElement.hasAttribute('data-8b-live')) {
      let last = window.scrollY;
      onScroll = () => {
        const now = window.scrollY;
        if (now !== last && !openRef.current) setHiddenBar(now > last && now > 140);
        last = now;
      };
      window.addEventListener('scroll', onScroll, { passive: true });
    }
    return () => {
      document.removeEventListener('keydown', onKey);
      if (onScroll) window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // classList.toggle leaves an empty class attribute behind once a class was added and removed again.
  const touched = useRef(false);
  if (open || hiddenBar) touched.current = true;
  const className = touched.current ? [open ? 'is-open' : '', hiddenBar ? 'is-hidden' : ''].filter(Boolean).join(' ') : undefined;

  return (
    <header id="navigation" className={className} data-8b-section="navigation">
      <nav className="nav-bar" aria-label="Main">
        <a className="nav-mark" href="#opening" aria-label="Glim, back to the top">Glim.</a>
        {" "}
        <div className="nav-right">
          <ul className="nav-links" data-8b-items=":scope > li">
            <li>
              <a className="m-link m-text-3" href="#rooms">Rooms</a>
            </li>
            <li>
              <a className="m-link m-text-3" href="#collection">Lamps</a>
            </li>
            <li>
              <a className="m-link m-text-3" href="#plans">Lighting plans</a>
            </li>
            <li>
              <a className="m-link m-text-3" href="#repairs">Repairs</a>
            </li>
            <li>
              <a className="m-link m-text-3" href="#contact">Visit</a>
            </li>
          </ul>
          {" "}
          <button className="m-icon-2 nav-toggle" type="button" aria-expanded={open} aria-controls="site-menu" aria-label="Open the menu" ref={toggle} onClick={() => change(true)}>
            <span />
            <span />
          </button>
        </div>
      </nav>
      <div className="nav-menu" id="site-menu" hidden={!open} onClick={event => { if ((event.target as HTMLElement).closest('a')) change(false); }}>
        <div className="nav-menu__top">
          <span className="nav-mark" aria-hidden="true">Glim.</span>
          {" "}
          <button className="m-icon-2 nav-close" type="button" aria-label="Close the menu" ref={close} onClick={() => { change(false); toggle.current?.focus(); }}>
            <span />
            <span />
          </button>
        </div>
        <ul className="nav-menu__list" data-8b-items=":scope > li">
          <li>
            <a className="m-link-2" href="#rooms">Light by room</a>
          </li>
          <li>
            <a className="m-link-2" href="#collection">The lamps</a>
          </li>
          <li>
            <a className="m-link-2" href="#plans">Lighting plans</a>
          </li>
          <li>
            <a className="m-link-2" href="#try">Borrow a lamp</a>
          </li>
          <li>
            <a className="m-link-2" href="#repairs">Repairs</a>
          </li>
          <li>
            <a className="m-link-2" href="#thursdays">Late Thursdays</a>
          </li>
          <li>
            <a className="m-link-2" href="#contact">Visit and contact</a>
          </li>
        </ul>
        <p className="nav-menu__meta m-text-3">
          <span>1 Example Street, Glasgow G00 0AA</span>
          <a data-8b-placeholder="phone" className="m-link-2" href="tel:+441410000000">0141 000 0000</a>
        </p>
      </div>
    </header>
  );
}
