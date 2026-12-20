/** crew: one large sentence with three round portraits inline, then three crew notes with a role chip and a quote */
export default function Crew() {
  return (
    <section id="crew" data-8b-section="crew">
      <div className="wrap">
        <h2 className="m-text-3 crew__title">Meet <span className="crew__face" data-8b-motion="pop"><img className="m-sticker-2" src="https://images.unsplash.com/photo-1743807059766-9d3ca4f35b60?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8aG91c2VrZWVwZXIlMjBwb3J0cmFpdHxlbnwxfDF8fHwxNzkxNDQzOTY2fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=80&q=60" alt="" width="300" height="300" loading="lazy" /></span> Rosa, <span className="crew__face" data-8b-motion="pop"><img className="m-sticker-2" src="https://images.unsplash.com/photo-1668434484067-7f42d511812f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8aG91c2VrZWVwZXIlMjBwb3J0cmFpdHxlbnwxfDF8fHwxNzkxNDQzOTY2fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=80&q=60" alt="" width="300" height="300" loading="lazy" /></span> Dev and <span className="crew__face" data-8b-motion="pop"><img className="m-sticker-2" src="https://images.unsplash.com/photo-1543563890-52d1b111994c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Y2xlYW5lciUyMHNtaWxpbmd8ZW58MXwxfHx8MTc5MTQ0Mzk2N3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=80&q=60" alt="" width="300" height="300" loading="lazy" /></span> June — the crew who will know your home by its second visit.</h2>
        <ul className="crew__notes" data-8b-items="">
          <li className="crew__note">
            <p className="m-text-5">Rosa</p>
            <p>
              <span className="m-badge" data-room="kitchen">Crew lead · kitchens</span>
            </p>
            <blockquote className="m-text">“I can tell a kitchen's week from its hob. I like leaving it with nothing to tell.”</blockquote>
          </li>
          <li className="crew__note">
            <p className="m-text-5">Dev</p>
            <p>
              <span className="m-badge" data-room="bathroom">Bathrooms · steam</span>
            </p>
            <blockquote className="m-text">“Grout is my thing. People notice the shower glass, but they feel the grout.”</blockquote>
          </li>
          <li className="crew__note">
            <p className="m-text-5">June</p>
            <p>
              <span className="m-badge" data-room="bedrooms">Bedrooms · linen</span>
            </p>
            <blockquote className="m-text">“Fresh sheets, corners flat, pillows square. Then I open the window for ten minutes.”</blockquote>
          </li>
        </ul>
      </div>
    </section>
  );
}
