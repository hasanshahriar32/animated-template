'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

/** The header element: solid and hidden marks follow the scroll, the menu overlay opens from the menu button. */
export default function SiteHeader({ children, menu }: { children: ReactNode; menu: ReactNode }) {
  const headerRef = useRef<HTMLElement>(null);
  const openRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const openNow = useRef(false);
  const focusTarget = useRef<'open' | 'close' | null>(null);

  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      setSolid(y > 80);
      if (y > last + 1 && y > 160 && !openNow.current) setHidden(true);
      else if (y < last - 1 || y <= 160) setHidden(false);
      last = y;
      ticking = false;
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const target = focusTarget.current;
    focusTarget.current = null;
    if (target === 'close') menuRef.current?.querySelector<HTMLElement>('.mn-close')?.focus();
    else if (target === 'open') openRef.current?.focus();
  }, [open]);

  const setMenu = (state: boolean) => {
    openNow.current = state;
    focusTarget.current = state ? 'close' : 'open';
    setOpen(state);
    if (state) window.motionKit?.wheel?.stop?.(); else window.motionKit?.wheel?.start?.();
  };

  return (
    <header ref={headerRef} id="header" data-8b-section="navigation" data-solid={solid ? '' : undefined} data-hidden={hidden ? '' : undefined} onFocus={() => setHidden(false)}>
      {children}
      <button ref={openRef} className="m-icon hd-menu" type="button" aria-expanded={open} aria-controls="menu" onClick={() => setMenu(true)}>
        <span className="visually-hidden">Open menu</span>
        <span className="m-icon__glyph" aria-hidden="true" />
      </button>
      {" "}
      <div
        ref={menuRef}
        id="menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        hidden={!open}
        onKeyDown={event => { if (event.key === 'Escape') setMenu(false); }}
        onClick={event => {
          const target = event.target as Element;
          if (target.closest('a')) { openNow.current = false; setOpen(false); window.motionKit?.wheel?.start?.(); }
          else if (target.closest('.mn-close')) setMenu(false);
        }}
      >
        {menu}
      </div>
    </header>
  );
}
