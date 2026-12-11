import type { CSSProperties } from 'react';

/** build: five stacked colour cards (Tea, Milk or fruit, Pearls and toppings, Sweetness, Ice and shake), each with its options and a photo (animation: scene:build) */
export default function Build() {
  return (
    <section id="build" data-8b-section="build" aria-labelledby="build-title">
      <div className="build__head">
        <h2 className="m-text-2" id="build-title">Build your cup</h2>
        <p className="m-text-6">Five layers, each one your call. The order screen at the counter walks you through the same five steps.</p>
      </div>
      <ol className="build__stack" data-8b-items=":scope > li" data-8b-fixed="5">
        <li className="layer" style={{ '--layer-i': "0" } as CSSProperties} data-8b-sticky-under-nav="">
          <div className="layer__card">
            <div className="layer__band">
              <span className="layer__step m-text-2">1</span>
              <h3 className="m-text-4">Tea</h3>
            </div>
            <div className="layer__body">
              <p className="layer__line m-text">Loose leaf, brewed in small pots every two hours. Never from powder, never from a carton.</p>
              <ul className="layer__options m-text" data-8b-items=":scope > li">
                <li>
                  <span>Jasmine green</span>
                  <span>light, floral</span>
                </li>
                <li>
                  <span>Assam black</span>
                  <span>malty, strong</span>
                </li>
                <li>
                  <span>Roasted oolong</span>
                  <span>toasty</span>
                </li>
                <li>
                  <span>Butterfly pea</span>
                  <span>caffeine-free</span>
                </li>
              </ul>
            </div>
            <figure className="layer__photo">
              <img src="https://images.unsplash.com/photo-1760074057726-e94ee8ff1eb4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGxvb3NlJTIwbGVhZiUyMHRlYXxlbnwxfDB8fHwxNzkxNDcwOTY3fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=510&q=60" alt="Close-up of long dried green tea leaves" width="1200" height="800" loading="lazy" />
            </figure>
          </div>
        </li>
        <li className="layer" style={{ '--layer-i': "1" } as CSSProperties} data-8b-sticky-under-nav="">
          <div className="layer__card">
            <div className="layer__band">
              <span className="layer__step m-text-2">2</span>
              <h3 className="m-text-4">Milk or fruit</h3>
            </div>
            <div className="layer__body">
              <p className="layer__line m-text">Creamy, fruity or both. Every fruit base is pressed or puréed here each morning.</p>
              <ul className="layer__options m-text" data-8b-items=":scope > li">
                <li>
                  <span>Fresh whole milk</span>
                  <span>from Wharfedale</span>
                </li>
                <li>
                  <span>Oat milk</span>
                  <span>+30p</span>
                </li>
                <li>
                  <span>Mango and passion fruit</span>
                  <span>dairy-free</span>
                </li>
                <li>
                  <span>Lychee and rose</span>
                  <span>dairy-free</span>
                </li>
              </ul>
            </div>
            <figure className="layer__photo">
              <img src="https://images.unsplash.com/photo-1602697914286-e3b77239b1eb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8bWlsayUyMHBvdXJpbmclMjBpY2VkfGVufDF8MHx8fDE3OTE0NzA5Njh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=430&q=60" alt="Milk swirling into a glass of iced tea held over a wooden table" width="1200" height="800" loading="lazy" />
            </figure>
          </div>
        </li>
        <li className="layer" style={{ '--layer-i': "2" } as CSSProperties} data-8b-sticky-under-nav="">
          <div className="layer__card">
            <div className="layer__band">
              <span className="layer__step m-text-2">3</span>
              <h3 className="m-text-4">Pearls and toppings</h3>
            </div>
            <div className="layer__body">
              <p className="layer__line m-text">Cooked in batches of forty cups and binned after two hours, so they are always soft.</p>
              <ul className="layer__options m-text" data-8b-items=":scope > li">
                <li>
                  <span>Brown-sugar pearls</span>
                  <span>included</span>
                </li>
                <li>
                  <span>Popping strawberry</span>
                  <span>+60p</span>
                </li>
                <li>
                  <span>Coconut jelly</span>
                  <span>+60p</span>
                </li>
                <li>
                  <span>Taro paste</span>
                  <span>+80p</span>
                </li>
              </ul>
            </div>
            <figure className="layer__photo">
              <img src="https://images.unsplash.com/photo-1686860792691-d324f79d3fcc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8YnViYmxlJTIwdGVhfGVufDF8MXx8fDE3OTE0NzA5NDR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=430&q=60" alt="A tall glass of milk tea with dark pearls settled at the bottom" width="1200" height="1500" loading="lazy" />
            </figure>
          </div>
        </li>
        <li className="layer" style={{ '--layer-i': "3" } as CSSProperties} data-8b-sticky-under-nav="">
          <div className="layer__card">
            <div className="layer__band">
              <span className="layer__step m-text-2">4</span>
              <h3 className="m-text-4">Sweetness</h3>
            </div>
            <div className="layer__body">
              <p className="layer__line m-text">Four levels, from none at all to properly sweet. Good tea needs less than you think.</p>
              <ul className="layer__options m-text" data-8b-items=":scope > li">
                <li>
                  <span>None</span>
                  <span>tea and nothing else</span>
                </li>
                <li>
                  <span>Quarter</span>
                  <span>a hint</span>
                </li>
                <li>
                  <span>Half</span>
                  <span>how we drink it</span>
                </li>
                <li>
                  <span>Full</span>
                  <span>dessert in a cup</span>
                </li>
              </ul>
            </div>
            <figure className="layer__photo">
              <img src="https://images.unsplash.com/photo-1756132539966-8d65f7a9eed8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8YnViYmxlJTIwdGVhfGVufDF8MXx8fDE3OTE0NzA5NDR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=430&q=60" alt="A creamy drink with caramel syrup running down the inside of the glass" width="1200" height="1500" loading="lazy" />
            </figure>
          </div>
        </li>
        <li className="layer" style={{ '--layer-i': "4" } as CSSProperties} data-8b-sticky-under-nav="">
          <div className="layer__card">
            <div className="layer__band">
              <span className="layer__step m-text-2">5</span>
              <h3 className="m-text-4">Ice and shake</h3>
            </div>
            <div className="layer__body">
              <p className="layer__line m-text">Every cup is shaken by hand for ten seconds, then sealed. You can watch.</p>
              <ul className="layer__options m-text" data-8b-items=":scope > li">
                <li>
                  <span>No ice</span>
                  <span>more drink</span>
                </li>
                <li>
                  <span>Light ice</span>
                  <span>our default</span>
                </li>
                <li>
                  <span>Regular ice</span>
                  <span>extra cold</span>
                </li>
                <li>
                  <span>Hot</span>
                  <span>October to March</span>
                </li>
              </ul>
            </div>
            <figure className="layer__photo">
              <img src="https://images.unsplash.com/photo-1623400518626-6ea9ab64c5ec?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8bWFuZ28lMjBzbW9vdGhpZXxlbnwxfDF8fHwxNzkxNDcwOTcyfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=430&q=60" alt="A sealed cup of iced mango drink surrounded by scattered ice cubes on a dark counter" width="1200" height="1500" loading="lazy" />
            </figure>
          </div>
        </li>
      </ol>
    </section>
  );
}
