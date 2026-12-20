/** stockists: a line about stockists, eight bookshops with their cities and a wide photo of a bookshop */
export default function Shelf() {
  return (
    <section id="shelf" data-8b-section="stockists" aria-labelledby="shelf-title">
      <div className="shelf__head">
        <h2 className="m-text-2" id="shelf-title" data-8b-motion="rise" data-8b-split="lines">On the shelf</h2>
        <p data-8b-motion="ink" data-8b-split="words">You'll find our books in more than 140 independent bookshops across the UK and Ireland. These eight have stocked every title since the first.</p>
      </div>
      <ul className="shelf__shops" data-8b-items="">
        <li className="shop">
          <p className="m-text-6">Hatch &amp; Pine</p>
          <p className="m-text-5">Leeds</p>
        </li>
        <li className="shop">
          <p className="m-text-6">The Lantern</p>
          <p className="m-text-5">York</p>
        </li>
        <li className="shop">
          <p className="m-text-6">Oxbow Books</p>
          <p className="m-text-5">Manchester</p>
        </li>
        <li className="shop">
          <p className="m-text-6">Paper Street</p>
          <p className="m-text-5">Glasgow</p>
        </li>
        <li className="shop">
          <p className="m-text-6">The Long Room</p>
          <p className="m-text-5">Bristol</p>
        </li>
        <li className="shop">
          <p className="m-text-6">Cobble Books</p>
          <p className="m-text-5">Norwich</p>
        </li>
        <li className="shop">
          <p className="m-text-6">Kite Bookshop</p>
          <p className="m-text-5">Liverpool</p>
        </li>
        <li className="shop">
          <p className="m-text-6">Driftwood Books</p>
          <p className="m-text-5">Galway</p>
        </li>
      </ul>
      <figure className="shelf__photo" data-8b-motion="leaf">
        <img src="https://images.unsplash.com/photo-1761472693476-98f3a00568b5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8aW5kZXBlbmRlbnQlMjBib29rc2hvcCUyMGludGVyaW9yfGVufDF8MHx8fDE3OTE0NzE1MTJ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1220&q=60" width="3130" height="2075" alt="Readers browsing tall shelves in a bookshop lit by paper lamps" loading="lazy" />
      </figure>
    </section>
  );
}
