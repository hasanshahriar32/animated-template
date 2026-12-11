/** alumni: five comics who started at the open mic, portraits in a spotlight line-up (animation: scene:alumni) */
export default function Alumni() {
  return (
    <section id="alumni" data-8b-section="alumni">
      <div className="al__track">
        <div className="al__stage">
          <div className="al__head">
            <h2 className="m-text-2 al__title" data-8b-motion="arrowLine">
              <span className="ln">They bombed <svg className="ar ar--down" viewBox="0 0 32 42" aria-hidden="true"><path d="M16 1v38M2 25l14 14 14-14" /></svg></span>
              <span className="ln">here first</span>
            </h2>
            <p className="m-text-5 al__lead">Every one of them died on our Monday stage at least once. Then they came back the next Monday.</p>
          </div>
          <ol className="al__line" data-8b-items=":scope > .al__comic">
            <li className="al__comic">
              <figure className="m-frame al__pic">
                <img src="https://images.unsplash.com/photo-1643670872298-b4faf939ec26?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8d29tYW4lMjBwb3J0cmFpdCUyMGJsYWNrJTIwYW5kJTIwd2hpdGV8ZW58MXwxfHx8MTc5MTQ1NTUzMnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=280&amp;q=60" alt="Mae Tully, curly hair, in a dark cardigan" width="1600" height="2400" loading="lazy" />
              </figure>
              <h3 className="m-text-4 al__name">Mae Tully</h3>
              <p className="m-text al__story">First Fresh Meat in 2015: four minutes of silence. Now on her third national tour.</p>
            </li>
            <li className="al__comic">
              <figure className="m-frame al__pic">
                <img src="https://images.unsplash.com/photo-1598430173378-791c10ac39a0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjN8fHBlcnNvbiUyMGxhdWdoaW5nJTIwcG9ydHJhaXR8ZW58MXwxfHx8MTc5MTQ1NTUzMHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=280&amp;q=60" alt="Jess Okoro laughing in a black T-shirt" width="1600" height="2400" loading="lazy" />
              </figure>
              <h3 className="m-text-4 al__name">Jess Okoro</h3>
              <p className="m-text al__story">Forgot her closer in 2017 and did ten minutes about forgetting it. Now writes for television.</p>
            </li>
            <li className="al__comic">
              <figure className="m-frame al__pic">
                <img src="https://images.unsplash.com/photo-1615367840621-d387aef43326?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fHdvbWFuJTIwcG9ydHJhaXQlMjBibGFjayUyMGFuZCUyMHdoaXRlfGVufDF8MXx8fDE3OTE0NTU1MzJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" alt="Carla Venn in a black hat against a brick wall" width="1600" height="1998" loading="lazy" />
              </figure>
              <h3 className="m-text-4 al__name">Carla Venn</h3>
              <p className="m-text al__story">Heckled by her own dad in 2016. Now a regular on the radio panel shows.</p>
            </li>
            <li className="al__comic">
              <figure className="m-frame al__pic">
                <img src="https://images.unsplash.com/photo-1676439945755-a96669b89bac?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8bWFuJTIwcG9ydHJhaXQlMjBibGFjayUyMGFuZCUyMHdoaXRlfGVufDF8MXx8fDE3OTE0NTU1MzF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=280&amp;q=60" alt="Omid Farr resting his head on his hand" width="1600" height="2400" loading="lazy" />
              </figure>
              <h3 className="m-text-4 al__name">Omid Farr</h3>
              <p className="m-text al__story">Lost a roast battle to a nineteen-year-old in 2018. Now hosts our Sunday Roast.</p>
            </li>
            <li className="al__comic">
              <figure className="m-frame al__pic">
                <img src="https://images.unsplash.com/photo-1674147241560-80bc0ff56cd0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjJ8fG1hbiUyMHBvcnRyYWl0JTIwYmxhY2slMjBhbmQlMjB3aGl0ZXxlbnwxfDF8fHwxNzkxNDU1NTMxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" alt="Tariq Shah in a black and white portrait" width="1600" height="2000" loading="lazy" />
              </figure>
              <h3 className="m-text-4 al__name">Tariq Shah</h3>
              <p className="m-text al__story">Fell off the stage mid-punchline in 2014 and kept the bit. Now sells out the big rooms.</p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
