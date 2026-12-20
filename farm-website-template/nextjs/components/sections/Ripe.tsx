/** whats-ripe: list of six crops in huge type, each with season, place in the farm, a handwritten status and a round photo (animation: scene:ripe-lens) */
export default function Ripe() {
  return (
    <section id="ripe" data-8b-section="whats-ripe">
      <div className="ripe__head">
        <h2 className="ripe__title m-text-3">What's ripe</h2>
        <p className="ripe__note m-text-4" data-8b-motion="write" data-8b-enter="92%">chalked on the board at the gate each morning</p>
        <p className="ripe__lead m-text-5">Six crops from late May until the first frost. A flag at the end of each row tells you whether it's open today.</p>
      </div>
      <ol className="ripe__list" data-8b-items="">
        <li className="ripe__row">
          <span className="ripe__rule" data-8b-motion="rule" data-8b-enter="92%" aria-hidden="true" />
          {" "}
          <h3 className="ripe__name m-text-6">Strawberries</h3>
          <div className="ripe__details">
            <dl className="ripe__meta">
              <div className="ripe__pair">
                <dt className="m-text-2">Season</dt>
                <dd className="m-text">Late May to early August</dd>
              </div>
              <div className="ripe__pair">
                <dt className="m-text-2">Where</dt>
                <dd className="m-text">Rows 3 to 7, the low field</dd>
              </div>
            </dl>
            <p className="ripe__status m-text-4" data-8b-motion="write" data-8b-enter="92%">picking now</p>
          </div>
          <figure className="ripe__photo">
            <img src="https://images.unsplash.com/photo-1769282096444-6ddc76d8a271?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8c3RyYXdiZXJyeSUyMGZpZWxkJTIwcm93c3xlbnwxfDB8fHwxNzkxNTU2NDIyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=200&amp;q=60" alt="Ripe strawberries hanging over black mulch between rows of plants" width="1600" height="1067" loading="lazy" />
          </figure>
        </li>
        <li className="ripe__row">
          <span className="ripe__rule" data-8b-motion="rule" data-8b-enter="92%" aria-hidden="true" />
          {" "}
          <h3 className="ripe__name m-text-6">Raspberries</h3>
          <div className="ripe__details">
            <dl className="ripe__meta">
              <div className="ripe__pair">
                <dt className="m-text-2">Season</dt>
                <dd className="m-text">Mid June to late September</dd>
              </div>
              <div className="ripe__pair">
                <dt className="m-text-2">Where</dt>
                <dd className="m-text">The cane rows by the pond</dd>
              </div>
            </dl>
            <p className="ripe__status m-text-4" data-8b-motion="write" data-8b-enter="92%">from Saturday</p>
          </div>
          <figure className="ripe__photo">
            <img src="https://images.unsplash.com/photo-1728924801306-95c9957cf3a5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fHJhc3BiZXJyeSUyMGJ1c2h8ZW58MXwwfHx8MTc5MTU1NjQzMnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=200&amp;q=60" alt="Red raspberries on a cane in summer light" width="1600" height="1067" loading="lazy" />
          </figure>
        </li>
        <li className="ripe__row">
          <span className="ripe__rule" data-8b-motion="rule" data-8b-enter="92%" aria-hidden="true" />
          {" "}
          <h3 className="ripe__name m-text-6">Cherries</h3>
          <div className="ripe__details">
            <dl className="ripe__meta">
              <div className="ripe__pair">
                <dt className="m-text-2">Season</dt>
                <dd className="m-text">Most of July</dd>
              </div>
              <div className="ripe__pair">
                <dt className="m-text-2">Where</dt>
                <dd className="m-text">The old orchard, low trees, no ladders</dd>
              </div>
            </dl>
            <p className="ripe__status m-text-4" data-8b-motion="write" data-8b-enter="92%">early July</p>
          </div>
          <figure className="ripe__photo">
            <img src="https://images.unsplash.com/photo-1628101721835-bb1c2b775aad?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Y2hlcnJpZXMlMjBvbiUyMHRyZWV8ZW58MXwwfHx8MTc5MTU1NjQzNHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=200&amp;q=60" alt="Dark red cherries hanging among green leaves" width="1600" height="1067" loading="lazy" />
          </figure>
        </li>
        <li className="ripe__row">
          <span className="ripe__rule" data-8b-motion="rule" data-8b-enter="92%" aria-hidden="true" />
          {" "}
          <h3 className="ripe__name m-text-6">Plums</h3>
          <div className="ripe__details">
            <dl className="ripe__meta">
              <div className="ripe__pair">
                <dt className="m-text-2">Season</dt>
                <dd className="m-text">Mid August to mid September</dd>
              </div>
              <div className="ripe__pair">
                <dt className="m-text-2">Where</dt>
                <dd className="m-text">The top orchard, Victoria and Opal</dd>
              </div>
            </dl>
            <p className="ripe__status m-text-4" data-8b-motion="write" data-8b-enter="92%">late summer</p>
          </div>
          <figure className="ripe__photo">
            <img src="https://images.unsplash.com/photo-1762328868487-3054874f5361?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8cGx1bXMlMjBvbiUyMGJyYW5jaHxlbnwxfDB8fHwxNzkxNTU2NDQ2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=200&amp;q=60" alt="Three ripe plums on a branch" width="1600" height="1067" loading="lazy" />
          </figure>
        </li>
        <li className="ripe__row">
          <span className="ripe__rule" data-8b-motion="rule" data-8b-enter="92%" aria-hidden="true" />
          {" "}
          <h3 className="ripe__name m-text-6">Apples</h3>
          <div className="ripe__details">
            <dl className="ripe__meta">
              <div className="ripe__pair">
                <dt className="m-text-2">Season</dt>
                <dd className="m-text">September and October</dd>
              </div>
              <div className="ripe__pair">
                <dt className="m-text-2">Where</dt>
                <dd className="m-text">The top orchard, eleven varieties</dd>
              </div>
            </dl>
            <p className="ripe__status m-text-4" data-8b-motion="write" data-8b-enter="92%">from September</p>
          </div>
          <figure className="ripe__photo">
            <img src="https://images.unsplash.com/photo-1694251381423-4dca93cf8670?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8YXBwbGUlMjBvcmNoYXJkJTIwcGlja2luZ3xlbnwxfDB8fHwxNzkxNTU2NDQ4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=200&amp;q=60" alt="A hand picking a red apple from a tree" width="1600" height="1067" loading="lazy" />
          </figure>
        </li>
        <li className="ripe__row">
          <span className="ripe__rule" data-8b-motion="rule" data-8b-enter="92%" aria-hidden="true" />
          {" "}
          <h3 className="ripe__name m-text-6">Pumpkins</h3>
          <div className="ripe__details">
            <dl className="ripe__meta">
              <div className="ripe__pair">
                <dt className="m-text-2">Season</dt>
                <dd className="m-text">The last three weeks of October</dd>
              </div>
              <div className="ripe__pair">
                <dt className="m-text-2">Where</dt>
                <dd className="m-text">The barn field</dd>
              </div>
            </dl>
            <p className="ripe__status m-text-4" data-8b-motion="write" data-8b-enter="92%">half-term</p>
          </div>
          <figure className="ripe__photo">
            <img src="https://images.unsplash.com/photo-1711567740999-e67c001dd7e9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjF8fHB1bXBraW4lMjBwYXRjaHxlbnwxfDB8fHwxNzkxNTU2NDQ5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=200&amp;q=60" alt="Orange and white pumpkins piled on straw" width="1600" height="1067" loading="lazy" />
          </figure>
        </li>
      </ol>
    </section>
  );
}
