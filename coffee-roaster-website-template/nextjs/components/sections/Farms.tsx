/** farms: a photo and three partner farms with place, year and a line each */
export default function Farms() {
  return (
    <section id="farms" data-8b-section="farms" className="farms">
      <div className="farms__photo">
        <img src="https://images.unsplash.com/photo-1790492486342-5058f2637317?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y29mZmVlJTIwY2hlcnJpZXMlMjBoYW5kc3xlbnwxfDB8fHwxNzkxNTY3Nzk0fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1270&q=60" alt="Hands holding ripe red coffee cherries over a woven basket" width="1600" height="1067" loading="lazy" />
      </div>
      <div className="farms__text">
        <h2 className="lockup lockup--left" data-8b-motion="lockup" data-8b-items=":scope > *">
          <span className="m-text-3">Bought direct</span>
          <span className="m-text-2">Three farms</span>
          <span className="m-text-3">The same growers, year after year</span>
        </h2>
        <p className="farms__intro m-text">We buy from three places we have visited, at a price agreed before the harvest and paid before the coffee ships. Most of our shelf comes from them.</p>
        <ul className="farms__list" data-8b-items=":scope > li">
          <li data-8b-motion="rule">
            <h3 className="m-text-2">Gatare</h3>
            <p className="m-text-3">Nyamasheke, Rwanda · since 2019</p>
            <p className="m-text">A washing station on the hills above Lake Kivu, run by a cooperative of six hundred smallholders.</p>
          </li>
          <li data-8b-motion="rule">
            <h3 className="m-text-2">Hambela</h3>
            <p className="m-text-3">Guji, Ethiopia · since 2021</p>
            <p className="m-text">Natural coffees dried whole on raised beds for three weeks. The fruit is where the strawberry comes from.</p>
          </li>
          <li data-8b-motion="rule">
            <h3 className="m-text-2">La Esperanza</h3>
            <p className="m-text-3">Huila, Colombia · since 2020</p>
            <p className="m-text">A family farm at 1,800 metres. We buy their whole washed lot every spring.</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
