import type { CSSProperties } from 'react';

/** contact: a giant outline heading that fills with the accent, a message form and four contact modules (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact">
      <div className="l-wrap l-bento ct__grid">
        <div className="m-surface ct__title">
          <h2 className="ct__big" style={{ '--len': "8" } as CSSProperties}>Plug in.</h2>
        </div>
        <form data-8b-placeholder="form" className="m-surface ct__form" action="#contact" data-8b-motion="dock" data-done="Thanks. Someone from our team will reply within one working day." data-invalid="Please fill in your name, a valid email and a message." style={{ '--dock-translate-x-from': "0px", '--dock-translate-y-from': "56px" } as CSSProperties}>
          <h3 className="m-text-3">A site, a fleet or a question?</h3>
          <p className="m-text">We reply within one working day.</p>
          <div>
            <label className="m-text-4" htmlFor="ct-name">Your name</label>
            <input className="m-field" id="ct-name" name="name" type="text" autoComplete="name" required />
          </div>
          <div>
            <label className="m-text-4" htmlFor="ct-mail">Email</label>
            <input className="m-field" id="ct-mail" name="email" type="email" autoComplete="email" required />
          </div>
          <div className="ct__wide">
            <label className="m-text-4" htmlFor="ct-topic">About</label>
            <select className="m-field" id="ct-topic" name="topic">
              <option>Hosting a hub</option>
              <option>Fleet charging</option>
              <option>A charge I made</option>
              <option>Something else</option>
            </select>
          </div>
          <div className="ct__wide">
            <label className="m-text-4" htmlFor="ct-msg">Message</label>
            <textarea className="m-field" id="ct-msg" name="message" rows={4} required />
          </div>
          <div className="ct__send">
            <p className="m-text ct__status" role="status" aria-live="polite" />
            <button className="m-btn" type="submit">
              <span className="m-btn__label">Send message</span>
            </button>
          </div>
        </form>
        <div className="m-surface ct__item ct__call" data-8b-motion="dock" data-dock="right" style={{ '--dock-translate-x-from': "-56px", '--dock-translate-y-from': "0px" } as CSSProperties}>
          <p className="m-text-4">Help line, day and night</p>
          <a data-8b-placeholder="phone" href="tel:+441130000000">0113 000 0000</a>
        </div>
        <div className="m-surface ct__item ct__mail" data-8b-motion="dock" data-dock="right" style={{ '--dock-translate-x-from': "-56px", '--dock-translate-y-from': "0px" } as CSSProperties}>
          <p className="m-text-4">Drivers and fleets</p>
          <a data-8b-placeholder="email" href="mailto:hello@plugstop.example">hello@plugstop.example</a>
        </div>
        <div className="m-surface ct__item ct__office" data-8b-motion="dock" data-dock="right" style={{ '--dock-translate-x-from': "-56px", '--dock-translate-y-from': "0px" } as CSSProperties}>
          <p className="m-text-4">Head office</p>
          <address>1 Example Street, Leeds LS1 0ZZ</address>
        </div>
        <div className="m-surface ct__item ct__sites" data-8b-motion="dock" data-dock="right" style={{ '--dock-translate-x-from': "-56px", '--dock-translate-y-from': "0px" } as CSSProperties}>
          <p className="m-text-4">Hosting a hub</p>
          <a data-8b-placeholder="email" href="mailto:sites@plugstop.example">sites@plugstop.example</a>
        </div>
      </div>
    </section>
  );
}
