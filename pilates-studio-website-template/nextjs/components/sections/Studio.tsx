/** studio: the room: heading, a paragraph, four facts and two lanes of studio photos (animation: scene:studio) */
export default function Studio() {
  return (
    <section id="studio" data-8b-section="studio" aria-labelledby="studio-title">
      <div className="st-text">
        <h2 className="m-text-3" id="studio-title">One room on Example Street</h2>
        <div className="st-copy">
          <p className="m-text">Tall windows onto the Shore, eight reformers in two rows, two towers on the back wall and a changing room with showers that stay hot.</p>
          <ul className="st-facts" data-8b-items=":scope > li">
            <li className="m-text"><span className="m-text-5">Eight reformers</span> Two rows, one teacher</li>
            <li className="m-text"><span className="m-text-5">Two towers</span> For the small classes</li>
            <li className="m-text"><span className="m-text-5">Showers and lockers</span> Towels included</li>
            <li className="m-text"><span className="m-text-5">Buggy space</span> Right by the door</li>
          </ul>
        </div>
      </div>
      <div className="st-lanes">
        <div className="st-lane st-lane--a">
          <figure>
            <img src="https://images.unsplash.com/photo-1717500252709-05a73fc4f1da?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cGlsYXRlcyUyMHN0dWRpb3xlbnwxfDB8fHwxNzkxNTY3NzY5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=720&amp;q=60" width="7008" height="4672" alt="The studio floor with wooden towers and reformers under a white ceiling" loading="lazy" />
          </figure>
          <figure>
            <img src="https://images.unsplash.com/photo-1717500252297-b09508db7ceb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8cGlsYXRlcyUyMHN0dWRpb3xlbnwxfDF8fHwxNzkxNTY3Nzk0fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=420&amp;q=60" width="4672" height="7008" alt="Two wooden towers with springs and bars by a plant" loading="lazy" />
          </figure>
        </div>
        <div className="st-lane st-lane--b">
          <figure>
            <img src="https://images.unsplash.com/photo-1756367201409-8a05f0d9aed4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fHBpbGF0ZXMlMjByZWZvcm1lcnxlbnwxfDF8fHwxNzkxNTY3NzY2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=420&amp;q=60" width="3024" height="4032" alt="The padded headrest and shoulder blocks of a reformer by a curtained window" loading="lazy" />
          </figure>
          <figure>
            <img src="https://images.unsplash.com/photo-1717500252573-d31d4bf5ddf1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8cGlsYXRlcyUyMHJlZm9ybWVyJTIwY2xhc3N8ZW58MXwwfHx8MTc5MTU2Nzc2OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=720&amp;q=60" width="7008" height="4672" alt="A woman on her back on a tower bed, feet in the sprung loops" loading="lazy" />
          </figure>
        </div>
      </div>
    </section>
  );
}
