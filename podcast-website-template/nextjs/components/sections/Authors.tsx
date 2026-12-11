/** authors: grid of six author cards with round photos plus a count card, "+1,194 authors and a chair for you" (animation: scene:authors) */
export default function Authors() {
  return (
    <section id="authors" data-8b-section="authors">
      <div className="au-head">
        <h2 className="m-text-3" data-8b-motion="rise" data-8b-split="lines">1,200 authors, one rule: be curious out loud</h2>
        <p className="m-text-6">Engineers, bakers, astronomers and one retired lighthouse keeper. Nobody here was trained to broadcast, and that is the point.</p>
      </div>
      <ul className="au-grid" data-8b-items=":scope > li" data-8b-fixed="7">
        <li className="au-card">
          <img className="m-avatar au-face" src="https://images.unsplash.com/photo-1705645930353-0e335311ef20?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8aGVhZHNob3QlMjBtYW4lMjBzbWlsaW5nfGVufDF8MXx8fDE3OTEzMjE5MzZ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=260&h=260&q=60" alt="Dan Ferro smiling, in a blue shirt" width="500" height="500" loading="lazy" />
          <h3 className="m-text-4">Dan Ferro</h3>
          <p className="m-text-5 au-show">Small Bridges</p>
          <p className="m-text-5">Former structural engineer. Still spends his holidays under bridges.</p>
        </li>
        <li className="au-card">
          <img className="m-avatar au-face au-face--high" src="https://images.unsplash.com/photo-1790575188078-ccf27d081965?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTd8fGhlYWRzaG90JTIwd29tYW4lMjBsYXVnaGluZ3xlbnwxfDF8fHwxNzkxMzIxOTM2fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=240&q=60" alt="Aya Mori laughing" width="500" height="889" loading="lazy" />
          <h3 className="m-text-4">Aya Mori</h3>
          <p className="m-text-5 au-show">Night Kitchen</p>
          <p className="m-text-5">Bakes from midnight to six and records whatever the dough teaches her.</p>
        </li>
        <li className="au-card">
          <img className="m-avatar au-face" src="https://images.unsplash.com/photo-1761980958548-7babac83ef3d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8aGVhZHNob3QlMjBtYW4lMjBzbWlsaW5nfGVufDF8MXx8fDE3OTEzMjE5MzZ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=230&h=230&q=60" alt="Sam Achebe smiling in a collared shirt" width="500" height="500" loading="lazy" />
          <h3 className="m-text-4">Sam Achebe</h3>
          <p className="m-text-5 au-show">Odd Orbits</p>
          <p className="m-text-5">Planetarium guide who reads old star charts for fun.</p>
        </li>
        <li className="au-card">
          <img className="m-avatar au-face" src="https://images.unsplash.com/photo-1714462396046-29272a3cb549?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cG9ydHJhaXQlMjBwZXJzb24lMjBzdHVkaW8lMjBsaWdodHxlbnwxfDF8fHwxNzkxMzIxOTE2fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=210&h=210&q=60" alt="Priya Nair in a green shirt" width="500" height="500" loading="lazy" />
          <h3 className="m-text-4">Priya Nair</h3>
          <p className="m-text-5 au-show">Leaf Talk</p>
          <p className="m-text-5">Botanist with 140 plants and a name for each of them.</p>
        </li>
        <li className="au-card">
          <img className="m-avatar au-face" src="https://images.unsplash.com/photo-1636486183541-83634a8dc9a7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8cG9ydHJhaXQlMjBwZXJzb24lMjBzdHVkaW8lMjBsaWdodHxlbnwxfDF8fHwxNzkxMzIxOTE2fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=230&h=230&q=60" alt="Jonas Berg with long red hair" width="500" height="500" loading="lazy" />
          <h3 className="m-text-4">Jonas Berg</h3>
          <p className="m-text-5 au-show">Two Wheels</p>
          <p className="m-text-5">Bike courier turned city planner, still faster than the bus.</p>
        </li>
        <li className="au-card">
          <img className="m-avatar au-face" src="https://images.unsplash.com/photo-1780472872612-269d68330229?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8c21pbGluZyUyMHBvcnRyYWl0JTIwY29sb3JmdWwlMjBiYWNrZ3JvdW5kfGVufDF8MXx8fDE3OTEzMjE5MTV8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=240&h=240&q=60" alt="Ravi Menon smiling in a colourful scarf" width="500" height="500" loading="lazy" />
          <h3 className="m-text-4">Ravi Menon</h3>
          <p className="m-text-5 au-show">Side B</p>
          <p className="m-text-5">Record collector who only plays the songs nobody asked for.</p>
        </li>
        <li className="au-card au-card--more">
          <a className="au-face au-more" href="#submit">
            <span className="m-text-7 au-more__num">+1,194</span>
            <span className="m-text-5 au-more__label">authors and a chair for you</span>
          </a>
        </li>
      </ul>
    </section>
  );
}
