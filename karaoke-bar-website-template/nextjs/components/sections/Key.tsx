/** key: dark held staff of seven lines (Up three to Down three) with a lyric that steps up one line at a time as you scroll (animation: scene:key) */
export default function Key() {
  return (
    <section id="key" data-8b-section="key">
      <div className="ky-head">
        <h2 className="m-text-3" data-8b-motion="sing" data-8b-split="words" data-sing-from="color-4">Any song, in your key</h2>
        <p className="m-text-5">Every remote moves a song up or down by three semitones without slowing it down. Drop it for a first go. Take it up for the last chorus.</p>
      </div>
      <div className="ky-track">
        <div className="ky-stage">
          <div className="ky-board">
            <ol className="ky-staff" aria-label="Key settings on the remote" data-8b-items="" data-8b-fixed="7">
              <li className="m-text-4">Up three</li>
              <li className="m-text-4">Up two</li>
              <li className="m-text-4">Up one</li>
              <li className="m-text-4">Original key</li>
              <li className="m-text-4">Down one</li>
              <li className="m-text-4">Down two</li>
              <li className="m-text-4">Down three</li>
            </ol>
            <p className="m-text-3 ky-line">Take it up for the last chorus</p>
          </div>
        </div>
      </div>
    </section>
  );
}
