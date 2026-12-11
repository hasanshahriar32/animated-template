/** voices: "Why they keep coming back": one large quote and two smaller ones, portraits in tab frames and handwritten names over a yellow stroke */
export default function Voices() {
  return (
    <section id="voices" data-8b-section="voices">
      <div className="wrap voices__grid">
        <h2 className="m-text-2 voices__title">Why they keep coming back</h2>
        <figure className="voice voice--main">
          <div className="m-tab voice__photo" data-8b-motion="rise" data-8b-enter="86%">
            <img loading="lazy" src="https://images.unsplash.com/photo-1761168026167-2309a979e1c8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8d29tYW4lMjBibHVlJTIwd2FsbCUyMHBvcnRyYWl0fGVufDF8MXx8fDE3OTE0NTUzMTZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=500&amp;q=60" width="4000" height="5000" alt="A smiling woman in a blue dress against an orange wall" />
          </div>
          <div>
            <svg className="voice__qmark" viewBox="0 0 26 22" aria-hidden="true">
              <path d="M0 22V12.6C0 5.4 3.5 1.2 10.2 0l1.1 2.9C7.6 4 5.8 6.4 5.6 10H11v12H0Zm14.7 0V12.6C14.7 5.4 18.2 1.2 24.9 0L26 2.9c-3.7 1.1-5.5 3.5-5.7 7.1h5.4v12H14.7Z" />
            </svg>
            {" "}
            <blockquote>
              <p className="m-text-8">I moved here at sixty-three and knew nobody. Now I know who takes two sugars, who is learning English and who can fix a radio.</p>
            </blockquote>
            <figcaption>
              <span className="m-text-6 m-mark" data-8b-motion="highlight" data-8b-enter="86%">Grace O.</span>
              <span className="m-text-4">Tea table, Shawlands, since 2023</span>
            </figcaption>
          </div>
        </figure>
        <div className="voices__side" data-8b-items=":scope > .voice">
          <figure className="voice voice--small">
            <div className="m-tab-2 voice__photo" data-8b-motion="rise" data-8b-enter="86%">
              <img loading="lazy" src="https://images.unsplash.com/photo-1768244016593-8ca75b15bc92?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fHNtaWxpbmclMjB3b21hbiUyMGJsdWUlMjBiYWNrZ3JvdW5kfGVufDF8MXx8fDE3OTE0NTUzNDJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=190&amp;q=60" width="4000" height="6000" alt="A smiling woman holding her phone outdoors" />
            </div>
            <div>
              <blockquote>
                <p className="m-text">I give one Tuesday hour. The P3 I read with now corrects how I pronounce the dinosaurs.</p>
              </blockquote>
              <figcaption>
                <span className="m-text-6 m-mark" data-8b-motion="highlight" data-8b-enter="86%">Priya K.</span>
                <span className="m-text-4">Reading club, Partick</span>
              </figcaption>
            </div>
          </figure>
          <figure className="voice voice--small">
            <div className="m-tab voice__photo" data-8b-motion="rise" data-8b-enter="86%">
              <img loading="lazy" src="https://images.unsplash.com/photo-1760411070204-1437a1eb4249?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTZ8fG1hbiUyMGJsdWUlMjB3YWxsJTIwcG9ydHJhaXQlMjBzbWlsaW5nfGVufDF8MXx8fDE3OTE0NTUzNzB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=190&amp;q=60" width="5464" height="8192" alt="A smiling man in a beanie and jacket" />
            </div>
            <div>
              <blockquote>
                <p className="m-text">Fixing a kettle takes twenty minutes. The rest of the evening is the best conversation in Dennistoun.</p>
              </blockquote>
              <figcaption>
                <span className="m-text-6 m-mark" data-8b-motion="highlight" data-8b-enter="86%">Callum R.</span>
                <span className="m-text-4">Repair night, Dennistoun</span>
              </figcaption>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
