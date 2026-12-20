import type { CSSProperties } from 'react';

/** opening: two screens: a framed photo panel with the club name set huge and two buttons, then a clay-coloured screen with the club's origin statement, two photos and the court count (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening">
      <div className="op-hold">
        <div className="op-intro">
          <div className="op-panel">
            <div className="op-zoom">
              <div className="op-drift">
                <img className="op-photo" src="https://images.unsplash.com/photo-1658530190197-29f63baaa460?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y2xheSUyMGNvdXJ0JTIwdGVubmlzJTIwcGxheWVyfGVufDF8MHx8fDE3OTE0NjY3NDN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" width="1600" height="900" alt="A red clay tennis court seen from above, one player and a long evening shadow across the lines" fetchPriority="high" />
              </div>
            </div>
            <div className="op-light" aria-hidden="true" />
            <div className="op-shade" aria-hidden="true" />
            <div className="op-dim" aria-hidden="true" />
            <div className="op-foot">
              <p className="op-lede m-text-4">A members' tennis club in Leeds, on the floor of an old brickworks. Red brick courts from April to October, a roof over two of them all winter.</p>
              <div className="op-actions">
                <a className="m-btn" href="#membership">
                  <span className="m-btn__label">Become a member</span>
                </a>
                {" "}
                <a className="m-btn-2" href="#contact">
                  <span className="m-btn__label">Book a trial hit</span>
                </a>
              </div>
            </div>
          </div>
        </div>
        <h1 className="op-mark m-text-6" style={{ '--len': "9" } as CSSProperties}><span className="op-word"><span className="op-word-in">Kiln</span></span> <span className="op-word"><span className="op-word-in">Lane</span></span></h1>
      </div>
      <div className="op-second">
        <p className="op-statement m-text-4" data-8b-split="words">Kiln Lane fired bricks for ninety years. When the kilns went cold in 1962, the club crushed the last of them into its courts, and we have played on that red ever since: rolled at dawn, lined by hand, swept at nine.</p>
        <div className="op-pics">
          <figure className="op-pic op-pic-1">
            <img src="https://images.unsplash.com/photo-1729923332637-9d5767bfb2e5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8dGVubmlzJTIwY291cnQlMjBzd2VlcGluZyUyMGJydXNoJTIwY2xheXxlbnwxfDB8fHwxNzkxNDY2ODQzfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=560&amp;q=60" width="1600" height="967" alt="A full clay court from above, white lines and the shadows of two players at the baseline" loading="lazy" />
          </figure>
          <figure className="op-pic op-pic-2">
            <img src="https://images.unsplash.com/photo-1658492912204-c9bae0f9e95e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Y2xheSUyMGNvdXJ0JTIwdGVubmlzJTIwcGxheWVyfGVufDF8MHx8fDE3OTE0NjY3NDN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=450&amp;q=60" width="1600" height="1201" alt="A player waits to serve on the clay, ball in one hand, racket in the other" loading="lazy" />
          </figure>
        </div>
        <div className="op-note">
          <p className="m-text">Eight courts of crushed brick, two covered courts in the old drying shed, one practice wall, and 640 members from five years old to eighty-seven.</p>
          {" "}
          <a className="m-link m-text" href="#courts">Walk the courts</a>
        </div>
      </div>
    </section>
  );
}
