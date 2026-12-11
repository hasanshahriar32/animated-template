import OpeningScreen from '@/components/ui/OpeningScreen';

/** opening: a photo band under a huge heading that rises into a full-screen photo in four strips, then an about screen with a statement and two big links (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" aria-labelledby="opening-title">
      <OpeningScreen>
        <div className="op-photo">
          <div className="op-photo__intro">
            <div className="op-photo__drift">
              <img src="https://images.unsplash.com/photo-1772607407371-44031ae3b69f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8cG90dGVyeSUyMHN0dWRpbyUyMHNoZWx2ZXN8ZW58MXwwfHx8MTc5MTQxNDQ0OHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" alt="Unglazed bowls drying on long wooden shelves in the studio" width="1600" height="1065" fetchPriority="high" />
            </div>
          </div>
        </div>
        <div className="op-hero">
          <h1 className="op-title m-text-2" id="opening-title"><span className="op-line"><span className="op-line__in">Pottery</span></span> <span className="op-line"><span className="op-line__in">Studio</span></span></h1>
          <div className="op-aside">
            <p className="op-lead m-text">We throw, glaze and fire tableware for restaurants, cafés and homes from a former cutlery works in Sheffield, and teach anyone who wants their hands in clay.</p>
            {" "}
            <a className="m-btn" href="#classes">
              <span className="m-btn__fill" aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
              </span>
              <span className="m-btn__label">Book a class</span>
            </a>
          </div>
          <figure className="op-thumb">
            <img srcSet="https://images.unsplash.com/photo-1764521727337-fe33394efc4f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Y2VyYW1pYyUyMHBsYXRlcyUyMHN0YWNrfGVufDF8MXx8fDE3OTE0MTQ0ODJ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=220&q=60 220w, https://images.unsplash.com/photo-1764521727337-fe33394efc4f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Y2VyYW1pYyUyMHBsYXRlcyUyMHN0YWNrfGVufDF8MXx8fDE3OTE0MTQ0ODJ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=330&q=60 330w" sizes="(max-width: 767px) 73px, 26vw" src="https://images.unsplash.com/photo-1764521727337-fe33394efc4f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Y2VyYW1pYyUyMHBsYXRlcyUyMHN0YWNrfGVufDF8MXx8fDE3OTE0MTQ0ODJ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=330&q=60" alt="A hand holding a stack of stoneware plates and bowls" width="800" height="1200" />
          </figure>
        </div>
        <div className="op-band" aria-hidden="true" />
      </OpeningScreen>
      <div className="op-hold" aria-hidden="true" />
      <div className="op-about" id="about">
        <p className="op-label m-text-4">About us</p>
        <p className="op-statement m-text-3" data-8b-split="words">Clay keeps a record of every hand that shapes it. At Fettle we make plates, bowls and cups that carry that record onto busy pass counters and kitchen tables: thrown on the wheel, fired slowly and built to be used every single day.</p>
        <hr className="op-rule" />
        <div className="op-work">
          <div className="op-work__photo">
            <img src="https://images.unsplash.com/photo-1662845114342-256fdc45981d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8aGFuZHMlMjBwb3R0ZXJ5JTIwd2hlZWx8ZW58MXwxfHx8MTc5MTQxNDQ1MXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=360&q=60" alt="Hands shaping a terracotta pot on a turning wheel" width="800" height="1198" loading="lazy" />
          </div>
          {" "}
          <a className="m-link" href="#commissions">
            <span className="m-link__plus" aria-hidden="true">+</span>
            <span className="m-link__label">See our work</span>
          </a>
        </div>
        <div className="op-big" data-8b-items=":scope > .op-big__item">
          <a className="op-big__item" href="#commissions">
            <span className="op-big__word m-text-6">Make<span className="m-mark" aria-hidden="true" data-8b-motion="turn">+</span></span>
            <span className="op-big__cap m-text-5">Tableware made to order for restaurants, cafés and hotels.</span>
          </a>
          {" "}
          <a className="op-big__item" href="#classes">
            <span className="op-big__word m-text-6">Learn<span className="m-mark-2" aria-hidden="true" data-8b-motion="turn">+</span></span>
            <span className="op-big__cap m-text-5">Wheel and handbuilding classes on evenings and weekends.</span>
          </a>
        </div>
      </div>
    </section>
  );
}
