/** teachers: five teachers as photo cards on coloured blocks, each with a name, a style and a short story (animation: scene:teachers) */
export default function Teachers() {
  return (
    <section id="teachers" data-8b-section="teachers" aria-labelledby="teachers-title">
      <div className="wrap">
        <div className="te__head">
          <h2 id="teachers-title" className="te__title m-text-2">The people who count you in</h2>
          <p className="te__lead m-text-4">Five teachers who still remember their own first class. They teach the whole room, not the front row.</p>
        </div>
        <ul className="te__line" data-8b-items=":scope > .te__card" data-8b-fixed="5">
          <li className="te__card">
            <div className="te__visual">
              <span className="te__block m-surface-2" aria-hidden="true" />
              <figure className="te__photo m-frame-3">
                <img src="https://images.unsplash.com/photo-1761882636448-cf48b733786f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mjl8fGNvbnRlbXBvcmFyeSUyMGRhbmNlcnxlbnwxfDF8fHwxNzkxNDA1MDI4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=260&amp;q=60" alt="Kofi dancing in a loose jacket and trainers" width="1600" height="2400" loading="lazy" />
              </figure>
            </div>
            <h3 className="te__name m-text-5">Kofi</h3>
            <p className="m-text-3">Hip-hop</p>
            <p className="m-text-6">Learnt in a church hall in Chapeltown and still warms up to Motown. Judges battles at weekends.</p>
          </li>
          <li className="te__card">
            <div className="te__visual">
              <span className="te__block m-plus" aria-hidden="true" />
              <figure className="te__photo m-frame-2">
                <img src="https://images.unsplash.com/photo-1558717501-a5c52f98333d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8eW91bmclMjBtYW4lMjBkYW5jZXIlMjBwb3J0cmFpdHxlbnwxfDF8fHwxNzkxNDA0OTg2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=260&amp;q=60" alt="Marco mid-step in black clothes against a grey wall" width="1600" height="2400" loading="lazy" />
              </figure>
            </div>
            <h3 className="te__name m-text-5">Marco</h3>
            <p className="m-text-3">Salsa and bachata</p>
            <p className="m-text-6">Ten years of Cuban salsa in Leeds. Rotates partners faster than anyone, himself included.</p>
          </li>
          <li className="te__card">
            <div className="te__visual">
              <span className="te__block m-surface-3" aria-hidden="true" />
              <figure className="te__photo m-frame-4">
                <img src="https://images.unsplash.com/photo-1779400203775-3baef1c33090?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8d29tYW4lMjBkYW5jaW5nJTIwd2hpdGUlMjBiYWNrZ3JvdW5kfGVufDF8MXx8fDE3OTE0MDQ5ODZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=260&amp;q=60" alt="Ines dancing with her hair flying" width="1600" height="2413" loading="lazy" />
              </figure>
            </div>
            <h3 className="te__name m-text-5">Ines</h3>
            <p className="m-text-3">Contemporary</p>
            <p className="m-text-6">Danced with two touring companies; now teaches floor work to accountants and nurses.</p>
          </li>
          <li className="te__card">
            <div className="te__visual">
              <span className="te__block m-surface" aria-hidden="true" />
              <figure className="te__photo m-frame-3">
                <img src="https://images.unsplash.com/photo-1642804479877-03311d91a15a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTV8fGhlZWxzJTIwZGFuY2UlMjB3b21hbnxlbnwxfDF8fHwxNzkxNDA1MDQ2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=260&amp;q=60" alt="Tash in heels kicking one leg high against a wall" width="1600" height="2000" loading="lazy" />
              </figure>
            </div>
            <h3 className="te__name m-text-5">Tash</h3>
            <p className="m-text-3">Heels</p>
            <p className="m-text-6">Dances in music videos and believes everyone has a walk in them, including you.</p>
          </li>
          <li className="te__card">
            <div className="te__visual">
              <span className="te__block m-surface-2" aria-hidden="true" />
              <figure className="te__photo m-frame">
                <img src="https://images.unsplash.com/photo-1596518997952-3bcbf6583301?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8eW91bmclMjBtYW4lMjBkYW5jZXIlMjBwb3J0cmFpdHxlbnwxfDF8fHwxNzkxNDA0OTg2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=250&amp;q=60" alt="Dev kicking out a leg on a concrete floor" width="1600" height="2400" loading="lazy" />
              </figure>
            </div>
            <h3 className="te__name m-text-5">Dev</h3>
            <p className="m-text-3">Swing</p>
            <p className="m-text-6">Found lindy hop at thirty and never stopped bouncing. Runs the Sunday social upstairs.</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
