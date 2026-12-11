/** shows: eight show tiles in a row that scrolls sideways while the section is pinned, with colour trails behind the tiles (animation: scene:shows) */
export default function Shows() {
  return (
    <section id="shows" data-8b-section="shows">
      <div className="sh-stage">
        <div className="sh-head">
          <h2 className="m-text-3">Shows for every odd curiosity</h2>
          <p className="m-text-6">Eight of 640. Each one made by someone who can talk about one thing for hours, and does.</p>
          {" "}
          <a className="m-btn-2" href="/shows">Browse all shows</a>
        </div>
        <ul className="sh-track" data-8b-items=":scope > li">
          <li className="sh-cell">
            <article className="sh-tile m-surface">
              <img src="https://images.unsplash.com/photo-1634153508479-0ba621306b7a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Zm9vdGJyaWRnZXxlbnwxfDF8fHwxNzkxMzIxOTU2fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=400&q=60" alt="A long suspension footbridge crossing a forested valley" width="800" height="1000" loading="lazy" />
              {" "}
              <div className="sh-text">
                <span className="m-badge">Engineering</span>
                <h3 className="m-text-4">Small Bridges</h3>
                <p className="m-text-5">with Dan Ferro · 41 episodes</p>
              </div>
            </article>
          </li>
          <li className="sh-cell">
            <article className="sh-tile m-surface-2">
              <img src="https://images.unsplash.com/photo-1738898326912-83ec04de4ccf?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8YmFrZXJ5JTIwYnJlYWQlMjBuaWdodHxlbnwxfDF8fHwxNzkxMzIxOTU2fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=400&q=60" alt="A small bakery counter stacked with loaves and pastries" width="800" height="1000" loading="lazy" />
              {" "}
              <div className="sh-text">
                <span className="m-badge">Food</span>
                <h3 className="m-text-4">Night Kitchen</h3>
                <p className="m-text-5">with Aya Mori · 12 episodes</p>
              </div>
            </article>
          </li>
          <li className="sh-cell">
            <article className="sh-tile m-surface-3">
              <img src="https://images.unsplash.com/photo-1724399854676-6d1e5393b5c2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8bW9vbiUyMHN1cmZhY2V8ZW58MXwxfHx8MTc5MTMyMTk1N3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=400&q=60" alt="A crescent moon close up against a black sky" width="800" height="1000" loading="lazy" />
              {" "}
              <div className="sh-text">
                <span className="m-badge">Space</span>
                <h3 className="m-text-4">Odd Orbits</h3>
                <p className="m-text-5">with Sam Achebe · 7 episodes</p>
              </div>
            </article>
          </li>
          <li className="sh-cell">
            <article className="sh-tile sh-tile--light">
              <img src="https://images.unsplash.com/photo-1610491064924-bd5fa1c96640?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NDB8fGhvdXNlcGxhbnRzfGVufDF8MXx8fDE3OTEzMjE5NTh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=400&q=60" alt="A large monstera leaf by a white curtain" width="800" height="1000" loading="lazy" />
              {" "}
              <div className="sh-text">
                <span className="m-badge">Plants</span>
                <h3 className="m-text-4">Leaf Talk</h3>
                <p className="m-text-5">with Priya Nair · 26 episodes</p>
              </div>
            </article>
          </li>
          <li className="sh-cell">
            <article className="sh-tile m-surface">
              <img src="https://images.unsplash.com/photo-1501595032458-9432edb2dbbf?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Y3ljbGlzdCUyMGNpdHl8ZW58MXwxfHx8MTc5MTMyMTk1OXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=400&q=60" alt="A cyclist crossing road markings seen from above" width="800" height="1000" loading="lazy" />
              {" "}
              <div className="sh-text">
                <span className="m-badge">Cities</span>
                <h3 className="m-text-4">Two Wheels</h3>
                <p className="m-text-5">with Jonas Berg · 33 episodes</p>
              </div>
            </article>
          </li>
          <li className="sh-cell">
            <article className="sh-tile m-surface-2">
              <img src="https://images.unsplash.com/photo-1641756570864-dce8323a9147?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHVuZGVyd2F0ZXIlMjBvY2VhbnxlbnwxfDF8fHwxNzkxMzIxOTU5fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=400&q=60" alt="A deep blue wave seen from just below the surface" width="800" height="1000" loading="lazy" />
              {" "}
              <div className="sh-text">
                <span className="m-badge">Oceans</span>
                <h3 className="m-text-4">The Deep End</h3>
                <p className="m-text-5">with Kai Moana · 19 episodes</p>
              </div>
            </article>
          </li>
          <li className="sh-cell">
            <article className="sh-tile m-surface-3">
              <img src="https://images.unsplash.com/photo-1645523906695-d33575166412?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8dmlueWwlMjByZWNvcmQlMjBwbGF5ZXJ8ZW58MXwxfHx8MTc5MTMyMTk2MHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=400&q=60" alt="A red vinyl record spinning on a turntable" width="800" height="1000" loading="lazy" />
              {" "}
              <div className="sh-text">
                <span className="m-badge">Music</span>
                <h3 className="m-text-4">Side B</h3>
                <p className="m-text-5">with Ravi Menon · 52 episodes</p>
              </div>
            </article>
          </li>
          <li className="sh-cell">
            <article className="sh-tile sh-tile--light">
              <img src="https://images.unsplash.com/photo-1632053123075-48adab29994c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Y2hlc3MlMjBib2FyZHxlbnwxfDF8fHwxNzkxMzIxOTYxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=400&q=60" alt="Chess pieces mid-game on a red and white board" width="800" height="1000" loading="lazy" />
              {" "}
              <div className="sh-text">
                <span className="m-badge">Games</span>
                <h3 className="m-text-4">Opening Moves</h3>
                <p className="m-text-5">with Vera Lind · 15 episodes</p>
              </div>
            </article>
          </li>
        </ul>
      </div>
    </section>
  );
}
