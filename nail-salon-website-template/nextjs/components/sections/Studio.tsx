/** studio: a photo of the waiting corner in a sticky frame beside three glass notes (demo: The sofa, The side table, The long window) (animation: scene:studio) */
export default function Studio() {
  return (
    <section className="studio" id="studio" data-8b-section="studio">
      <div className="wrap studio__grid">
        <div className="studio__notes">
          <div className="studio__intro">
            <h2 className="m-text-2" data-8b-motion="rise" data-8b-split="lines">The room on Example Street</h2>
            <p className="m-text-4">Six tables along one long window, a low sofa for waiting and nothing louder than a murmur. Weekday mornings from ten to eleven are talk-free.</p>
          </div>
          <ol className="studio__list" data-8b-items=":scope > .note">
            <li className="note m-surface-3">
              <h3 className="m-text-5">The sofa</h3>
              <p className="m-text">Wait here with tea, or bring a friend along: the second chair at every table is for them.</p>
            </li>
            <li className="note m-surface-3">
              <h3 className="m-text-5">The side table</h3>
              <p className="m-text">Pot tea, oat milk and a dish of clementines. Your hands stay free while the lamp does its work.</p>
            </li>
            <li className="note m-surface-3">
              <h3 className="m-text-5">The long window</h3>
              <p className="m-text">Daylight from nine until four, so the colour you choose is the colour you will see outside.</p>
            </li>
          </ol>
        </div>
        <div className="studio__frame-col">
          <figure className="studio__frame">
            <img src="https://images.unsplash.com/photo-1611211235015-e2e3a7d09e97?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8YmVhdXR5JTIwc2Fsb24lMjBpbnRlcmlvcnxlbnwxfDB8fHwxNzkxNDEwMzgxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=900&amp;q=60" alt="The studio's waiting corner: a pale sofa with orange cushions, a small table with a cup and a tall plant by the window" width="1600" height="1087" loading="lazy" />
          </figure>
        </div>
      </div>
    </section>
  );
}
