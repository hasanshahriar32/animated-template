/** bonds: a wall of ruled cells that shifts row by row from stack bond to half bond to third bond while the section is held (animation: scene:bonds) */
export default function Bonds() {
  return (
    <section id="bonds" data-8b-section="bonds" aria-labelledby="bonds-title">
      <div className="bd__track">
        <div className="bd__stage">
          <div className="bd__side">
            <h2 id="bonds-title" className="bd__title m-text-3" data-8b-motion="bond"><span className="line">One tile,</span> <span className="line">three walls</span></h2>
            <p className="bd__lead m-text">Move every other row and the same tile changes character. The bond also decides how many tiles you cut.</p>
            <ol className="bd__names" data-8b-items=":scope > li">
              <li className="bd__name">
                <h3 className="m-text-6">Stack bond</h3>
                <p className="m-text-4">Joints straight both ways. Calm, modern, kind to big squares.</p>
              </li>
              <li className="bd__name">
                <h3 className="m-text-6">Half bond</h3>
                <p className="m-text-4">Every other row moved by half a tile: the brick pattern of metro walls.</p>
              </li>
              <li className="bd__name">
                <h3 className="m-text-6">Third bond</h3>
                <p className="m-text-4">Rows moved by a third. The safe choice for long porcelain planks.</p>
              </li>
            </ol>
          </div>
          <div className="bd__wall" aria-hidden="true">
            <div className="bd__row">
              <span className="bd__cell" />
              <span className="bd__cell bd__cell--y" />
              <span className="bd__cell">
                <img src="https://images.unsplash.com/photo-1699543909013-4b9c73081b48?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Z3JvdXR8ZW58MXwwfHx8MTc5MTU2Nzk3MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=230&amp;q=60" alt="" width="8192" height="5464" loading="lazy" />
              </span>
              <span className="bd__cell" />
              <span className="bd__cell bd__cell--b" />
              <span className="bd__cell" />
              <span className="bd__cell bd__cell--r" />
            </div>
            <div className="bd__row">
              <span className="bd__cell">
                <img src="https://images.unsplash.com/photo-1586347956109-8ea88e918ec2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cmVkJTIwY2VyYW1pYyUyMHRpbGVzfGVufDF8Mnx8fDE3OTE1Njc4NTR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=180&amp;q=60" alt="" width="3877" height="4160" loading="lazy" />
              </span>
              <span className="bd__cell" />
              <span className="bd__cell bd__cell--k" />
              <span className="bd__cell" />
              <span className="bd__cell bd__cell--y" />
              <span className="bd__cell">
                <img src="https://images.unsplash.com/photo-1667752656500-a776cba67958?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8d2hpdGUlMjBnbG9zc3klMjB0aWxlc3xlbnwxfDJ8fHwxNzkxNTY3ODU0fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=180&amp;q=60" alt="" width="4000" height="4000" loading="lazy" />
              </span>
              <span className="bd__cell" />
            </div>
            <div className="bd__row">
              <span className="bd__cell" />
              <span className="bd__cell bd__cell--r" />
              <span className="bd__cell" />
              <span className="bd__cell">
                <img src="https://images.unsplash.com/photo-1684793219162-8b2e705f0859?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8dGlsaW5nJTIwZmxvb3J8ZW58MXwwfHx8MTc5MTU2Nzg1M3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=230&amp;q=60" alt="" width="5938" height="3852" loading="lazy" />
              </span>
              <span className="bd__cell" />
              <span className="bd__cell bd__cell--b" />
              <span className="bd__cell" />
            </div>
            <div className="bd__row">
              <span className="bd__cell bd__cell--b" />
              <span className="bd__cell" />
              <span className="bd__cell">
                <img src="https://images.unsplash.com/photo-1731652423371-e44f218f9fa5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGJsYWNrJTIwdGlsZXN8ZW58MXwyfHx8MTc5MTU2Nzg1NHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=180&amp;q=60" alt="" width="3150" height="3150" loading="lazy" />
              </span>
              <span className="bd__cell bd__cell--y" />
              <span className="bd__cell" />
              <span className="bd__cell bd__cell--g" />
              <span className="bd__cell" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
