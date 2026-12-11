/** glazes: five house glaze bays that travel sideways on one held screen, each colour field rising as the bay crosses the middle (animation: scene:glazes) */
export default function Glazes() {
  return (
    <section id="glazes" data-8b-section="glazes" aria-labelledby="glazes-title">
      <div className="gz__stage">
        <div className="gz__head">
          <h2 id="glazes-title" className="gz__title m-text-3"><span className="line">Five house</span> <span className="line">glazes</span></h2>
          <p className="m-text">Our own colours, dipped for us by a small pottery in Stoke-on-Trent. Every one comes as a square, a metro and a hexagon.</p>
        </div>
        <ul className="gz__rail" data-8b-items=":scope > li">
          <li className="gz__bay gz__bay--cobalt">
            <div className="gz__top">
              <div className="gz__field" aria-hidden="true">
                <span className="fill" />
              </div>
              <figure className="gz__photo">
                <img src="https://images.unsplash.com/photo-1623790266737-58d47396b16b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8Ymx1ZSUyMHNxdWFyZSUyMHRpbGVzfGVufDF8Mnx8fDE3OTE1Njc5NzB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=400&amp;q=60" alt="Small teal-blue square tiles reflecting a white cloud" width="3777" height="3791" loading="lazy" />
              </figure>
            </div>
            <div className="gz__text">
              <h3 className="m-text-6">Cobalt</h3>
              <p className="m-text-4">Deep blue that darkens where the glaze pools at the edge.</p>
            </div>
          </li>
          <li className="gz__bay gz__bay--saffron">
            <div className="gz__top">
              <div className="gz__field" aria-hidden="true">
                <span className="fill" />
              </div>
              <figure className="gz__photo">
                <img src="https://images.unsplash.com/photo-1787274345260-0cdcb246d957?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8bXVzdGFyZCUyMHRpbGVzfGVufDF8Mnx8fDE3OTE1Njc5NzB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=370&amp;q=60" alt="Yellow glazed tiles with raised flowers and grey leaves" width="4742" height="5071" loading="lazy" />
              </figure>
            </div>
            <div className="gz__text">
              <h3 className="m-text-6">Saffron</h3>
              <p className="m-text-4">A warm yellow that holds its colour in a north-facing room.</p>
            </div>
          </li>
          <li className="gz__bay gz__bay--signal">
            <div className="gz__top">
              <div className="gz__field" aria-hidden="true">
                <span className="fill" />
              </div>
              <figure className="gz__photo">
                <img src="https://images.unsplash.com/photo-1786737554096-4b22c03ad991?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHJlZCUyMGNlcmFtaWMlMjB0aWxlc3xlbnwxfDJ8fHwxNzkxNTY3ODU0fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=400&amp;q=60" alt="Narrow red tiles laid vertically behind a shelf with two pump bottles" width="2450" height="2450" loading="lazy" />
              </figure>
            </div>
            <div className="gz__text">
              <h3 className="m-text-6">Signal</h3>
              <p className="m-text-4">Pillar-box red with a gloss deep enough to show the brush.</p>
            </div>
          </li>
          <li className="gz__bay gz__bay--chalk">
            <div className="gz__top">
              <div className="gz__field" aria-hidden="true">
                <span className="fill" />
              </div>
              <figure className="gz__photo">
                <img src="https://images.unsplash.com/photo-1633139514445-5f059d810ea1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8c3Vid2F5JTIwdGlsZXN8ZW58MXwyfHx8MTc5MTU2Nzg1NHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=370&amp;q=60" alt="A wall of white bevelled tiles crossed by a zigzag of red tiles" width="3001" height="3245" loading="lazy" />
              </figure>
            </div>
            <div className="gz__text">
              <h3 className="m-text-6">Chalk</h3>
              <p className="m-text-4">Not quite white, so grout of any colour reads as a line.</p>
            </div>
          </li>
          <li className="gz__bay gz__bay--ink">
            <div className="gz__top">
              <div className="gz__field" aria-hidden="true">
                <span className="fill" />
              </div>
              <figure className="gz__photo">
                <img src="https://images.unsplash.com/photo-1703868669362-562283170216?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8dGlsZWQlMjBraXRjaGVufGVufDF8MHx8fDE3OTE1Njc5NzB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=500&amp;q=60" alt="A kitchen splashback of black metro tiles above a dark worktop" width="3224" height="2576" loading="lazy" />
              </figure>
            </div>
            <div className="gz__text">
              <h3 className="m-text-6">Ink</h3>
              <p className="m-text-4">Blue-black gloss that turns a small room into a deep one.</p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
