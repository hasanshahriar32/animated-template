import type { CSSProperties } from 'react';

/** deck: "Lounge on the lawn": the giant word LOUNGE with a round deckchair photo, then three tiles with photos (animation: scene:deck) */
export default function Deck() {
  return (
    <section id="deck" data-8b-section="deck" aria-labelledby="deck-title">
      <div className="dk-room">
        <div className="dk-stage u-wrap">
          <h2 className="dk-title" id="deck-title">
            <span className="u-vh">Lounge on the lawn</span>
            <span className="dk-word m-text-2" style={{ '--len': "6" } as CSSProperties} aria-hidden="true">
              <span className="dk-letters" data-8b-split="chars">Lounge</span>
              <span className="dk-window m-photo-2">
                <img loading="lazy" src="https://images.unsplash.com/photo-1654158799755-e892f868d88d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8ZGVjayUyMGNoYWlycyUyMHN0cmlwZWR8ZW58MXwwfHx8MTc5MTQ1NDM5N3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=320&amp;q=60" width="700" height="467" alt="" />
              </span>
            </span>
          </h2>
          <p className="dk-lead m-text-7">Half the lido is grass. Bring a towel, hire a striped deckchair for two pounds and stay until the shadows reach the deep end.</p>
        </div>
      </div>
      <ul className="dk-tiles u-wrap" data-8b-items=":scope > .dk-tile">
        <li className="dk-tile m-surface">
          <div className="m-photo">
            <img loading="lazy" src="https://images.unsplash.com/photo-1776532529720-0dcf4cd9c57d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGRlY2slMjBjaGFpcnMlMjBzdHJpcGVkfGVufDF8MHx8fDE3OTE0NTQzOTd8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=600&amp;q=60" width="800" height="553" alt="Loungers and fringed parasols on a tiled pool deck" />
          </div>
          <h3 className="m-text-4">The sun deck</h3>
          <p className="m-text">Loungers, parasols and a paddling pool for the smallest swimmers, right beside the shallow end.</p>
        </li>
        <li className="dk-tile m-surface-3">
          <div className="m-photo">
            <img loading="lazy" src="https://images.unsplash.com/photo-1659558234320-6b1f524e4ea8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8cGljbmljJTIwYmxhbmtldCUyMGdyYXNzJTIwc3VtbWVyfGVufDF8MHx8fDE3OTE0NTQzOTh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=620&amp;q=60" width="800" height="533" alt="A striped picnic blanket with fruit and drinks on the grass" />
          </div>
          <h3 className="m-text-4">Picnics welcome</h3>
          <p className="m-text">Bring your own lunch or a blanket from the kiosk. Glass stays off the grass, everything else is fine.</p>
        </li>
        <li className="dk-tile m-surface-2">
          <div className="m-photo">
            <img loading="lazy" src="https://images.unsplash.com/photo-1778657221562-cd0091e31567?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8cGVvcGxlJTIwc2l0dGluZyUyMHBvb2wlMjBlZGdlfGVufDF8MHx8fDE3OTE0NTQ0MDF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=620&amp;q=60" width="800" height="533" alt="A woman sitting on the pool edge with her legs in the blue water" />
          </div>
          <h3 className="m-text-4">Legs in, book out</h3>
          <p className="m-text">The poolside steps are the best seats in the house: sun on your back, feet in the water.</p>
        </li>
      </ul>
    </section>
  );
}
