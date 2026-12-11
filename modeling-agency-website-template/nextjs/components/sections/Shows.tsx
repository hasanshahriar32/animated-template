/** shows: horizontal track of five photo cards for first shows and campaigns (animation: scene:shows) */
export default function Shows() {
  return (
    <section id="shows" data-8b-section="shows" aria-labelledby="shows-title">
      <div className="sh-head">
        <h2 className="m-text-3" id="shows-title" data-8b-motion="rise" data-8b-enter="90%" data-8b-split="lines">First shows, first campaigns</h2>
        <p className="m-text">Where the board walked and shot this season. Every one of these was somebody's first job.</p>
      </div>
      <div className="sh-pin">
        <div className="sh-view">
          <ul className="sh-track" data-8b-items=":scope > li" data-8b-fixed="5">
            <li className="m-card">
              <img className="m-card__img" src="https://images.unsplash.com/photo-1733324961705-97bd6cd7f4ba?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8YmFja3N0YWdlJTIwZmFzaGlvbiUyMHdlZWt8ZW58MXwxfHx8MTc5MTMyMTgxN3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" width="1600" height="2400" alt="A model in an orange dress walking a runway" loading="lazy" />
              <span className="m-badge-2 m-card__top">Debut show</span>
              <p className="m-text-5 m-card__title">Maren Holt opens her first London show</p>
            </li>
            <li className="m-card">
              <img className="m-card__img" src="https://images.unsplash.com/photo-1733322987284-4210857c2ada?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8YmFja3N0YWdlJTIwZmFzaGlvbiUyMHdlZWt8ZW58MXwxfHx8MTc5MTMyMTgxN3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" width="1600" height="2400" alt="A male model walking a runway in front of an audience" loading="lazy" />
              <span className="m-badge-2 m-card__top">First walk</span>
              <p className="m-text-5 m-card__title">Kai Tanaka-Reid in Milan men's week</p>
            </li>
            <li className="m-card">
              <img className="m-card__img" src="https://images.unsplash.com/photo-1650057961082-d77233053b1b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8YmFja3N0YWdlJTIwZmFzaGlvbiUyMHdlZWt8ZW58MXwxfHx8MTc5MTMyMTgxN3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" width="1600" height="2396" alt="A line of models walking a dark runway" loading="lazy" />
              <span className="m-badge-2 m-card__top">Closing look</span>
              <p className="m-text-5 m-card__title">Noor Haddad closes a Paris show three months after the bus stop</p>
            </li>
            <li className="m-card">
              <img className="m-card__img" src="https://images.unsplash.com/photo-1546672657-61d12fae638c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8ZmFzaGlvbiUyMHNob3clMjByYWluY29hdCUyMG1vZGVsc3xlbnwxfDF8fHwxNzkxMzIxNzk2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=610&amp;q=60" width="1600" height="2397" alt="Two models in long coats standing on stone stairs" loading="lazy" />
              <span className="m-badge-2 m-card__top">Campaign</span>
              <p className="m-text-5 m-card__title">Ines Varga and Joy Mensah for an outerwear label</p>
            </li>
            <li className="m-card">
              <img className="m-card__img" src="https://images.unsplash.com/photo-1779398260978-291b1f4bb472?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fGZhc2hpb24lMjBlZGl0b3JpYWwlMjBjYW1wYWlnbnxlbnwxfDB8fHwxNzkxMzIxODIyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=870&amp;q=60" width="1600" height="1280" alt="Two faces close together in warm light for a beauty story" loading="lazy" />
              <span className="m-badge-2 m-card__top">Editorial</span>
              <p className="m-text-5 m-card__title">Joy Mensah's first beauty story, shot in one afternoon</p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
