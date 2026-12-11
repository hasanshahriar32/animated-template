/** drinks: the page's opening: where-line, h1, lede and two buttons above four signature cups in staggered columns (animation: scene:drinks) */
export default function Drinks() {
  return (
    <section id="drinks" data-8b-section="drinks" aria-labelledby="drinks-title">
      <div className="drinks__head">
        <p className="drinks__where m-text-5">Bubble tea bar · 1 Example Street, Leeds · open till 10pm</p>
        <h1 className="m-text-2" id="drinks-title">Signature cups</h1>
        <p className="drinks__lede m-text-6">Four cups we would defend in court. Every one comes with pearls cooked within the hour.</p>
        <div className="drinks__actions">
          <a className="m-btn" href="#visit">
            <span className="m-btn__label">Find the bar</span>
          </a>
          <a className="m-btn-2" href="#build">
            <span className="m-btn-2__label">Build your own</span>
          </a>
        </div>
      </div>
      <ul className="drinks__grid" data-8b-items=":scope > li">
        <li className="drink">
          <div className="drink__body">
            <figure className="drink__photo">
              <img fetchPriority="high" src="https://images.unsplash.com/photo-1745883949374-baeba0ed57c3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8YnViYmxlJTIwdGVhfGVufDF8MXx8fDE3OTE0NzA5NDR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60" alt="A hand raising a cup of brown sugar milk tea with dark pearls against pink blossom" width="1200" height="1500" />
            </figure>
            <h3 className="m-text-4">Brown Sugar Tiger</h3>
            <p className="drink__note m-text">Fresh milk striped with warm brown-sugar syrup and a heap of soft pearls.</p>
            <p className="m-text-5">Milk tea · £4.90</p>
          </div>
        </li>
        <li className="drink">
          <div className="drink__body">
            <figure className="drink__photo">
              <img src="https://images.unsplash.com/photo-1718065598477-505b9c2e764d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8YnViYmxlJTIwdGVhfGVufDF8MXx8fDE3OTE0NzA5NDR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=700&q=60" alt="A tall cup of orange Thai milk tea with pearls at the bottom on a counter" width="1200" height="1500" loading="lazy" />
            </figure>
            <h3 className="m-text-4">Sunset Thai</h3>
            <p className="drink__note m-text">Ceylon black tea with star anise and condensed milk, shaken until it foams.</p>
            <p className="m-text-5">Black tea · £4.60</p>
          </div>
        </li>
        <li className="drink">
          <div className="drink__body">
            <figure className="drink__photo">
              <img src="https://images.unsplash.com/photo-1749280447307-31a68eb38673?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8bWF0Y2hhJTIwbGF0dGUlMjBpY2VkfGVufDF8MXx8fDE3OTE0NzA5NDh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=700&q=60" alt="An iced matcha latte in layers of green and white with a black straw on a small round table" width="1200" height="1500" loading="lazy" />
            </figure>
            <h3 className="m-text-4">Matcha Cloud</h3>
            <p className="drink__note m-text">Ceremonial matcha whisked to order over oat milk, with a cold-foam cap.</p>
            <p className="m-text-5">Matcha · £5.20</p>
          </div>
        </li>
        <li className="drink">
          <div className="drink__body">
            <figure className="drink__photo">
              <img src="https://images.unsplash.com/photo-1650420367441-b8fac2062869?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8c3RyYXdiZXJyeSUyMG1pbGslMjBkcmlua3xlbnwxfDF8fHwxNzkxNDcwOTc1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=700&q=60" alt="A glass of pink strawberry milk on a pale blue background" width="1200" height="1500" loading="lazy" />
            </figure>
            <h3 className="m-text-4">Pink Milk</h3>
            <p className="drink__note m-text">Strawberry purée folded into cold fresh milk, with popping strawberry pearls.</p>
            <p className="m-text-5">Fruit milk · £4.80</p>
          </div>
        </li>
      </ul>
    </section>
  );
}
