/** finishes: six finishes as cards with photo, name, a line and a from-price (demo: Glass, Chrome, Milk, Bare, Duo, Sculpt), sliding through a window in frosted glass (animation: scene:finishes) */
export default function Finishes() {
  return (
    <section className="finishes" id="finishes" data-8b-section="finishes">
      <div className="finishes__stage">
        <div className="wrap finishes__head">
          <h2 className="m-text-2" data-8b-motion="rise" data-8b-split="lines">Six finishes, one gloss</h2>
          <p className="m-text-4">Every set starts on the same clear base. What changes is what we lay inside the glass, and how many layers it takes.</p>
        </div>
        <ol className="finishes__track" data-8b-items=":scope > .finish">
          <li className="finish">
            <figure className="finish__photo">
              <img src="https://images.unsplash.com/photo-1645566372784-7d017ad7643b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8cmVkJTIwbmFpbHN8ZW58MXwxfHx8MTc5MTQxMDQxMHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=650&amp;q=60" alt="Long almond nails in deep glossy red against a black ground" width="1200" height="1800" loading="lazy" />
            </figure>
            <div className="finish__text">
              <h3 className="m-text-5">Glass</h3>
              <p className="m-text">Sheer, high-shine colour in three passes, so the light goes through it and back.</p>
              <p className="m-text-3 finish__price">From £42</p>
            </div>
          </li>
          <li className="finish">
            <figure className="finish__photo">
              <img src="https://images.unsplash.com/photo-1736434518489-0eb84070017f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8bWFuaWN1cmV8ZW58MXwxfHx8MTc5MTQxMDQxMXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=650&amp;q=60" alt="A hand with silver chrome almond nails in front of orange marigolds" width="1200" height="1800" loading="lazy" />
            </figure>
            <div className="finish__text">
              <h3 className="m-text-5">Chrome</h3>
              <p className="m-text">Pigment powder buffed into the last layer: liquid metal, sealed completely flat.</p>
              <p className="m-text-3 finish__price">From £52</p>
            </div>
          </li>
          <li className="finish">
            <figure className="finish__photo">
              <img src="https://images.unsplash.com/photo-1754799670410-b282791342c3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTh8fG1hbmljdXJlfGVufDF8MXx8fDE3OTE0MTA0MTF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=650&amp;q=60" alt="Two hands in white sleeves with milky white nails and small painted hearts" width="1200" height="1500" loading="lazy" />
            </figure>
            <div className="finish__text">
              <h3 className="m-text-5">Milk</h3>
              <p className="m-text">Soft white suspended in clear gel, with hand-painted details floating on top.</p>
              <p className="m-text-3 finish__price">From £48</p>
            </div>
          </li>
          <li className="finish">
            <figure className="finish__photo">
              <img src="https://images.unsplash.com/photo-1643648854897-7b5845b4c04c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTd8fG1hbmljdXJlfGVufDF8MXx8fDE3OTE0MTA0MTF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=650&amp;q=60" alt="A relaxed hand with short nude nails resting on white fur" width="1200" height="1915" loading="lazy" />
            </figure>
            <div className="finish__text">
              <h3 className="m-text-5">Bare</h3>
              <p className="m-text">Builder gel tinted to your own nail: strength and shape without looking done.</p>
              <p className="m-text-3 finish__price">From £45</p>
            </div>
          </li>
          <li className="finish">
            <figure className="finish__photo">
              <img src="https://images.unsplash.com/photo-1754799670312-8e7da8e40ad7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fG1hbmljdXJlfGVufDF8MXx8fDE3OTE0MTA0MTF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=650&amp;q=60" alt="Hands with nails in navy, gold and white, each one different" width="1200" height="1500" loading="lazy" />
            </figure>
            <div className="finish__text">
              <h3 className="m-text-5">Duo</h3>
              <p className="m-text">Two colours on each hand, set side by side or one laid inside the other.</p>
              <p className="m-text-3 finish__price">From £50</p>
            </div>
          </li>
          <li className="finish">
            <figure className="finish__photo">
              <img src="https://images.unsplash.com/photo-1777287852750-53eb2ca506e9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fG5haWwlMjBhcnR8ZW58MXwwfHx8MTc5MTQxMDM4MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1140&amp;q=60" alt="Long sculpted pointed nails with red ombre and fine silver lines" width="1200" height="855" loading="lazy" />
            </figure>
            <div className="finish__text">
              <h3 className="m-text-5">Sculpt</h3>
              <p className="m-text">Length built in gel on a form, filed by hand, then painted layer by layer.</p>
              <p className="m-text-3 finish__price">From £68</p>
            </div>
          </li>
        </ol>
        <div className="finishes__frost" aria-hidden="true">
          <span className="finishes__glass finishes__glass--left" />
          <span className="finishes__frame" />
          <span className="finishes__glass finishes__glass--right" />
        </div>
      </div>
    </section>
  );
}
