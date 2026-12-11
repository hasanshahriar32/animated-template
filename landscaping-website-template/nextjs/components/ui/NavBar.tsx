'use client';

import { useEffect, useRef, useState } from 'react';

type NavState = 'top' | 'hidden' | 'float';

/** The navigation bar: hides on scroll down, returns on scroll up; the phone menu overlay. */
export default function NavBar() {
  const [state, setState] = useState<NavState>('top');
  const [open, setOpen] = useState(false);
  const stateRef = useRef<NavState>('top');
  const toggle = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const focusAfter = useRef<'close' | 'toggle' | null>(null);

  const change = (next: NavState) => { stateRef.current = next; setState(next); };

  useEffect(() => {
    let last = window.scrollY, travel = 0;
    const update = () => {
      const y = window.scrollY, delta = y - last;
      last = y;
      if (y < 80) { change('top'); travel = 0; return; }
      if (Math.sign(delta) !== Math.sign(travel)) travel = 0;
      travel += delta;
      if (travel > 24) change('hidden');
      else if (travel < -24) change('float');
      else if (stateRef.current === 'top') change('float');
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        focusAfter.current = 'toggle';
        window.motionKit?.wheel?.start();
        setOpen(false);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    const target = focusAfter.current;
    focusAfter.current = null;
    if (target === 'close') close.current?.focus();
    else if (target === 'toggle') toggle.current?.focus();
  }, [open]);

  const show = () => { window.motionKit?.wheel?.stop(); focusAfter.current = 'close'; setOpen(true); };
  const hide = () => { window.motionKit?.wheel?.start(); focusAfter.current = 'toggle'; setOpen(false); };

  return (
    <header id="navigation" data-8b-section="navigation" data-state={state} onFocus={() => { if (stateRef.current === 'hidden') change('float'); }}>
      <a className="nav__logo" href="#opening" aria-label="loam, back to the top">loam</a>
      {" "}
      <nav className="nav__links" aria-label="Main">
        <a className="m-link-2" href="#services">How we work <span className="nav__chev" aria-hidden="true" /></a>
        {" "}
        <a className="m-link-2" href="#gardens">Gardens</a>
        {" "}
        <a className="m-link-2" href="#seasons">Aftercare</a>
      </nav>
      {" "}
      <a className="m-btn-2 nav__cta" href="#contact">
        <span className="m-btn-2__icon" aria-hidden="true" />
        <span className="m-btn-2__label">Book a site visit</span>
      </a>
      {" "}
      <button className="m-btn-2 nav__menu" type="button" aria-expanded={open} aria-controls="menu" ref={toggle} onClick={show}>
        <span className="m-btn-2__label">Menu</span>
      </button>
      {" "}
      <div id="menu" className="menu" hidden={!open} onClick={event => {
        if ((event.target as HTMLElement).closest('a')) { window.motionKit?.wheel?.start(); setOpen(false); }
      }}>
        <div className="menu__top">
          <span className="menu__logo">loam</span>
          {" "}
          <button className="m-round menu__close" type="button" data-icon="close" aria-label="Close the menu" ref={close} onClick={hide}>
            <span className="m-round__icon" aria-hidden="true" />
          </button>
        </div>
        <nav className="menu__links" aria-label="Menu">
          <a href="#services">How we work</a>
          {" "}
          <a href="#gardens">Gardens</a>
          {" "}
          <a href="#seasons">Aftercare</a>
          {" "}
          <a href="#faq">Questions</a>
        </nav>
        {" "}
        <a className="m-btn" href="#contact">
          <span className="m-btn__label">Book a site visit</span>
        </a>
      </div>
    </header>
  );
}
