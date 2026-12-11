/** sea: four outings as plates that stack like cards: each held plate settles back, smaller and darker, while the next rises over it (animation: scene:sea) */
export default function Sea() {
  return (
    <section id="sea" className="sea" data-8b-section="sea">
      <h2 className="m-text-2 sea__title" data-8b-motion="tide" data-8b-split="lines">Out from the mole</h2>
      <div className="sea__stack" data-8b-items=":scope > article" data-8b-fixed="4">
        <article className="sea__plate">
          <div className="sea__ph">
            <img src="https://images.unsplash.com/photo-1782179284031-6a6df0f9288b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8d29vZGVuJTIwZmlzaGluZyUyMGJvYXQlMjBtZWRpdGVycmFuZWFufGVufDF8MHx8fDE3OTEzODEzNDh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=920&amp;q=60" alt="A white wooden fishing boat moored in clear turquoise water below a rocky shore" width="1600" height="1067" loading="lazy" />
          </div>
          <div className="sea__text">
            <p className="m-text-4 sea__when">10:00 · daily, May to October</p>
            <div className="sea__body">
              <h3 className="m-text-2 sea__name">The boat to the coves</h3>
              <p className="m-text">Davide takes the house's wooden gozzo along the cliffs to three coves you cannot reach on foot. Back for lunch, or not.</p>
            </div>
          </div>
        </article>
        <article className="sea__plate">
          <div className="sea__ph">
            <img src="https://images.unsplash.com/photo-1565248728198-b3ab877c5042?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8c3dpbW1pbmclMjBsYWRkZXIlMjBzZWElMjByb2Nrc3xlbnwxfDB8fHwxNzkxMzgxMzQ5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=920&amp;q=60" alt="A steel ladder down a rocky shore into clear rippling water" width="1600" height="1067" loading="lazy" />
          </div>
          <div className="sea__text">
            <p className="m-text-4 sea__when">Any hour · at the foot of the house</p>
            <div className="sea__body">
              <h3 className="m-text-2 sea__name">The ladder in the wall</h3>
              <p className="m-text">Eight metres of clear water under the sea rooms. Towels, a cold shower and a bench on the landing.</p>
            </div>
          </div>
        </article>
        <article className="sea__plate">
          <div className="sea__ph">
            <img src="https://images.unsplash.com/photo-1768828327216-a3cf6a9f84b9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8bGlnaHRob3VzZSUyMGNvYXN0JTIwcGF0aHxlbnwxfDB8fHwxNzkxMzgxMzQ5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=920&amp;q=60" alt="A small orange lighthouse on a green headland above a grey sea" width="1600" height="1066" loading="lazy" />
          </div>
          <div className="sea__text">
            <p className="m-text-4 sea__when">17:00 · Tuesdays and Fridays</p>
            <div className="sea__body">
              <h3 className="m-text-2 sea__name">The lighthouse walk</h3>
              <p className="m-text">Forty minutes along the headland to the light, with a basket from the kitchen for the way back as the day goes.</p>
            </div>
          </div>
        </article>
        <article className="sea__plate">
          <div className="sea__ph">
            <img src="https://images.unsplash.com/photo-1779517935352-0e232f9a84fe?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8ZmlzaCUyMG1hcmtldCUyMGNyYXRlc3xlbnwxfDB8fHwxNzkxMzgxMzUwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1000&amp;q=60" alt="Two fishermen sorting the catch into stacked orange crates on the quay" width="1600" height="977" loading="lazy" />
          </div>
          <div className="sea__text">
            <p className="m-text-4 sea__when">06:30 · Thursdays</p>
            <div className="sea__body">
              <h3 className="m-text-2 sea__name">The market with Rosa</h3>
              <p className="m-text">Follow the cook along the quay at first light, choose the fish, and eat what you chose at one o'clock.</p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
