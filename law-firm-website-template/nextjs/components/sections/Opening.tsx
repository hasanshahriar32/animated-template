import OpeningSection from '@/components/ui/OpeningSection';

/** opening: two screens: a monochrome mountain photo in fog with the stepped h1 and a lead, then a statement and a paragraph about the firm inked out of the white (animation: scene:opening) */
export default function Opening() {
  return (
    <OpeningSection id="opening" className="opening" data-8b-section="opening">
      <div className="opening__stage">
        <div className="opening__photo">
          <img className="opening__img" src="https://images.unsplash.com/photo-1701483807207-674bfac9f33e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8bW91bnRhaW4lMjByaWRnZSUyMGZvZyUyMGJsYWNrJTIwYW5kJTIwd2hpdGV8ZW58MXwwfHx8MTc5MTQwMTE3Nnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="A mountain ridge rising out of low cloud" width="1600" height="1067" fetchPriority="high" />
        </div>
        <div className="opening__fog opening__fog--1" aria-hidden="true" />
        <div className="opening__fog opening__fog--2" aria-hidden="true" />
      </div>
      <div className="opening__first">
        <h1 className="m-text-2 opening__title"><span className="opening__line"><span className="opening__word">Hold</span></span> <span className="opening__line"><span className="opening__word">your</span></span> <span className="opening__line"><span className="opening__word">ground.</span></span></h1>
        <div className="opening__lead">
          <div className="opening__lead-in">
            <p className="m-text-6">Commercial lawyers for growing companies, their founders and the boards that steer them.</p>
            {" "}
            <a className="m-link" href="#practice">Our practice areas</a>
          </div>
        </div>
      </div>
      <div className="opening__second">
        <div className="opening__mist" aria-hidden="true">
          <span className="opening__band" />
          <span className="opening__band" />
        </div>
        <p className="m-text-3 opening__statement" data-8b-split="words">Fellgate is a commercial law firm of seventy lawyers in Edinburgh, London and Dublin, built to keep growing companies on firm ground when the stakes rise.</p>
        <div className="opening__about">
          <p className="m-text">Three litigators founded the firm in 2009, tired of advice nobody could act on. We still answer in plain English, in writing, within one working day.</p>
          {" "}
          <a className="m-link" href="#principles">How we practise</a>
        </div>
      </div>
    </OpeningSection>
  );
}
