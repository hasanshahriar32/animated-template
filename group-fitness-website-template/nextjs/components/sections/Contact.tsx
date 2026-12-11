import type { CSSProperties } from 'react';
import ContactForm from '@/components/ui/ContactForm';

/** contact: free-class form on the left, three info cards on the right */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <span className="ct__st ct__st--1" data-8b-motion="spin" data-turn="200" aria-hidden="true" style={{ '--spin-rotate-from': "-100deg", '--spin-rotate-to': "100deg" } as CSSProperties}>
        <svg className="m-sticker-2" aria-hidden="true" focusable="false">
          <use href="#st-arc" />
        </svg>
      </span>
      {" "}
      <div className="ct__head">
        <h2 className="m-text-2" id="contact-title" data-8b-motion="rise" data-8b-items=":scope > span"><span>Your first class</span> <span>is on us</span></h2>
        <p className="m-text-5">Tell us which class you fancy and when. We’ll text you within a day to save your spot and tell you what to bring (water, trainers, nothing else).</p>
      </div>
      <div className="ct__grid">
        <ContactForm>
          <label className="m-field">
            <span className="m-text-3">Your name</span>
            <input type="text" name="name" autoComplete="name" required />
          </label>
          {" "}
          <label className="m-field">
            <span className="m-text-3">Mobile number</span>
            <input type="tel" name="phone" autoComplete="tel" required />
          </label>
          {" "}
          <label className="m-field ct__full">
            <span className="m-text-3">Email</span>
            <input type="email" name="email" autoComplete="email" />
          </label>
          {" "}
          <label className="m-field">
            <span className="m-text-3">Class</span>
            <select name="class">
              <option>Step &amp; Sweat</option>
              <option>Dance Cardio</option>
              <option>Box Burn</option>
              <option>Skate Fit</option>
              <option>Pump</option>
              <option>Jump</option>
              <option>Stretch &amp; Unwind</option>
              <option>Not sure yet</option>
            </select>
          </label>
          {" "}
          <label className="m-field">
            <span className="m-text-3">Best day</span>
            <select name="day">
              <option>Any day</option>
              <option>Monday</option>
              <option>Tuesday</option>
              <option>Wednesday</option>
              <option>Thursday</option>
              <option>Friday</option>
              <option>Saturday</option>
              <option>Sunday</option>
            </select>
          </label>
          {" "}
          <label className="m-field ct__full">
            <span className="m-text-3">Anything we should know?</span>
            <textarea name="note" />
          </label>
          {" "}
          <div className="ct__send ct__full">
            <button className="m-btn" type="submit">
              <span className="m-btn__label">Book my free class</span>
            </button>
            <p className="m-text">We never share your number.</p>
          </div>
        </ContactForm>
        <ul className="ct__info" data-8b-items=":scope > .ct__item" data-8b-motion="stamp">
          <li className="ct__item m-surface-3">
            <p className="m-text-3">Find us</p>
            <p className="m-text">First floor, Calder Mill<br />1 Example Street, Leeds</p>
            <p className="m-text">Five minutes from the station, bike racks in the yard.</p>
          </li>
          <li className="ct__item m-surface">
            <p className="m-text-3">Desk hours</p>
            <p className="m-text">Mon–Fri 6:30–21:00<br />Sat 8:30–13:00 · Sun 9:30–12:30</p>
          </li>
          <li className="ct__item m-surface-2">
            <p className="m-text-3">Talk to us</p>
            <p className="m-text">
              <a data-8b-placeholder="phone" className="m-link" href="tel:+441130000000">0113 000 0000</a>
              <br />
              <a data-8b-placeholder="email" className="m-link" href="mailto:hello@highkick.example">hello@highkick.example</a>
            </p>
          </li>
        </ul>
      </div>
    </section>
  );
}
