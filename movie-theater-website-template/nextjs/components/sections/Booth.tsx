/** booth: "Still on film": text about 35mm projection beside a film gate that steps four captioned frames between running sprocket columns (animation: scene:booth) */
export default function Booth() {
  return (
    <section id="booth" data-8b-section="booth" aria-labelledby="booth-title">
      <div className="booth__layout">
        <div className="booth__copy">
          <h2 className="m-text-3" id="booth-title">Still<br />on film</h2>
          <p className="m-text-7">Most cinemas threw their projectors out years ago. We kept two.</p>
          <p className="m-text">Every week at least one programme runs from a 35mm print: threaded by hand, checked on the rewind bench and changed over by a projectionist who watches for the cue marks. You will see the grain, and now and then a scratch. That is the point.</p>
          <ul className="m-pillrow booth__formats" data-8b-items=":scope > .m-pillrow__item">
            <li className="m-pillrow__item m-text-6">35mm</li>
            <li className="m-pillrow__sep" aria-hidden="true">//</li>
            <li className="m-pillrow__item m-text-6">16mm</li>
            <li className="m-pillrow__sep" aria-hidden="true">//</li>
            <li className="m-pillrow__item m-text-6">4K digital</li>
          </ul>
        </div>
        <div className="booth__run">
          <div className="booth__sticky">
            <div className="booth__gate">
              <div className="m-perf-2 booth__perf" aria-hidden="true">
                <i className="m-perf-2__track" />
              </div>
              <div className="booth__window">
                <ol className="booth__strip" data-8b-items=":scope > li" data-8b-fixed="4">
                  <li className="booth__frame">
                    <img src="https://images.unsplash.com/photo-1736066345902-9e0e7b12bb94?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTV8fDM1bW0lMjBmaWxtJTIwcHJvamVjdG9yfGVufDF8MHx8fDE3OTE0MDUwNTR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=750&amp;q=60" alt="A 35mm projector with its feed and take-up reels" width="1600" height="1201" loading="lazy" />
                    <p className="booth__caption m-text-5">Two projectors, built in 1979 and serviced every spring.</p>
                  </li>
                  <li className="booth__frame">
                    <img src="https://images.unsplash.com/photo-1627597986031-190cc8411372?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fDM1bW0lMjBmaWxtJTIwcHJvamVjdG9yfGVufDF8MHx8fDE3OTE0MDUwNTR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=840&amp;q=60" alt="A full reel of film mounted on the projector arm" width="1600" height="1067" loading="lazy" />
                    <p className="booth__caption m-text-5">A feature arrives as five reels. We splice them by hand.</p>
                  </li>
                  <li className="booth__frame">
                    <img src="https://images.unsplash.com/photo-1646687125253-204972edf687?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fDM1bW0lMjBmaWxtJTIwcHJvamVjdG9yfGVufDF8MHx8fDE3OTE0MDUwNTR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=850&amp;q=60" alt="Close-up of a projector lens and its gate" width="1600" height="1063" loading="lazy" />
                    <p className="booth__caption m-text-5">Each print gets the lens and masking its shape needs.</p>
                  </li>
                  <li className="booth__frame">
                    <img src="https://images.unsplash.com/photo-1606579335925-ea67bcbd09c7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjJ8fGZpbG0lMjByZWVsfGVufDF8MHx8fDE3OTE0MDUwNTV8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=840&amp;q=60" alt="Loops of film strip curling on a white bench" width="1600" height="1067" loading="lazy" />
                    <p className="booth__caption m-text-5">After the last show the print is checked, wound and sent back.</p>
                  </li>
                </ol>
                {" "}
                <i className="booth__shutter" aria-hidden="true" />
              </div>
              <div className="m-perf-2 booth__perf" aria-hidden="true">
                <i className="m-perf-2__track" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
