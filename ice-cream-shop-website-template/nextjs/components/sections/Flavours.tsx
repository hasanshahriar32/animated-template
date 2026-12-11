/** flavours: "This week in the freezer": five flavour cards dealt onto one pile, each with photo, description and tags (animation: scene:deck) */
export default function Flavours() {
  return (
    <section id="flavours" data-8b-section="flavours" className="flavours">
      <div className="flavours__head">
        <h2 className="m-text-2 flavours__title">This week in the <span className="m-hl-2">freezer</span></h2>
        <p className="m-text flavours__lead">Twelve tubs behind the glass, five of them new this week. When one is scraped clean, it is gone until the fruit comes back next year.</p>
        {" "}
        <a className="m-link m-text-3" href="#prices">Cups, cones and pints</a>
      </div>
      <div className="flavours__track">
        <ul className="flavours__deck" data-8b-items=":scope > .flavour" data-8b-fixed="5">
          <li className="flavour m-surface-3">
            <div className="flavour__photo m-photo">
              <img src="https://images.unsplash.com/photo-1613489716914-92acdfe372fb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8c3RyYXdiZXJyeSUyMGljZSUyMGNyZWFtJTIwc2Nvb3B8ZW58MXwxfHx8MTc5MTQ0MDA2Nnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=530&q=60" alt="A scoop of bright plum sorbet in a waffle cone" width="600" height="700" loading="lazy" />
            </div>
            <div className="flavour__body">
              <h3 className="m-text-4 flavour__name">Plum &amp; bay leaf sorbet</h3>
              <p className="m-text flavour__text">Victoria plums from Marta’s orchard, cooked down with one bay leaf from the allotment. Tart first, then jammy.</p>
              <ul className="flavour__tags">
                <li className="m-badge">Dairy-free</li>
                <li className="m-badge">Till the plums run out</li>
              </ul>
            </div>
          </li>
          <li className="flavour m-surface-2">
            <div className="flavour__photo m-photo">
              <img src="https://images.unsplash.com/photo-1724805053558-aea1220afbfa?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8cGlzdGFjaGlvJTIwaWNlJTIwY3JlYW18ZW58MXwxfHx8MTc5MTQ0MDA2NHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=580&q=60" alt="Two scoops of pale green pistachio ice cream in a white cup" width="600" height="700" loading="lazy" />
            </div>
            <div className="flavour__body">
              <h3 className="m-text-4 flavour__name">Salted pistachio</h3>
              <p className="m-text flavour__text">Whole pistachios ground into the milk the night before, a pinch of sea salt at the end. Tastes green in the best way.</p>
              <ul className="flavour__tags">
                <li className="m-badge">Contains nuts</li>
                <li className="m-badge">Every week</li>
              </ul>
            </div>
          </li>
          <li className="flavour m-surface">
            <div className="flavour__photo m-photo">
              <img src="https://images.unsplash.com/photo-1707895601623-a0115d2bd91e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTZ8fHN0cmF3YmVycnklMjBpY2UlMjBjcmVhbSUyMHNjb29wfGVufDF8MXx8fDE3OTE0NDAwNjZ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=580&q=60" alt="A scoop of golden honey ice cream in a glass bowl on a red table" width="600" height="700" loading="lazy" />
            </div>
            <div className="flavour__body">
              <h3 className="m-text-4 flavour__name">Burnt honey</h3>
              <p className="m-text flavour__text">Heather honey from the Okafor hives, taken just past caramel so it turns a little bitter. Our oldest recipe.</p>
              <ul className="flavour__tags">
                <li className="m-badge">Every week</li>
              </ul>
            </div>
          </li>
          <li className="flavour m-surface-3">
            <div className="flavour__photo m-photo">
              <img src="https://images.unsplash.com/photo-1674595605055-fa617cb4f8d7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8aWNlJTIwY3JlYW0lMjBwaW50JTIwY29udGFpbmVyfGVufDF8MXx8fDE3OTE0NDAxMzR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=580&q=60" alt="A curl of dark chocolate ice cream lifted from a tub" width="600" height="700" loading="lazy" />
            </div>
            <div className="flavour__body">
              <h3 className="m-text-4 flavour__name">Dark chocolate &amp; rye</h3>
              <p className="m-text flavour__text">Seventy per cent chocolate with toasted rye crumbs from the bakery next door. It’s oat milk underneath, so everyone can have it.</p>
              <ul className="flavour__tags">
                <li className="m-badge">Dairy-free</li>
                <li className="m-badge">Contains gluten</li>
              </ul>
            </div>
          </li>
          <li className="flavour m-surface-2">
            <div className="flavour__photo m-photo">
              <img src="https://images.unsplash.com/photo-1788602563773-e9182c2053fb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8bWFuZ28lMjBzb3JiZXR8ZW58MXwxfHx8MTc5MTQ0MDA2N3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=580&q=60" alt="A hand holding a cone of yellow lemon curd ice cream in a park" width="600" height="700" loading="lazy" />
            </div>
            <div className="flavour__body">
              <h3 className="m-text-4 flavour__name">Lemon curd &amp; thyme</h3>
              <p className="m-text flavour__text">Curd stirred by hand, folded through a thyme cream in ribbons. Bright enough to wake you up on a grey afternoon.</p>
              <ul className="flavour__tags">
                <li className="m-badge">New this week</li>
              </ul>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
