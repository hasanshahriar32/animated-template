import type { CSSProperties } from 'react';
import NoteForm from '@/components/ui/NoteForm';

/** contact: visit block with address, opening hours, phone, email and a counter photo beside an order form */
export default function Visit() {
  return (
    <section id="visit" data-8b-section="contact">
      <div className="vs__info">
        <h2 className="m-text-2" data-8b-motion="pop" data-8b-split="chars">Come by, or just ask</h2>
        <address className="m-text-3 vs__addr">1 Example Avenue<br />Portland, OR 97200</address>
        <dl className="vs__hours">
          <div>
            <dt className="m-text-5">Tue – Fri</dt>
            <dd className="m-text">7&nbsp;am – 3&nbsp;pm</dd>
          </div>
          <div>
            <dt className="m-text-5">Sat – Sun</dt>
            <dd className="m-text">7:30&nbsp;am – 2&nbsp;pm</dd>
          </div>
          <div>
            <dt className="m-text-5">Monday</dt>
            <dd className="m-text">Closed, the oven rests</dd>
          </div>
        </dl>
        <p className="m-text vs__contact"><a data-8b-placeholder="phone" className="m-link" href="tel:+15030000000">(503) 000-0000</a> · <a data-8b-placeholder="email" className="m-link" href="mailto:hello@okapi.example">hello@okapi.example</a></p>
        <figure className="vs__photo" data-8b-motion="tumble" style={{ '--tumble-rotate-from': "22deg", '--tumble-rotate-to': "-4deg" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1738866299755-6ef45d3fc01e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8YmFrZXJ5JTIwY291bnRlcnxlbnwxfDF8fHwxNzkxMzY1NjY2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=750&amp;q=60" alt="The bakery counter lined with bread and pastries under warm lamps" width="800" height="600" loading="lazy" />
        </figure>
      </div>
      <NoteForm className="vs__form" statusClassName="m-text vs__status" statusText="Thanks! A baker will reply before tomorrow’s first batch.">
        <h3 className="m-text-3">Order a box, a cake or a platter</h3>
        {" "}
        <label className="m-text-5" htmlFor="vs-name">Your name</label>
        {" "}
        <input className="m-field" id="vs-name" name="name" type="text" autoComplete="name" required />
        {" "}
        <label className="m-text-5" htmlFor="vs-email">Email</label>
        {" "}
        <input className="m-field" id="vs-email" name="email" type="email" autoComplete="email" required />
        {" "}
        <label className="m-text-5" htmlFor="vs-what">What are we baking?</label>
        {" "}
        <select className="m-field" id="vs-what" name="what">
          {" "}
          <option>A box of six</option>
          {" "}
          <option>A celebration cake</option>
          {" "}
          <option>An office platter</option>
          {" "}
          <option>A gift card</option>
          {" "}
        </select>
        {" "}
        <label className="m-text-5" htmlFor="vs-note">Day, flavors, anything else</label>
        {" "}
        <textarea className="m-field" id="vs-note" name="note" rows={4} />
        {" "}
        <button className="m-btn" type="submit">
          <span className="m-btn__label">Send it to the bakers</span>
          <span className="m-btn__lid" aria-hidden="true">
            <svg viewBox="0 0 16 16">
              <path d="M2 8h11M9 3.5 13.5 8 9 12.5" />
            </svg>
          </span>
        </button>
        {" "}
      </NoteForm>
    </section>
  );
}
