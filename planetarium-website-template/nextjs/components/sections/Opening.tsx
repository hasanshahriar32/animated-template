import OffscreenSection from '@/components/ui/OffscreenSection';

/** opening: a night field with a thin ring, rays and a small glowing dot orbiting it behind one big statement, a paragraph and two actions (animation: scene:opening) */
export default function Opening() {
  return (
    <OffscreenSection id="opening" data-8b-section="opening" aria-labelledby="opening-title">
      <div className="op__stage" aria-hidden="true">
        <div className="op__night" />
        <div className="op__sky" />
        <div className="op__ring">
          <div className="op__ring-in">
            <div className="op__orbit">
              <span className="op__dot" />
            </div>
          </div>
        </div>
        <div className="op__rays" />
      </div>
      <div className="op__screen op__screen--2">
        <h1 className="op__statement m-text-3" id="opening-title">When the lights go down, the ceiling goes too.</h1>
        <div className="op__more">
          <p className="m-text-7">The house lights fade over ninety seconds, the seats lean back thirty degrees, and then there is only sky: nine thousand stars, each one placed where it really stands above the city tonight.</p>
          <div className="op__actions">
            <a className="m-btn" href="#shows">
              <span className="m-btn__label">See tonight’s shows</span>
            </a>
            {" "}
            <a className="m-link" href="#journey">Follow the journey</a>
          </div>
        </div>
      </div>
    </OffscreenSection>
  );
}
