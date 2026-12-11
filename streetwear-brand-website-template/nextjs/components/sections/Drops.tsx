import type { CSSProperties } from 'react';

/** drop calendar: five dated drops in a list, the next one highlighted, each with a name, mood badge, piece count and a Remind me link (animation: scene:drops-marker) */
export default function Drops() {
  return (
    <section id="drops" data-8b-section="drop calendar">
      <div className="ds-head">
        <h2 className="m-text-2">Drop<br />calendar</h2>
        <p className="m-text-7">New ink lands every other Friday at 6 pm CET. Sold-out drops never come back.</p>
        {" "}
        <svg viewBox="0 0 120 50" aria-hidden="true" data-8b-motion="scrawl" data-8b-enter="85.9%" style={{ '--scrawl-len': "143px" } as CSSProperties}>
          <path d="M4 10c30 4 70 12 100 30M88 42l18 0-6-16" />
        </svg>
      </div>
      <div className="ds-board">
        <ol className="ds-list" data-8b-items=":scope > li">
          <li className="ds-row" data-next="">
            <time className="ds-date m-text-3" dateTime="2026-10-09">09 Oct</time>
            <span className="m-text-6">Loud Weather, part two</span>
            <span className="m-badge">Rainy</span>
            <span className="ds-count m-text-5">8 pieces</span>
            <a className="m-link" href="#contact">
              <span className="m-link__label">Remind me</span>
              <svg className="m-link__line" viewBox="0 0 120 10" preserveAspectRatio="none" aria-hidden="true">
                <path d="M2 6c14-5 22 4 36 0s24-5 38 0 26 4 42-1" />
              </svg>
            </a>
          </li>
          <li className="ds-row">
            <time className="ds-date m-text-3" dateTime="2026-10-23">23 Oct</time>
            <span className="m-text-6">Night Bus</span>
            <span className="m-badge">Sleepy</span>
            <span className="ds-count m-text-5">6 pieces</span>
            <a className="m-link" href="#contact">
              <span className="m-link__label">Remind me</span>
              <svg className="m-link__line" viewBox="0 0 120 10" preserveAspectRatio="none" aria-hidden="true">
                <path d="M2 6c14-5 22 4 36 0s24-5 38 0 26 4 42-1" />
              </svg>
            </a>
          </li>
          <li className="ds-row">
            <time className="ds-date m-text-3" dateTime="2026-11-06">06 Nov</time>
            <span className="m-text-6">Paper Planes</span>
            <span className="m-badge">Restless</span>
            <span className="ds-count m-text-5">10 pieces</span>
            <a className="m-link" href="#contact">
              <span className="m-link__label">Remind me</span>
              <svg className="m-link__line" viewBox="0 0 120 10" preserveAspectRatio="none" aria-hidden="true">
                <path d="M2 6c14-5 22 4 36 0s24-5 38 0 26 4 42-1" />
              </svg>
            </a>
          </li>
          <li className="ds-row">
            <time className="ds-date m-text-3" dateTime="2026-11-20">20 Nov</time>
            <span className="m-text-6">Kind of Blue</span>
            <span className="m-badge">Soft</span>
            <span className="ds-count m-text-5">7 pieces</span>
            <a className="m-link" href="#contact">
              <span className="m-link__label">Remind me</span>
              <svg className="m-link__line" viewBox="0 0 120 10" preserveAspectRatio="none" aria-hidden="true">
                <path d="M2 6c14-5 22 4 36 0s24-5 38 0 26 4 42-1" />
              </svg>
            </a>
          </li>
          <li className="ds-row">
            <time className="ds-date m-text-3" dateTime="2026-12-04">04 Dec</time>
            <span className="m-text-6">Snow Doodles</span>
            <span className="m-badge">Cosy</span>
            <span className="ds-count m-text-5">9 pieces</span>
            <a className="m-link" href="#contact">
              <span className="m-link__label">Remind me</span>
              <svg className="m-link__line" viewBox="0 0 120 10" preserveAspectRatio="none" aria-hidden="true">
                <path d="M2 6c14-5 22 4 36 0s24-5 38 0 26 4 42-1" />
              </svg>
            </a>
          </li>
        </ol>
        {" "}
        <span className="ds-mark" aria-hidden="true" />
      </div>
    </section>
  );
}
