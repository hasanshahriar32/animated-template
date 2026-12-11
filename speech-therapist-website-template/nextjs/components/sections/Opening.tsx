import OpeningSection from '@/components/ui/OpeningSection';

/** opening: a sky-blue panel with the h1, a short lead and a Book a free call button (animation: scene:opening) */
export default function Opening() {
  return (
    <OpeningSection>
      <div className="op__sky" aria-hidden="true">
        <span className="op__field op__field--1" />
        <span className="op__field op__field--2" />
      </div>
      <div className="op__second l-wrap">
        <h1 className="op__statement m-text-2">Your child has so much to say. We help the words find their way out — together.</h1>
        <p className="op__lead m-text-5">Most children we meet are simply on their own timetable. Some need more help. Either way, after one visit you'll know where you stand and what to do next.</p>
        <p className="op__cta">
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Book a free call</span>
            <svg className="m-btn__icon" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M2 8h11M9 4l4 4-4 4" />
            </svg>
          </a>
        </p>
      </div>
    </OpeningSection>
  );
}
