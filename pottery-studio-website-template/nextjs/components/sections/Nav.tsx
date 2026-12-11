'use client';

import { useEffect, useRef, useState } from 'react';

/** navigation: a bar with three plus-marked links around a lowercase logo and a Contact us pill (a menu button on phones); a full-screen menu with seven links */
export default function Nav() {
  // null until the bar was first hidden: the original leaves an empty class attribute behind afterwards.
  const [hiddenState, setHiddenState] = useState<boolean | null>(null);
  const hidden = hiddenState === true;
  const setHidden = (value: boolean) => setHiddenState(current => (current === null && !value ? null : value));
  const [open, setOpen] = useState(false);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  // The bar hides when scrolling down past 140px and returns on scroll up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY, dy = y - last;
      if (Math.abs(dy) < 3) return;
      setHidden(dy > 0 && y > 140);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Focus moves into the menu once it is shown.
  useEffect(() => {
    if (open) closeButton.current?.focus();
  }, [open]);

  const openMenu = () => { setOpen(true); window.motionKit?.wheel?.stop(); };
  const closeMenu = (focus = true) => {
    setOpen(false);
    window.motionKit?.wheel?.start();
    if (focus) openButton.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') closeMenu(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header id="nav" className={hidden ? 'is-hidden' : hiddenState === false ? '' : undefined} data-8b-section="navigation">
      <nav className="nav__bar" aria-label="Main" onFocus={() => setHidden(false)}>
        <a className="m-link nav__a1" href="#about">
          <span className="m-link__plus" aria-hidden="true">+</span>
          <span className="m-link__label">Studio</span>
        </a>
        {" "}
        <a className="m-link nav__a2" href="#commissions">
          <span className="m-link__plus" aria-hidden="true">+</span>
          <span className="m-link__label">Commissions</span>
        </a>
        {" "}
        <a className="nav__logo" href="#opening" aria-label="Fettle, back to the top">fettle</a>
        {" "}
        <a className="m-link nav__a3" href="#classes">
          <span className="m-link__plus" aria-hidden="true">+</span>
          <span className="m-link__label">Classes</span>
        </a>
        {" "}
        <a className="m-btn-2 nav__cta" href="#contact">
          <span className="m-btn__fill" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
          <span className="m-btn__label">Contact us</span>
        </a>
        {" "}
        <button className="m-icon-btn nav__menu" type="button" aria-expanded={open} aria-controls="menu" ref={openButton} onClick={openMenu}>
          <span className="m-icon-btn__icon" aria-hidden="true" />
          <span className="sr">Open menu</span>
        </button>
      </nav>
      <div id="menu" className="menu" hidden={!open} onClick={event => { if ((event.target as HTMLElement).closest('a')) closeMenu(false); }} role="dialog" aria-modal="true" aria-label="Menu">
        <div className="menu__top">
          <span className="menu__logo">fettle</span>
          {" "}
          <button className="m-icon-btn menu__close" type="button" ref={closeButton} onClick={() => closeMenu()}>
            <span className="m-icon-btn__icon" aria-hidden="true" />
            <span className="sr">Close menu</span>
          </button>
        </div>
        <ul className="menu__list">
          <li>
            <a href="#about">Studio</a>
          </li>
          <li>
            <a href="#commissions">Commissions</a>
          </li>
          <li>
            <a href="#process">Process</a>
          </li>
          <li>
            <a href="#glazes">Glazes</a>
          </li>
          <li>
            <a href="#classes">Classes</a>
          </li>
          <li>
            <a href="#shop">Shop</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
        <div className="menu__foot">
          <a data-8b-placeholder="email" className="m-link" href="mailto:hello@fettle.example">
            <span className="m-link__plus" aria-hidden="true">+</span>
            <span className="m-link__label">hello@fettle.example</span>
          </a>
          {" "}
          <a data-8b-placeholder="phone" className="m-link" href="tel:+441140000000">
            <span className="m-link__plus" aria-hidden="true">+</span>
            <span className="m-link__label">0114 000 0000</span>
          </a>
        </div>
      </div>
    </header>
  );
}
