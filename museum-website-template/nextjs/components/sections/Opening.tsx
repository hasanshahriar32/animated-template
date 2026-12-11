import PausableSection from '@/components/ui/PausableSection';

/** opening: a hand-coloured bird plate tinted amber across the screen, beside a text panel with the h1, a button and a specimen label (animation: scene:opening) */
export default function Opening() {
  return (
    <PausableSection id="opening" data-8b-section="opening" className="l-grid">
      <div className="op-stage">
        <div className="op-ink">
          <div className="op-plate">
            <div className="op-plate-in">
              <img src="https://images.unsplash.com/photo-1737913465394-acbbfdec1815?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTh8fGJpcmQlMjBlbmdyYXZpbmclMjBpbGx1c3RyYXRpb258ZW58MXwwfHx8MTc5MTQ1NTM5M3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1350&q=60" alt="Hand-coloured plate of a purple jackdaw standing on a rock, its beak open" width="1600" height="1052" fetchPriority="high" />
            </div>
            <span className="op-head" />
          </div>
        </div>
        <div className="op-lensbox" aria-hidden="true">
          <div className="op-lens">
            <span className="op-lens__base" />
            {" "}
            <span className="op-lens__warm" />
            {" "}
            <div className="op-lens__fix">
              <div className="op-plate">
                <div className="op-plate-in">
                  <img src="https://images.unsplash.com/photo-1737913465394-acbbfdec1815?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTh8fGJpcmQlMjBlbmdyYXZpbmclMjBpbGx1c3RyYXRpb258ZW58MXwwfHx8MTc5MTQ1NTM5M3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1350&q=60" alt="" width="1600" height="1052" />
                </div>
              </div>
            </div>
          </div>
        </div>
        {" "}
        <span className="l-lines" aria-hidden="true" />
      </div>
      <div className="op-second">
        <div className="op-second__panel">
          <h1 className="m-text-4"><span className="m-stroke" aria-hidden="true" />Every specimen is a moment someone kept still.</h1>
          <p className="m-text">Since 1868 Wrenfield has gathered feathers, beetles, fossils, shells and seeds, each with a label saying who found it, where and when. Six halls show what the drawers hold; the rest waits in the stores for anyone who asks.</p>
          <p className="op-cta">
            <a className="m-btn" href="#visit">
              <span className="m-btn__icon" aria-hidden="true">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
                  <path d="M2 8h11M9 4l4 4-4 4" />
                </svg>
              </span>
              <span className="m-btn__label">Plan your visit</span>
            </a>
          </p>
          <dl className="m-surface op-label">
            <div className="m-surface__row">
              <dt className="m-text-2">Specimen</dt>
              <dd className="m-text">Purple jackdaw, <span lang="la">Monedula purpurea</span></dd>
              <span className="m-surface__rule" aria-hidden="true" />
            </div>
            <div className="m-surface__row">
              <dt className="m-text-2">Plate</dt>
              <dd className="m-text">Engraved and coloured by hand, London, 1832</dd>
              <span className="m-surface__rule" aria-hidden="true" />
            </div>
            <div className="m-surface__row">
              <dt className="m-text-2">Shown in</dt>
              <dd className="m-text">Hall 1, Flight · ground floor, east wing</dd>
              <span className="m-surface__rule" aria-hidden="true" />
            </div>
          </dl>
          <p>
            <a className="m-link" href="#halls">
              <span className="m-link__label">Walk the six halls</span>
            </a>
          </p>
        </div>
      </div>
    </PausableSection>
  );
}
