/** gardens: three finished gardens as large photo panels with a name tab and a facts tab, stacking over one another (animation: scene:gardens) */
export default function Gardens() {
  return (
    <section id="gardens" data-8b-section="gardens" aria-labelledby="gardens-title">
      <div className="l-head">
        <h2 className="m-text-3" id="gardens-title" data-8b-motion="rise" data-8b-split="lines">Gardens we have made</h2>
        <p className="m-text-5">Three of the forty-one gardens we built and still look after. Each one is visited at least four times a year by the team that planted it.</p>
      </div>
      <div className="gd__list" data-8b-items=":scope > .gd__item">
        <article className="gd__item">
          <div className="gd__inner m-plot__ground">
            <div className="gd__frame m-plot">
              <img className="gd__img" src="https://images.unsplash.com/photo-1789333833167-350d65aef648?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Z2FyZGVuJTIwYm9yZGVyJTIwcGVyZW5uaWFsc3xlbnwxfDB8fHwxNzkxNDEwNjc4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1440&q=60" alt="Deep mixed borders of crimson, pink and blue perennials in front of an old brick barn" width="6000" height="4000" loading="lazy" />
              {" "}
              <div className="gd__shade" />
            </div>
            <div className="gd__name m-plot__tab m-plot__tab--tl">
              <h3 className="m-text-6">The brick barn borders</h3>
              <p className="m-text-4">Ringmer · built in 2023</p>
            </div>
            <dl className="gd__facts m-plot__tab m-plot__tab--br">
              <div>
                <dt className="m-text-4">Size</dt>
                <dd>1,400 m²</dd>
              </div>
              <div>
                <dt className="m-text-4">Build</dt>
                <dd>11 weeks</dd>
              </div>
              <div>
                <dt className="m-text-4">Planted</dt>
                <dd>2,300 perennials, 140 m of hedge</dd>
              </div>
            </dl>
          </div>
        </article>
        <article className="gd__item">
          <div className="gd__inner m-plot__ground">
            <div className="gd__frame m-plot">
              <img className="gd__img" src="https://images.unsplash.com/photo-1615478397266-d94a8f153a8a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Y291cnR5YXJkJTIwZ2FyZGVufGVufDF8MHx8fDE3OTE0MTA2Nzl8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1440&q=60" alt="A small walled courtyard with clipped box, flagstones, terracotta pots and climbing plants on painted brick" width="3872" height="2592" loading="lazy" />
              {" "}
              <div className="gd__shade" />
            </div>
            <div className="gd__name m-plot__tab m-plot__tab--tl">
              <h3 className="m-text-6">A townhouse courtyard</h3>
              <p className="m-text-4">Lewes · built in 2024</p>
            </div>
            <dl className="gd__facts m-plot__tab m-plot__tab--br">
              <div>
                <dt className="m-text-4">Size</dt>
                <dd>64 m²</dd>
              </div>
              <div>
                <dt className="m-text-4">Build</dt>
                <dd>4 weeks</dd>
              </div>
              <div>
                <dt className="m-text-4">Reused</dt>
                <dd>Every flagstone, 900 old bricks</dd>
              </div>
            </dl>
          </div>
        </article>
        <article className="gd__item">
          <div className="gd__inner m-plot__ground">
            <div className="gd__frame m-plot">
              <img className="gd__img" src="https://images.unsplash.com/photo-1734830586944-645144ba72b9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8Y291cnR5YXJkJTIwZ2FyZGVufGVufDF8MHx8fDE3OTE0MTA2Nzl8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1440&q=60" alt="Stepping stones climbing through a shaded garden of ferns, moss and clipped shrubs towards a lit doorway" width="9504" height="6336" loading="lazy" />
              {" "}
              <div className="gd__shade" />
            </div>
            <div className="gd__name m-plot__tab m-plot__tab--tl">
              <h3 className="m-text-6">The shade garden</h3>
              <p className="m-text-4">Ditchling · built in 2022</p>
            </div>
            <dl className="gd__facts m-plot__tab m-plot__tab--br">
              <div>
                <dt className="m-text-4">Size</dt>
                <dd>520 m²</dd>
              </div>
              <div>
                <dt className="m-text-4">Build</dt>
                <dd>7 weeks</dd>
              </div>
              <div>
                <dt className="m-text-4">Drained</dt>
                <dd>A wet slope turned into a rain garden</dd>
              </div>
            </dl>
          </div>
        </article>
      </div>
    </section>
  );
}
