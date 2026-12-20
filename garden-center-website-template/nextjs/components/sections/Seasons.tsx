/** seasons: sticky list of the four seasons beside four seasonal benches; the section's ground changes from mint to summer tint, white and frost (animation: scene:seasons) */
export default function Seasons() {
  return (
    <section id="seasons" className="se" data-8b-section="seasons">
      <div className="se__grid">
        <div className="se__side">
          <div className="se__intro">
            <h2 className="m-text-3">The Year on Our Benches.</h2>
            <p className="m-text-6">A garden centre should change with the weather. The front benches are replanted every few weeks, so something is always at its best when you walk in.</p>
          </div>
          <ol className="se__names" data-8b-items="" data-8b-fixed="4">
            <li className="m-text-9 se__name">
              <span className="se__word">Spring</span>
              <span className="m-text-7 se__months">March to May</span>
            </li>
            <li className="m-text-9 se__name">
              <span className="se__word">Summer</span>
              <span className="m-text-7 se__months">June to August</span>
            </li>
            <li className="m-text-9 se__name">
              <span className="se__word">Autumn</span>
              <span className="m-text-7 se__months">September to November</span>
            </li>
            <li className="m-text-9 se__name">
              <span className="se__word">Winter</span>
              <span className="m-text-7 se__months">December to February</span>
            </li>
          </ol>
        </div>
        <div className="se__benches" data-8b-items="" data-8b-fixed="4">
          <article className="se__bench">
            <figure className="m-photo se__photo">
              <img alt="Pink and yellow tulips in full flower" loading="lazy" src="https://images.unsplash.com/photo-1708281733927-70ab6e9ec8d0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8dHVsaXBzJTIwc3ByaW5nJTIwZ2FyZGVufGVufDF8MXx8fDE3OTE0NzQ3MTN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" width="1200" height="1805" />
            </figure>
            <div className="se__info">
              <p className="m-text-7 se__label">In spring</p>
              <h3 className="m-text-4">Tulips in pots, sweet pea plugs and seed potatoes.</h3>
              <ul className="m-text se__list">
                <li>Potted tulips and narcissi</li>
                <li>Sweet pea and cosmos plugs</li>
                <li>Seed potatoes by the kilo</li>
                <li>Early perennials, grown on site</li>
              </ul>
              <p className="m-badge-3 se__event">Spring Plant Fair · Saturday 17 April</p>
            </div>
          </article>
          <article className="se__bench">
            <figure className="m-photo se__photo">
              <img alt="A bee flying over a field of lavender in flower" loading="lazy" src="https://images.unsplash.com/photo-1697563472741-565d97632c38?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fGxhdmVuZGVyJTIwc3VtbWVyJTIwZmxvd2Vyc3xlbnwxfDF8fHwxNzkxNDc0NzE0fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" width="1200" height="1800" />
            </figure>
            <div className="se__info">
              <p className="m-text-7 se__label">In summer</p>
              <h3 className="m-text-4">Lavender, salvias and baskets made to order.</h3>
              <ul className="m-text se__list">
                <li>Lavender and salvias for bees</li>
                <li>Hanging baskets planted while you wait</li>
                <li>Tomato, chilli and courgette plants</li>
                <li>Water-wise pots for patios</li>
              </ul>
              <p className="m-badge-3 se__event">Late opening Thursdays until 8</p>
            </div>
          </article>
          <article className="se__bench">
            <figure className="m-photo se__photo">
              <img alt="Orange and white pumpkins laid out on grass in front of a barn" loading="lazy" src="https://images.unsplash.com/photo-1633902464755-124c6cb16545?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTZ8fGF1dHVtbiUyMHB1bXBraW5zJTIwaGFydmVzdHxlbnwxfDF8fHwxNzkxNDc0NzE1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" width="1200" height="1800" />
            </figure>
            <div className="se__info">
              <p className="m-text-7 se__label">In autumn</p>
              <h3 className="m-text-4">Bulbs by the scoop, fruit trees and our own pumpkins.</h3>
              <ul className="m-text se__list">
                <li>Spring bulbs sold loose</li>
                <li>Hardy cyclamen and heathers</li>
                <li>Apple, pear and plum trees</li>
                <li>Pumpkins from the back field</li>
              </ul>
              <p className="m-badge-3 se__event">Pumpkin weekend · 24 and 25 October</p>
            </div>
          </article>
          <article className="se__bench">
            <figure className="m-photo se__photo">
              <img alt="Frost on the leaves of plants in a winter garden bed" loading="lazy" src="https://images.unsplash.com/photo-1767862186287-41630a1c6d03?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8d2ludGVyJTIwZ2FyZGVuJTIwZnJvc3QlMjBwbGFudHN8ZW58MXwxfHx8MTc5MTQ3NDcxN3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" width="1200" height="1800" />
            </figure>
            <div className="se__info">
              <p className="m-text-7 se__label">In winter</p>
              <h3 className="m-text-4">Bare-root hedging, hellebores and cut firs.</h3>
              <ul className="m-text se__list">
                <li>Bare-root hedging by the metre</li>
                <li>Hellebores and winter jasmine</li>
                <li>Wreath greenery by the bundle</li>
                <li>Nordmann firs, cut that week</li>
              </ul>
              <p className="m-badge-3 se__event">Wreath workshops every December weekend</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
