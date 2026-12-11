'use client';

import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

/** navigation: a logo mark, five section links and an Open 7 days link; a menu button opens a full-screen menu */
export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [onDark, setOnDark] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const hadClass = useRef(false);

  // Hide the bar while scrolling down, and mark it when it sits over a dark section.
  useEffect(() => {
    let last = scrollY, ticking = false;
    const update = () => {
      ticking = false;
      const el = nav.current;
      if (!el) return;
      const y = scrollY, delta = y - last;
      if (Math.abs(delta) > 3) {
        setHidden(delta > 0 && y > 160);
        last = y;
      }
      const probe = el.getBoundingClientRect().height / 2;
      const dark = [...document.querySelectorAll('[data-ground="dark"]')].some(node => {
        const r = node.getBoundingClientRect();
        return r.top <= probe && r.bottom >= probe;
      });
      setOnDark(dark);
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => removeEventListener('scroll', onScroll);
  }, []);

  // The menu covers the page: stop the smooth wheel scrolling under it and move focus in and out.
  // The state is flushed before moving focus, because the focus target may be hidden until then.
  const setMenu = (next: boolean) => {
    flushSync(() => setOpen(next));
    if (next) { window.motionKit?.wheel?.stop(); closeButton.current?.focus(); }
    else { window.motionKit?.wheel?.start(); openButton.current?.focus(); }
  };
  const setMenuRef = useRef(setMenu);
  setMenuRef.current = setMenu;

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenuRef.current(false); };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [open]);

  const classes = [hidden ? 'is-hidden' : '', onDark ? 'is-on-dark' : ''].filter(Boolean).join(' ');
  // Like classList.toggle, an emptied class attribute stays in the DOM as class="".
  if (classes) hadClass.current = true;
  return (
    <header id="navigation" data-8b-section="navigation" className={classes || (hadClass.current ? '' : undefined)} ref={nav}>
      <a className="nav__logo" href="#opening" aria-label="Sixpenny Hardware, back to the top">
        <span className="nav__word">Sixpenny</span>
        <span className="nav__mark" aria-hidden="true">6d</span>
      </a>
      {" "}
      <nav aria-label="Main">
        <ul className="nav__links">
          <li>
            <a className="m-btn-3" href="#departments">
              <span className="m-btn-3__label">Departments</span>
            </a>
          </li>
          <li>
            <a className="m-btn-3" href="#counter">
              <span className="m-btn-3__label">Counter</span>
            </a>
          </li>
          <li>
            <a className="m-btn-3" href="#classes">
              <span className="m-btn-3__label">Classes</span>
            </a>
          </li>
          <li>
            <a className="m-btn-3" href="#hire">
              <span className="m-btn-3__label">Tool hire</span>
            </a>
          </li>
          <li>
            <a className="m-btn-3" href="#visit">
              <span className="m-btn-3__label">Visit</span>
            </a>
          </li>
        </ul>
      </nav>
      {" "}
      <a className="m-btn-3 nav__status" href="#visit">
        <span className="m-btn-3__label">Open 7 days</span>
      </a>
      {" "}
      <button className="m-btn-3 nav__menu" type="button" aria-expanded={open} aria-controls="menu" ref={openButton} onClick={() => setMenu(true)}>
        <span className="m-btn-3__label">Menu</span>
      </button>
      {" "}
      <div id="menu" className="menu" hidden={!open} onClick={event => { if ((event.target as HTMLElement).closest('a')) setMenu(false); }}>
        <div className="menu__top">
          <span className="m-text-7">Sixpenny Hardware</span>
          {" "}
          <button className="m-round menu__close" type="button" aria-label="Close the menu" ref={closeButton} onClick={() => setMenu(false)}>
            <span className="m-round__icon" aria-hidden="true" />
          </button>
        </div>
        <ul className="menu__list m-text-3">
          <li>
            <a href="#departments">Departments</a>
          </li>
          <li>
            <a href="#counter">At the counter</a>
          </li>
          <li>
            <a href="#classes">Saturday classes</a>
          </li>
          <li>
            <a href="#hire">Tool hire</a>
          </li>
          <li>
            <a href="#visit">Visit the shop</a>
          </li>
        </ul>
        <div className="menu__foot m-text">
          <a data-8b-placeholder="phone" className="m-link" href="tel:01130000000">0113 000 0000</a>
          {" "}
          <span>1 Example Road, Northfield</span>
        </div>
      </div>
    </header>
  );
}
