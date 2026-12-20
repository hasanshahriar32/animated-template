/** regional: four day-trip destinations with a held photo frame that changes with each one (animation: scene:regional) */
export default function Regional() {
  return (
    <section id="regional" data-8b-section="regional">
      <div className="rg-head">
        <h2 className="m-text-2" data-8b-motion="stepRise" data-8b-enter="90%">Beyond the Airport</h2>
        <p className="m-text-3" data-8b-motion="stepRise" data-8b-enter="90%">Day trips, winery runs and the drive to the coast at a fixed price, with the same driver both ways.</p>
      </div>
      <div className="rg-body">
        <div className="rg-media">
          <div className="rg-frame" data-8b-items="" data-8b-fixed="4">
            <img className="rg-photo" src="https://images.unsplash.com/photo-1611900284946-627747f3d2a6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8bW9ybmluZ3RvbiUyMHBlbmluc3VsYXxlbnwxfDB8fHwxNzkxNTcxMDE0fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=410&amp;q=60" width="1600" height="1200" alt="Surf breaking on a sandy point of the Mornington Peninsula, from above" loading="lazy" />
            {" "}
            <img className="rg-photo" src="https://images.unsplash.com/photo-1596016003453-21f932ac2051?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cGhpbGxpcCUyMGlzbGFuZHxlbnwxfDB8fHwxNzkxNTcwOTcwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=410&amp;q=60" width="1600" height="1200" alt="A wooden boardwalk over green headland on Phillip Island" loading="lazy" />
            {" "}
            <img className="rg-photo" src="https://images.unsplash.com/photo-1749039415784-875764ba6523?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8eWFycmElMjB2YWxsZXklMjB2aW5leWFyZHxlbnwxfDB8fHwxNzkxNTcxMDE2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=460&amp;q=60" width="1600" height="1067" alt="Rows of vines and two farm dams in a valley, from above" loading="lazy" />
            {" "}
            <img className="rg-photo" src="https://images.unsplash.com/photo-1596015988036-9904322d3a58?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Z3JlYXQlMjBvY2VhbiUyMHJvYWR8ZW58MXwwfHx8MTc5MTU3MTAxOHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=410&amp;q=60" width="1600" height="1200" alt="The coast road winding above a turquoise bay" loading="lazy" />
          </div>
        </div>
        <ol className="rg-list" data-8b-items="" data-8b-fixed="4">
          <li className="rg-item">
            <h3 className="m-text-5">Mornington Peninsula</h3>
            <p className="m-text-4">1 hr 10 from the CBD · from $165</p>
            <p className="m-text-6">Hot springs, surf beaches and cellar doors. We wait, or come back at a time you choose.</p>
          </li>
          <li className="rg-item">
            <h3 className="m-text-5">Phillip Island</h3>
            <p className="m-text-4">1 hr 50 from the CBD · from $260</p>
            <p className="m-text-6">The Nobbies boardwalk and the evening penguin parade, with a pickup after the last viewing.</p>
          </li>
          <li className="rg-item">
            <h3 className="m-text-5">Yarra Valley</h3>
            <p className="m-text-4">1 hr 05 from the CBD · from $150</p>
            <p className="m-text-6">A day between cellar doors with a driver who knows which ones open on a Monday.</p>
          </li>
          <li className="rg-item">
            <h3 className="m-text-5">Great Ocean Road</h3>
            <p className="m-text-4">1 hr 30 to Torquay · from $210</p>
            <p className="m-text-6">The coast road as far as Lorne or Apollo Bay, one way or a full day out and back.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
