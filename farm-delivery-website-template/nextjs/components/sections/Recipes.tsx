/** recipes: four recipe cards that arrive as a fanned stack and are dealt into the grid (animation: scene:recipes-deal) */
export default function Recipes() {
  return (
    <section id="recipes" data-8b-section="recipes" aria-labelledby="recipes-title">
      <div className="rc-head">
        <h2 className="m-text-3" id="recipes-title" data-8b-motion="rows" data-8b-split="lines" data-8b-enter="86%">Cook the box</h2>
        <p className="m-text-5 rc-lead">Four suppers from this week's rows, printed on the card inside the lid.</p>
      </div>
      <ul className="rc-grid" data-8b-items=":scope > .rc-card">
        <li className="rc-card">
          <figure className="rc-photo">
            <img src="https://images.unsplash.com/photo-1606791422814-b32c705e3e2f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cm9hc3RlZCUyMHZlZ2V0YWJsZXMlMjB0cmF5fGVufDF8MHx8fDE3OTE0MTA3OTZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=750&amp;q=60" alt="Roasted squash and onions in a black pan" width="1600" height="1067" loading="lazy" />
          </figure>
          <div className="rc-text">
            <h3 className="m-text-6">Squash and red onion, roasted hard</h3>
            <p className="m-text-4 rc-meta">50 minutes, with squash, red onions and cavolo nero</p>
          </div>
        </li>
        <li className="rc-card">
          <figure className="rc-photo">
            <img src="https://images.unsplash.com/photo-1595574446720-ca5f6736b8fb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8YmVldHJvb3QlMjBzYWxhZHxlbnwxfDB8fHwxNzkxNDEwNzk4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=650&amp;q=60" alt="Beetroot salad with leaves in a ceramic bowl" width="1600" height="1100" loading="lazy" />
          </figure>
          <div className="rc-text">
            <h3 className="m-text-6">Raw beetroot with its leaves</h3>
            <p className="m-text-4 rc-meta">20 minutes, with beetroot and chard</p>
          </div>
        </li>
        <li className="rc-card">
          <figure className="rc-photo">
            <img src="https://images.unsplash.com/photo-1643786661490-966f1877effa?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8dmVnZXRhYmxlJTIwc291cCUyMGJvd2x8ZW58MXwwfHx8MTc5MTQxMDc5N3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=670&amp;q=60" alt="Two bowls of broth with carrots, peas and broccoli" width="1600" height="1067" loading="lazy" />
          </figure>
          <div className="rc-text">
            <h3 className="m-text-6">Green broth with carrots</h3>
            <p className="m-text-4 rc-meta">35 minutes, with carrots, kale and potatoes</p>
          </div>
        </li>
        <li className="rc-card">
          <figure className="rc-photo">
            <img src="https://images.unsplash.com/photo-1771154136171-97481a26728b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8dmVnZXRhYmxlJTIwdGFydHxlbnwxfDB8fHwxNzkxNDEwNzk5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=750&amp;q=60" alt="Four long tarts with roasted vegetable toppings" width="1600" height="1059" loading="lazy" />
          </figure>
          <div className="rc-text">
            <h3 className="m-text-6">Market tarts, four ways</h3>
            <p className="m-text-4 rc-meta">40 minutes, with onions, chard and squash</p>
          </div>
        </li>
      </ul>
    </section>
  );
}
