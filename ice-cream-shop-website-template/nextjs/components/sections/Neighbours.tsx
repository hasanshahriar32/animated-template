/** neighbours: "From their field to your cone": two photo stickers that fly in and bump, and a list of eight local suppliers (animation: scene:bump) */
export default function Neighbours() {
  return (
    <section id="neighbours" data-8b-section="neighbours" className="neighbours">
      <div className="neighbours__meet">
        <div className="neighbours__side neighbours__side--l">
          <div className="neighbours__move">
            <div className="neighbours__photo m-photo">
              <img src="https://images.unsplash.com/photo-1632200823229-376320621350?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8bWlsayUyMGJvdHRsZXMlMjBmYXJtfGVufDF8MHx8fDE3OTE0NDAxMzN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=520&q=60" alt="Glass bottles of fresh milk standing in long grass" width="800" height="1000" loading="lazy" />
            </div>
            <p className="m-badge neighbours__label">Their field</p>
          </div>
        </div>
        <div className="neighbours__side neighbours__side--r">
          <div className="neighbours__move">
            <div className="neighbours__photo m-photo">
              <img src="https://images.unsplash.com/photo-1677896263326-18a6681eb9dd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8aWNlJTIwY3JlYW0lMjBjb25lJTIwcGluayUyMGJhY2tncm91bmR8ZW58MXwxfHx8MTc5MTQ0MDAzOXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=520&q=60" alt="A hand holding a cone covered in sprinkles against a pink wall" width="800" height="1000" loading="lazy" />
            </div>
            <p className="m-badge neighbours__label">Your cone</p>
          </div>
        </div>
      </div>
      <h2 className="m-text-2 neighbours__title">From their field to <span className="m-hl-3">your cone</span></h2>
      <p className="m-text neighbours__lead">Everything in the freezer comes from people we can walk or cycle to. These are the neighbours in this week’s tubs.</p>
      <ul className="neighbours__list m-surface" data-8b-items=":scope > li">
        <li>
          <h3 className="m-text-4">Hollow Lane Dairy</h3>
          <p className="m-text">Milk and double cream, at the door by five</p>
        </li>
        <li>
          <h3 className="m-text-4">Marta’s Orchard</h3>
          <p className="m-text">Plums now, quince in November</p>
        </li>
        <li>
          <h3 className="m-text-4">Stall 14, Saturday Market</h3>
          <p className="m-text">Whatever is ripest and ugliest</p>
        </li>
        <li>
          <h3 className="m-text-4">Okafor Bees</h3>
          <p className="m-text">Heather honey for the burnt honey</p>
        </li>
        <li>
          <h3 className="m-text-4">Green Row Allotments</h3>
          <p className="m-text">Bay, thyme, mint and lemon verbena</p>
        </li>
        <li>
          <h3 className="m-text-4">Rye &amp; Sons Bakery</h3>
          <p className="m-text">The rye crumbs in the chocolate</p>
        </li>
        <li>
          <h3 className="m-text-4">Halden Mill</h3>
          <p className="m-text">Flour for the cones we bake each morning</p>
        </li>
        <li>
          <h3 className="m-text-4">The Bean Shed</h3>
          <p className="m-text">Cocoa nibs, roasted on Fridays</p>
        </li>
      </ul>
    </section>
  );
}
