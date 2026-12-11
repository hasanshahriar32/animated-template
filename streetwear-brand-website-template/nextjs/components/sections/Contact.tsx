import type { CSSProperties } from 'react';

/** studio and contact: a giant "Say hi" over five taped strips (address, hours, email, phone, doodle address) and a shop photo (animation: scene:contact-say) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="studio and contact">
      <h2 className="ct-say m-text-2" style={{ '--len': "6" } as CSSProperties}>Say hi<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1c1 7 4 10 11 11-7 1-10 4-11 11-1-7-4-10-11-11 7-1 10-4 11-11z" /></svg></h2>
      <ul className="ct-tapes" data-8b-items=":scope > li">
        <li className="m-tape">
          <span className="m-text-5">Studio and shop</span>
          <span className="m-text-6">Example Lane 1, Bristol BS0 0ZZ</span>
        </li>
        <li className="m-tape">
          <span className="m-text-5">Open</span>
          <span className="m-text-6">Thursday to Sunday, 11:00 to 19:00</span>
        </li>
        <li className="m-tape">
          <span className="m-text-5">Write</span>
          <a data-8b-placeholder="email" className="m-text-6" href="mailto:hello@scrawl.example">hello@scrawl.example</a>
        </li>
        <li className="m-tape">
          <span className="m-text-5">Call</span>
          <a data-8b-placeholder="phone" className="m-text-6" href="tel:+441170000000">+44 117 000 0000</a>
        </li>
        <li className="m-tape">
          <span className="m-text-5">Doodles</span>
          <a data-8b-placeholder="email" className="m-text-6" href="mailto:doodles@scrawl.example">doodles@scrawl.example</a>
        </li>
      </ul>
      <figure className="ct-photo m-sticker">
        <img src="https://images.unsplash.com/photo-1761682719767-36b43e4acd63?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fGNsb3RoaW5nJTIwc3RvcmUlMjBpbnRlcmlvciUyMHJhaWxzJTIwd2FybSUyMGxpZ2h0fGVufDF8MHx8fDE3OTEyNzI1NDN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=820&q=60" alt="The studio shop: a yellow rail of hoodies and tees under three framed prints" width="1000" height="667" loading="lazy" />
      </figure>
    </section>
  );
}
