'use client';

import { Fragment, useEffect, useState } from 'react';
import type { CSSProperties } from 'react';

const TABS = [
  { href: '#packs', label: 'Hale', style: { '--l-tab-i': '0', '--m-tab-ground': 'var(--color-2)' } },
  { href: '#packs', label: 'Repeats', style: { '--l-tab-i': '1', '--m-tab-ground': 'var(--color-4)' } },
  { href: '#clinic', label: 'Clinic', style: { '--l-tab-i': '2', '--m-tab-ground': 'var(--color-5)' } },
  { href: '#shop', label: 'Shop', style: { '--l-tab-i': '3', '--m-tab-ground': 'var(--color-6)' } },
  { href: '#people', label: 'People', style: { '--l-tab-i': '4', '--m-tab-ground': 'var(--color-7)' } },
  { href: '#contact', label: 'Visit', style: { '--l-tab-i': '5', '--m-tab-ground': 'var(--color-8)', '--m-tab-ink': 'var(--color-2)' } }
];

/** the strip of file tabs: marks the tab of the section that has scrolled under the header */
export default function NavTabs() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const nav = document.getElementById('site-nav');
    if (!nav) return;
    let ticking = false;
    let frame = 0;
    const update = () => {
      ticking = false;
      const line = nav.offsetHeight + 4;
      let current: HTMLElement | null = null;
      document.querySelectorAll<HTMLElement>('[data-tab]').forEach(el => { if (el.getBoundingClientRect().top <= line) current = el; });
      const found = current as HTMLElement | null;
      setIndex(found ? +(found.dataset.tab ?? 0) : 0);
    };
    const onScroll = () => { if (!ticking) { ticking = true; frame = requestAnimationFrame(update); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', update);
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', update);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <nav className="nav__tabs" aria-label="Sections" data-8b-items=":scope > a" data-8b-fixed="6">
      {TABS.map((tab, i) => (
        <Fragment key={i}>
          {i > 0 ? ' ' : null}
          <a className="m-tab l-tab" href={tab.href} style={tab.style as CSSProperties} aria-current={i === index ? 'true' : undefined}>{tab.label}</a>
        </Fragment>
      ))}
    </nav>
  );
}
