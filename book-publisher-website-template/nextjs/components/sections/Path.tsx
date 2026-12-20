import type { CSSProperties } from 'react';

/** manuscript-to-shelf: a twelve month chart with five overlapping phases drawn as orange bars: read, edit, design and typeset, print and bind, publish (animation: scene:timeline) */
export default function Path() {
  return (
    <section id="path" data-8b-section="manuscript-to-shelf" aria-labelledby="path-title">
      <div className="path__head">
        <h2 className="m-text-2" id="path-title">From manuscript to shelf</h2>
        <p>About a year from the day we say yes to the day your book sits in a shop window. This is how that year is spent.</p>
      </div>
      <div className="path__chart">
        <div className="path__axis">
          <p className="path__axis-label m-text-4">Months after we say yes</p>
          <ol className="path__months m-text-4">
            <li>1</li>
            <li>2</li>
            <li>3</li>
            <li>4</li>
            <li>5</li>
            <li>6</li>
            <li>7</li>
            <li>8</li>
            <li>9</li>
            <li>10</li>
            <li>11</li>
            <li>12</li>
          </ol>
        </div>
        <ol className="path__phases" data-8b-items="">
          <li className="phase" style={{ '--path-from': "1", '--path-to': "3" } as CSSProperties}>
            <div className="phase__text">
              <h3 className="m-text-6">Read</h3>
              <p className="m-text-5">Both editors read the whole manuscript, then we meet you in Sheffield or on a call.</p>
            </div>
            <div className="phase__track">
              <span className="phase__bar" />
            </div>
          </li>
          <li className="phase" style={{ '--path-from': "2", '--path-to': "7" } as CSSProperties}>
            <div className="phase__text">
              <h3 className="m-text-6">Edit</h3>
              <p className="m-text-5">Two or three rounds in the margins, at your pace. Nothing changes without your say.</p>
            </div>
            <div className="phase__track">
              <span className="phase__bar" />
            </div>
          </li>
          <li className="phase" style={{ '--path-from': "6", '--path-to': "9" } as CSSProperties}>
            <div className="phase__text">
              <h3 className="m-text-6">Design and typeset</h3>
              <p className="m-text-5">We set the text, choose the paper and cut the cover, and you see every proof.</p>
            </div>
            <div className="phase__track">
              <span className="phase__bar" />
            </div>
          </li>
          <li className="phase" style={{ '--path-from': "8", '--path-to': "11" } as CSSProperties}>
            <div className="phase__text">
              <h3 className="m-text-6">Print and bind</h3>
              <p className="m-text-5">Printed in Otley and sewn in sections: two thousand copies in the first run.</p>
            </div>
            <div className="phase__track">
              <span className="phase__bar" />
            </div>
          </li>
          <li className="phase" style={{ '--path-from': "10", '--path-to': "13" } as CSSProperties}>
            <div className="phase__text">
              <h3 className="m-text-6">Publish</h3>
              <p className="m-text-5">A launch night, a bookshop tour and early copies to the readers who should have it first.</p>
            </div>
            <div className="phase__track">
              <span className="phase__bar" />
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
