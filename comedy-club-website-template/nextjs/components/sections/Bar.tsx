/** bar: the bar: heading and six items (four drinks, two snacks) with photos and prices, on a pinned sideways track (animation: scene:bar) */
export default function Bar() {
  return (
    <section id="bar" data-8b-section="bar">
      <div className="br__pin">
        <div className="br__row">
          <div className="br__head">
            <h2 className="m-text-2 br__title">
              <span className="ln">The bar <svg className="ar ar--up" viewBox="0 0 32 42" aria-hidden="true"><path d="M16 41V3M2 17 16 3l14 14" /></svg></span>
              <span className="ln"><svg className="ar ar--down" viewBox="0 0 32 42" aria-hidden="true"><path d="M16 1v38M2 25l14 14 14-14" /></svg> stays open </span>
              <span className="ln">till two</span>
            </h2>
            <p className="m-text-5 br__lead">Order before the lights go down: table service stops when the MC walks on. After the show the bar is yours till two.</p>
          </div>
          <ul className="br__list" data-8b-items=":scope > .br__card">
            <li className="br__card">
              <div className="br__lean">
                <figure className="m-frame br__pic">
                  <img src="https://images.unsplash.com/photo-1640346060816-8e90d7df91b2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fHBpbnQlMjBvZiUyMGJlZXIlMjBiYXJ8ZW58MXwxfHx8MTc5MTQ1NTUzM3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=500&amp;q=60" alt="A pint of pale ale on a wooden table in the bar" width="1600" height="2416" loading="lazy" />
                </figure>
                <h3 className="m-text-4 br__name">Snort Pale</h3>
                <p className="m-text">Our house pale, brewed two streets away. Cloudy, citrusy and gone by the interval.</p>
                <p className="m-text-3 br__price">£5.40 a pint</p>
              </div>
            </li>
            <li className="br__card">
              <div className="br__lean">
                <figure className="m-frame br__pic">
                  <img src="https://images.unsplash.com/photo-1647776110572-6471e770e6ca?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Y29ja3RhaWwlMjBiYXIlMjBjb3VudGVyfGVufDF8MXx8fDE3OTE0NTU1MzR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=530&amp;q=60" alt="A bartender finishing a tall cocktail on the counter" width="1600" height="2400" loading="lazy" />
                </figure>
                <h3 className="m-text-4 br__name">The Heckler</h3>
                <p className="m-text">Rum, lime, ginger beer and a chilli that answers back.</p>
                <p className="m-text-3 br__price">£9.50</p>
              </div>
            </li>
            <li className="br__card">
              <div className="br__lean">
                <figure className="m-frame br__pic">
                  <img src="https://images.unsplash.com/photo-1619503569646-50b2154078ac?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8ZXNwcmVzc28lMjBtYXJ0aW5pfGVufDF8MXx8fDE3OTE0NTU2Mjl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=530&amp;q=60" alt="An espresso martini with coffee beans on the bar" width="1600" height="2400" loading="lazy" />
                </figure>
                <h3 className="m-text-4 br__name">Dead Silence</h3>
                <p className="m-text">An espresso martini for the second half. Keeps you awake for the headliner.</p>
                <p className="m-text-3 br__price">£10</p>
              </div>
            </li>
            <li className="br__card">
              <div className="br__lean">
                <figure className="m-frame br__pic">
                  <img src="https://images.unsplash.com/photo-1671713682264-ecf27750b276?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y29ja3RhaWwlMjBiYXIlMjBjb3VudGVyfGVufDF8MXx8fDE3OTE0NTU1MzR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=530&amp;q=60" alt="A gin and tonic with cucumber on a dark marble bar" width="1600" height="2400" loading="lazy" />
                </figure>
                <h3 className="m-text-4 br__name">The Encore</h3>
                <p className="m-text">Gin, cucumber, elderflower and tonic. You will ask for another one.</p>
                <p className="m-text-3 br__price">£9</p>
              </div>
            </li>
            <li className="br__card">
              <div className="br__lean">
                <figure className="m-frame br__pic">
                  <img src="https://images.unsplash.com/photo-1665117861973-fffa50c1afec?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8ZnJlbmNoJTIwZnJpZXMlMjBiYXNrZXR8ZW58MXwxfHx8MTc5MTQ1NTYyNnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=550&amp;q=60" alt="Golden fries in a wire basket" width="1600" height="1857" loading="lazy" />
                </figure>
                <h3 className="m-text-4 br__name">Loaded fries</h3>
                <p className="m-text">Cheese, pickled onions and our hot sauce. Share them, or don’t.</p>
                <p className="m-text-3 br__price">£6.50</p>
              </div>
            </li>
            <li className="br__card">
              <div className="br__lean">
                <figure className="m-frame br__pic">
                  <img src="https://images.unsplash.com/photo-1608949621253-4eedba1d6b95?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Z3JpbGxlZCUyMGNoZWVzZSUyMHRvYXN0aWV8ZW58MXwxfHx8MTc5MTQ1NTYyOHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=530&amp;q=60" alt="A hand holding a toasted cheese sandwich, pulled apart" width="1600" height="2399" loading="lazy" />
                </figure>
                <h3 className="m-text-4 br__name">Roast toastie</h3>
                <p className="m-text">Three cheeses, and Sunday’s gravy for dipping. Served till 21:00 and after the show.</p>
                <p className="m-text-3 br__price">£7.50</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
