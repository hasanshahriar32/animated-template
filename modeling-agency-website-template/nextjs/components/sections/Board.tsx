/** board: casting index: six names with height, home town and where they were spotted, beside a sticky frame of six portraits (animation: scene:board) */
export default function Board() {
  return (
    <section id="board" data-8b-section="board" aria-labelledby="board-title">
      <div className="bd-head">
        <h2 className="m-text-3" id="board-title" data-8b-motion="rise" data-8b-enter="90%" data-8b-split="lines">The new board</h2>
        <div>
          <p className="m-text">Six faces we met this year. None of them had stood in front of a camera before; all of them are booking now.</p>
          {" "}
          <a className="m-link" href="#contact">Apply to join the board</a>
        </div>
      </div>
      <div className="bd-index">
        <ol className="bd-names" data-8b-items=":scope > li">
          <li className="bd-item">
            <h3 className="m-text-3 bd-name">Maren Holt</h3>
            <p className="m-text-4 bd-meta">175 cm · Peckham · Spotted in a record shop</p>
          </li>
          <li className="bd-item">
            <h3 className="m-text-3 bd-name">Kai Tanaka-Reid</h3>
            <p className="m-text-4 bd-meta">186 cm · Bethnal Green · Spotted on court three</p>
          </li>
          <li className="bd-item">
            <h3 className="m-text-3 bd-name">Noor Haddad</h3>
            <p className="m-text-4 bd-meta">176 cm · Leeds · Spotted at a bus stop in the snow</p>
          </li>
          <li className="bd-item">
            <h3 className="m-text-3 bd-name">Theo Callan</h3>
            <p className="m-text-4 bd-meta">188 cm · Glasgow · Spotted in a gig queue</p>
          </li>
          <li className="bd-item">
            <h3 className="m-text-3 bd-name">Ines Varga</h3>
            <p className="m-text-4 bd-meta">174 cm · Bristol · Spotted in a library</p>
          </li>
          <li className="bd-item">
            <h3 className="m-text-3 bd-name">Joy Mensah</h3>
            <p className="m-text-4 bd-meta">172 cm · Brixton · Spotted at a Sunday market</p>
          </li>
        </ol>
        <div className="bd-frame" data-8b-items=":scope > figure">
          <figure className="bd-photo">
            <img src="https://images.unsplash.com/photo-1721956514577-f6c15d73e585?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8cG9ydHJhaXQlMjBjb2xvcmVkJTIwYmFja2Ryb3AlMjBzdHVkaW98ZW58MXwxfHx8MTc5MTMyMTgzN3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" width="1600" height="2400" alt="Maren Holt, short red hair, against a teal wall" loading="lazy" />
            <figcaption className="m-text-4">Maren Holt</figcaption>
          </figure>
          <figure className="bd-photo">
            <img src="https://images.unsplash.com/photo-1681097561932-36d0df02b379?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8eW91bmclMjBtYW4lMjBwb3J0cmFpdCUyMHN0dWRpb3xlbnwxfDF8fHwxNzkxMzIxODE4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=690&amp;q=60" width="1600" height="2844" alt="Kai Tanaka-Reid in a white shirt against a yellow wall" loading="lazy" />
            <figcaption className="m-text-4">Kai Tanaka-Reid</figcaption>
          </figure>
          <figure className="bd-photo">
            <img src="https://images.unsplash.com/photo-1679466061812-211a6b737175?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8eW91bmclMjB3b21hbiUyMHBvcnRyYWl0JTIwcGxhaW4lMjBiYWNrZ3JvdW5kfGVufDF8MXx8fDE3OTEzMjE4MTl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=690&amp;q=60" width="1600" height="2395" alt="Noor Haddad wearing a fine necklace against a pale wall" loading="lazy" />
            <figcaption className="m-text-4">Noor Haddad</figcaption>
          </figure>
          <figure className="bd-photo">
            <img src="https://images.unsplash.com/photo-1746491183938-8550a53f6429?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8d29tYW4lMjBwb3J0cmFpdCUyMHdhcm0lMjBsaWdodCUyMG9yYW5nZXxlbnwxfDJ8fHwxNzkxMzIxODIzfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=790&amp;q=60" width="1600" height="1587" alt="Theo Callan with curly red hair in low light" loading="lazy" />
            <figcaption className="m-text-4">Theo Callan</figcaption>
          </figure>
          <figure className="bd-photo">
            <img src="https://images.unsplash.com/photo-1637325262485-5cf1abb98c05?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjF8fG5hdHVyYWwlMjBmYWNlJTIwcG9ydHJhaXQlMjBubyUyMG1ha2V1cHxlbnwxfDF8fHwxNzkxMzIxODM2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=690&amp;q=60" width="1600" height="2399" alt="Ines Varga in a grey turtleneck" loading="lazy" />
            <figcaption className="m-text-4">Ines Varga</figcaption>
          </figure>
          <figure className="bd-photo">
            <img src="https://images.unsplash.com/photo-1656534439580-19c4de76498b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fG5hdHVyYWwlMjBmYWNlJTIwcG9ydHJhaXQlMjBubyUyMG1ha2V1cHxlbnwxfDF8fHwxNzkxMzIxODM2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=690&amp;q=60" width="1600" height="2400" alt="Joy Mensah outdoors in soft green light" loading="lazy" />
            <figcaption className="m-text-4">Joy Mensah</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
