'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/** The ribbon of the tinker table: measures the cards and draws the path through them, then publishes the stops and the ball position. */
export default function TinkerRun({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const run = ref.current;
    if (!run) return;
    const svg = run.querySelector<SVGSVGElement>('.tk-ribbon');
    const path = svg?.querySelector('path');
    const sessions = [...run.querySelectorAll<HTMLElement>('.tk-session')];
    if (!svg || !path || !sessions.length) return;
    const build = () => {
      const box = run.getBoundingClientRect();
      const w = run.clientWidth, h = run.clientHeight;
      if (!w || !h) return;
      svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
      const mid = w / 2;
      const anchors = sessions.map(session => {
        const r = (session.querySelector('.tk-card') || session).getBoundingClientRect();
        const left = r.left - box.left, right = r.right - box.left;
        const onLeft = (left + right) / 2 < mid;
        return { x: onLeft ? right - 8 : left + 8, y: r.top - box.top + r.height * .45, onLeft };
      });
      const first = anchors[0], last = anchors[anchors.length - 1];
      if (!first || !last) return;
      const single = anchors.every(a => a.onLeft === first.onLeft);
      const bulge = single ? Math.max(14, first.x * .62) : 0;
      const points = [{ x: single ? first.x - bulge : mid, y: 0 }, ...anchors, { x: single ? last.x - bulge : mid, y: h }];
      const start = points[0];
      if (!start) return;
      const prefixes: string[] = [];
      let d = `M${start.x.toFixed(1)} ${start.y.toFixed(1)}`;
      for (let i = 1; i < points.length; i++) {
        const a = points[i - 1], b = points[i];
        if (!a || !b) continue;
        const dy = (b.y - a.y) * .55;
        const ax = i === 1 ? a.x : a.x - bulge, bx = i === points.length - 1 ? b.x : b.x - bulge;
        d += ` C${ax.toFixed(1)} ${(a.y + dy).toFixed(1)} ${bx.toFixed(1)} ${(b.y - dy).toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
        prefixes.push(d);
      }
      const lengths = prefixes.map(prefix => { path.setAttribute('d', prefix); return path.getTotalLength(); });
      path.setAttribute('d', d);
      const total = lengths[lengths.length - 1] || 1;
      run.dataset.stops = anchors.map((_, i) => ((lengths[i] ?? 0) / total).toFixed(4)).join(',');
      const end = points[points.length - 1];
      if (!end) return;
      run.style.setProperty('--ball-x', `${end.x}px`);
      run.style.setProperty('--ball-y', `${end.y}px`);
    };
    build();
    const observer = new ResizeObserver(build);
    observer.observe(run);
    return () => observer.disconnect();
  }, []);

  return <div className="tk-run u-wrap" ref={ref}>{children}</div>;
}
