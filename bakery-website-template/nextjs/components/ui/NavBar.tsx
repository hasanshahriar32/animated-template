'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

/**
 * The navigation header: hides while scrolling down, shows again on scroll up, and owns the phone menu.
 * The links and logo come in as children-free markup below; only the state lives here.
 */
export default function NavBar({ logo, links, cta, menuLinks }: { logo: ReactNode; links: ReactNode; cta: ReactNode; menuLinks: ReactNode }) {
  const [open, setOpen] = useState(false);
  // null: never touched (no class attribute, as in the original); then 'is-hidden' or an empty class.
  const [hidden, setHidden] = useState<boolean | null>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const first = useRef(true);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY, d = y - last;
      last = y;
      if (d > 0 && y > 140) setHidden(true);
      else if (d < 0) setHidden(h => (h === null ? h : false));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); toggle.current?.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  // The original calls wheel.start() on every close, including none at load: skip the first run.
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (open) { window.motionKit?.wheel?.stop(); close.current?.focus(); }
    else window.motionKit?.wheel?.start();
  }, [open]);

  return (
    <header id="navigation" data-8b-section="navigation" className={hidden ? 'is-hidden' : hidden === false ? '' : undefined}>
      {logo}
      {" "}
      {links}
      {" "}
      {cta}
      {" "}
      <button className="m-link-2 nav__toggle" type="button" aria-expanded={open} aria-controls="menu" ref={toggle} onClick={() => setOpen(true)}>Menu</button>
      {" "}
      <div className="menu" id="menu" hidden={!open} onClick={event => { if ((event.target as Element).closest('a')) setOpen(false); }}>
        <button className="m-icon menu__close" type="button" aria-label="Close the menu" ref={close} onClick={() => { setOpen(false); toggle.current?.focus(); }}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
        {" "}
        {menuLinks}
      </div>
    </header>
  );
}
