import type { CSSProperties } from 'react';

/** origins: six harvest photos in a grid; the stage opens on one filling the screen, which shrinks into its slot while the others fly in (animation: scene:origins) */
export default function Origins() {
  return (
    <section id="origins" data-8b-section="origins" aria-labelledby="origins-title">
      <div className="or-head">
        <h2 className="or-title m-text-2" id="origins-title" data-8b-motion="rise" data-8b-split="lines"><span className="or-title__a">Origins</span> <span className="or-title__b">Before the Bottle</span></h2>
        <p className="or-cap m-text-3" data-8b-motion="settle" data-8b-enter="90%">
          <span style={{ '--m-text-3-i': "0" } as CSSProperties}>Grown far</span>
          <span style={{ '--m-text-3-i': "1" } as CSSProperties}>from the shop,</span>
          <span style={{ '--m-text-3-i': "2" } as CSSProperties}>visited in person /</span>
        </p>
      </div>
      <div className="or-track">
        <div className="or-stage">
          <ul className="or-grid" data-8b-items=":scope > li" data-8b-fixed="6">
            <li className="or-tile or-tile--a">
              <figure className="or-fig">
                <div className="or-photo">
                  <img src="https://images.unsplash.com/photo-1736186682724-f365f927d293?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8amFzbWluZSUyMGZsb3dlcnMlMjBoYXJ2ZXN0fGVufDF8MHx8fDE3OTE0Mzk5OTN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=390&q=60" width="1600" height="901" alt="Cupped hands holding freshly picked jasmine flowers" loading="lazy" />
                </div>
                <figcaption className="or-meta">
                  <span className="or-name m-text-6">Jasmine sambac</span>
                  <span className="or-place m-text-4">Fayoum, Egypt · August</span>
                </figcaption>
              </figure>
            </li>
            <li className="or-tile or-tile--b">
              <figure className="or-fig">
                <div className="or-photo">
                  <img src="https://images.unsplash.com/photo-1788518450532-d5a0a12c8ed6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8ZHJ5JTIwbWVkaXRlcnJhbmVhbiUyMGhpbGxzJTIwc2hydWJzfGVufDF8MHx8fDE3OTE0NDAwMTV8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=460&q=60" width="1600" height="1067" alt="Dry cistus scrub on a coastal hillside at dusk" loading="lazy" />
                </div>
                <figcaption className="or-meta">
                  <span className="or-name m-text-6">Labdanum</span>
                  <span className="or-place m-text-4">Andalusia, Spain · July</span>
                </figcaption>
              </figure>
            </li>
            <li className="or-tile or-tile--c">
              <figure className="or-fig">
                <div className="or-photo">
                  <img src="https://images.unsplash.com/photo-1545969376-184e17d64041?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8cm9zZSUyMHBldGFscyUyMGhhcnZlc3QlMjBiYXNrZXR8ZW58MXwwfHx8MTc5MTQ0MDAxNXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" width="1600" height="1067" alt="Baskets heaped with rose petals during a night harvest" loading="lazy" />
                </div>
                <figcaption className="or-meta">
                  <span className="or-name m-text-6">Rose centifolia, picked in the dark</span>
                  <span className="or-place m-text-4">Isparta, Türkiye · May</span>
                </figcaption>
              </figure>
            </li>
            <li className="or-tile or-tile--d">
              <figure className="or-fig">
                <div className="or-photo">
                  <img src="https://images.unsplash.com/photo-1779111205945-1aa9c8be0327?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8aXJpcyUyMGZsb3dlciUyMGZpZWxkfGVufDF8MHx8fDE3OTE0Mzk5OTN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=290&q=60" width="1600" height="1067" alt="A field of pale purple irises in bloom" loading="lazy" />
                </div>
                <figcaption className="or-meta">
                  <span className="or-name m-text-6">Orris</span>
                  <span className="or-place m-text-4">Tuscany · every third summer</span>
                </figcaption>
              </figure>
            </li>
            <li className="or-tile or-tile--e">
              <figure className="or-fig">
                <div className="or-photo">
                  <img src="https://images.unsplash.com/photo-1786040721789-ac866dfa20c5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Y2VkYXIlMjBmb3Jlc3QlMjBtaXN0fGVufDF8MHx8fDE3OTE0Mzk5OTN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=420&q=60" width="1600" height="1200" alt="Cedars on a hillside wrapped in mist" loading="lazy" />
                </div>
                <figcaption className="or-meta">
                  <span className="or-name m-text-6">Atlas cedar</span>
                  <span className="or-place m-text-4">Middle Atlas · fallen wood</span>
                </figcaption>
              </figure>
            </li>
            <li className="or-tile or-tile--f">
              <figure className="or-fig">
                <div className="or-photo">
                  <img src="https://images.unsplash.com/photo-1622100394397-f9bfe7c3f2fc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8c2FsdCUyMHBhbnMlMjBoYXJ2ZXN0fGVufDF8MHx8fDE3OTE0NDAwODZ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=340&q=60" width="1600" height="1200" alt="Cones of sea salt drying in grey salt pans" loading="lazy" />
                </div>
                <figcaption className="or-meta">
                  <span className="or-name m-text-6">Sea salt</span>
                  <span className="or-place m-text-4">Guérande · September</span>
                </figcaption>
              </figure>
            </li>
          </ul>
        </div>
      </div>
      <p className="or-foot m-text">We buy from six growers and distillers we have stood beside. When a harvest is poor, the scent that needs it simply waits for the next one.</p>
    </section>
  );
}
