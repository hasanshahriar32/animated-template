import type { CSSProperties } from 'react';

/** visit-notes: five dated visit notes read one at a time beside a sticky family quote with a portrait (demo: notes written by carers after each visit) (animation: scene:notes) */
export default function Notes() {
  return (
    <section id="notes" data-8b-section="visit-notes">
      <div className="notes-grid wrap">
        <div className="notes-side">
          <h2 className="m-text-3" data-8b-motion="hush" style={{ '--hush-color-1-from': "35", '--hush-color-2-from': "35", '--hush-color-3-from': "35", '--hush-color-1-to': "104", '--hush-color-2-to': "104", '--hush-color-3-to': "104" } as CSSProperties}>A note after every visit. <span className="m-hush">For the family, too.</span></h2>
          <p className="m-text">Carers write a few lines before they leave. With Margaret’s say-so, her daughter reads them on her phone, wherever she is.</p>
          <div className="notes-family" data-8b-motion="rise" data-8b-enter="86%" data-8b-items="">
            <div className="m-frame" data-8b-motion="settle" data-8b-box="notes-frame@section">
              <img src="https://images.unsplash.com/photo-1627622718888-1c8f96aadbbe?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8ZWxkZXJseSUyMHdvbWFuJTIwcG9ydHJhaXQlMjB3aW5kb3clMjBsaWdodHxlbnwxfDF8fHwxNzkxNDcxMjU1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=200&q=60" alt="Margaret at home beside her plants and window" width="1200" height="1797" loading="lazy" />
            </div>
            <blockquote>
              <p className="m-text">“I live in Bristol. The notes are how I know Mum’s day went well.”</p>
              {" "}
              <cite className="m-text-4">Fiona, Margaret’s daughter</cite>
            </blockquote>
          </div>
        </div>
        <ol className="notes-list" data-8b-items="">
          <li className="note">
            <span className="note-mark" aria-hidden="true" />
            <p className="note-meta m-text-4">Monday, 08:40 — Aileen</p>
            <p className="note-body m-text-6">Margaret was up before me. Porridge and two cups of tea. The blue cardigan is in the wash.</p>
          </li>
          <li className="note">
            <span className="note-mark" aria-hidden="true" />
            <p className="note-meta m-text-4">Tuesday, 12:55 — Aileen</p>
            <p className="note-body m-text-6">Soup and a cheese scone for lunch, tablets taken. She’d like daffodils for the front step.</p>
          </li>
          <li className="note">
            <span className="note-mark" aria-hidden="true" />
            <p className="note-meta m-text-4">Wednesday, 15:20 — Tomasz</p>
            <p className="note-body m-text-6">We walked to the post box and back the long way. Talked about Leith in the sixties.</p>
          </li>
          <li className="note">
            <span className="note-mark" aria-hidden="true" />
            <p className="note-meta m-text-4">Thursday, 18:10 — Tomasz</p>
            <p className="note-body m-text-6">Fish pie for supper. Hall bulb replaced. Her sister rang: she’s coming on Sunday.</p>
          </li>
          <li className="note">
            <span className="note-mark" aria-hidden="true" />
            <p className="note-meta m-text-4">Friday, 09:05 — Aileen</p>
            <p className="note-body m-text-6">A slow morning. Doctor’s appointment booked for Tuesday at ten; I’ll go with her.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
