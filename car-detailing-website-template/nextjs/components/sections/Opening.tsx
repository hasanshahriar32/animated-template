import type { CSSProperties } from 'react';
import OpeningSection from '@/components/ui/OpeningSection';

/** opening: two screens: a wide wordmark with headline, intro, two actions and an address caption, then a framed photo of a car in a tunnel of light with a claim and three tags (animation: scene:opening-assembly) */
export default function Opening() {
  return (
    <OpeningSection id="opening" className="opening" data-8b-section="opening">
      <div className="opening__one">
        <div className="opening__mark-box">
          <p className="m-text-5 opening__mark" style={{ '--len': "6" } as CSSProperties}>
            <span className="opening__word">Vernis</span>
            <span className="opening__shine" aria-hidden="true">
              <span className="opening__shine-text">Vernis</span>
            </span>
          </p>
        </div>
        <div className="opening__intro">
          <h1 className="m-text-2 opening__title">You see the finish before you see the car.</h1>
          <div className="opening__side">
            <p className="m-text opening__lede">Vernis is a detail studio in Ancoats, Manchester. We correct paint, seal it with ceramic and bring interiors back — one car at a time, for owners who notice how a panel catches the light.</p>
            <div className="opening__actions">
              <a className="m-btn" href="#contact">
                <span className="m-btn__label">Book an inspection</span>
              </a>
              {" "}
              <a className="m-link" href="#work">
                <span className="m-link__label">See the work</span>
              </a>
            </div>
          </div>
        </div>
        <div className="opening__foot">
          <p className="m-cap">
            <span className="m-cap__bracket" aria-hidden="true">[</span>
            <span className="m-cap__label">Correction · Coating · Interiors</span>
            <span className="m-cap__bracket" aria-hidden="true">]</span>
          </p>
          <p className="m-text-3">Example Works, Manchester M4</p>
        </div>
      </div>
      <div className="opening__two">
        <div className="opening__stage">
          <figure className="opening__frame">
            <img fetchPriority="high" className="opening__img" src="https://images.unsplash.com/photo-1755230838541-98bd1195d5bf?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8ZGFyayUyMGNhciUyMGJvZHklMjByZWZsZWN0aW9uJTIwaGlnaGxpZ2h0c3xlbnwxfDB8fHwxNzkxMzgxMDE4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1570&amp;q=60" alt="A dark car standing in a tunnel of white light panels, every panel line reflected in its paint" width="1600" height="900" />
          </figure>
          <div className="opening__statement">
            <p className="m-text-4 opening__claim">Corrected panel by panel, sealed once, and handed back in a finish that reads like still water.</p>
            <ul className="opening__facts" data-8b-items=":scope > li">
              <li className="m-tag">Paint read on every panel</li>
              <li className="m-tag">Five days in the studio</li>
              <li className="m-tag">Five-year coating</li>
            </ul>
          </div>
        </div>
      </div>
    </OpeningSection>
  );
}
