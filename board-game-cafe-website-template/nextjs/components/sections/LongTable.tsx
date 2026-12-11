import type { CSSProperties } from 'react';

/** long-table: private hire: a huge heading whose font widens, a long photo and four facts (animation: scene:long-table) */
export default function LongTable() {
  return (
    <section id="long-table" data-8b-section="long-table" aria-labelledby="long-table-title">
      <p className="m-echo lt-label" style={{ '--len': "12" } as CSSProperties}>Private hire</p>
      <h2 className="m-text-3 lt-title" id="long-table-title" style={{ '--len': "14" } as CSSProperties}><span className="lt-word" style={{ '--len': "8" } as CSSProperties}>The long</span> <span className="lt-word" style={{ '--len': "5" } as CSSProperties}>table</span></h2>
      <div className="lt-photo">
        <img src="https://images.unsplash.com/photo-1646934280686-768a69c444eb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Z3JvdXAlMjBsYXVnaGluZyUyMHBsYXlpbmclMjBjYXJkcyUyMHRhYmxlfGVufDF8MHx8fDE3OTE0NTQxNzR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1220&amp;q=60" width="1600" height="900" alt="Friends laughing and pointing across a long wooden table covered in cards" loading="lazy" style={{ objectPosition: "50% 42%" }} />
      </div>
      <div className="lt-info">
        <p className="m-text-6">The back room seats twenty-four at one table: birthdays, team nights, a whole club's campaign weekend. You get the room, a guide for the evening and a games list built for your group before you arrive.</p>
        <dl className="lt-facts" data-8b-items=":scope > div">
          <div>
            <dt className="m-text-2">Seats</dt>
            <dd className="m-text-5">Up to 24</dd>
          </div>
          <div>
            <dt className="m-text-2">Evening hire</dt>
            <dd className="m-text-5">From £180</dd>
          </div>
          <div>
            <dt className="m-text-2">Set menu</dt>
            <dd className="m-text-5">£14 a head</dd>
          </div>
          <div>
            <dt className="m-text-2">Guides</dt>
            <dd className="m-text-5">Two on hand</dd>
          </div>
        </dl>
        {" "}
        <a data-8b-placeholder="email" className="m-btn-2" href="mailto:events@quarterturn.example?subject=The%20long%20table">
          <span className="m-btn__label">Ask about a date</span>
        </a>
      </div>
    </section>
  );
}
