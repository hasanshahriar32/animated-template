import type { CSSProperties } from 'react';

/** contact: closing heading with two buttons, a pile of seven photos and four contact details (desk phone, e-mail, garage address, hours) (animation: scene:contact-pile) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="contact__head">
        <h2 className="m-text-4 contact__title" id="contact-title" data-8b-motion="light" data-8b-split="words">Tell us where the trip begins.</h2>
        <div className="contact__actions">
          <a className="m-btn" href="#booking">
            <span className="m-btn__label">Start a booking</span>
          </a>
          {" "}
          <a data-8b-placeholder="email" className="m-btn-2" href="mailto:desk@velmont.example">
            <span className="m-btn-2__label">Write to us</span>
          </a>
        </div>
      </div>
      <div className="contact__pile" data-8b-items="">
        <figure style={{ '--contact-div-contact-pile-figure-translate-from': "-46vw", '--contact-div-contact-pile-figure-translate-from-2': "12vh", '--contact-div-contact-pile-figure-rotate-from': "-25deg", '--contact-div-contact-pile-figure-rotate-to': "-7deg", '--contact-div-contact-pile-figure-translate-from-m': "-46vw" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1682361750478-dbdf365cd5e8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Y2FyJTIwdGFpbCUyMGxpZ2h0JTIwY2xvc2UlMjB1cCUyMHJlZHxlbnwxfDB8fHwxNzkxNDYyODkyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=300&amp;q=60" alt="A car's red tail lights glowing in the dark" width="1600" height="1067" loading="lazy" />
        </figure>
        <figure style={{ '--contact-div-contact-pile-figure-translate-from': "6vw", '--contact-div-contact-pile-figure-translate-from-2': "46vh", '--contact-div-contact-pile-figure-rotate-from': "13deg", '--contact-div-contact-pile-figure-rotate-to': "3deg", '--contact-div-contact-pile-figure-translate-from-m': "16.791%" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1696421472274-b02808f67a57?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8cG9yc2NoZSUyMGFscHMlMjByb2FkfGVufDF8MHx8fDE3OTE0NjI2NTF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" alt="A silver sports car driving down a misty mountain road" width="1600" height="1067" loading="lazy" />
        </figure>
        <figure style={{ '--contact-div-contact-pile-figure-translate-from': "44vw", '--contact-div-contact-pile-figure-translate-from-2': "10vh", '--contact-div-contact-pile-figure-rotate-from': "30deg", '--contact-div-contact-pile-figure-rotate-to': "8deg", '--contact-div-contact-pile-figure-translate-from-m': "44vw" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1708226633190-d5b9fe523b24?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Y2FyJTIwaGVhZGxpZ2h0JTIwY2xvc2UlMjB1cCUyMGRhcmt8ZW58MXwwfHx8MTc5MTQ2MjcxMHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=340&amp;q=60" alt="A headlight close up on a black car" width="1600" height="898" loading="lazy" />
        </figure>
        <figure style={{ '--contact-div-contact-pile-figure-translate-from': "-38vw", '--contact-div-contact-pile-figure-translate-from-2': "38vh", '--contact-div-contact-pile-figure-rotate-from': "19deg", '--contact-div-contact-pile-figure-rotate-to': "5deg", '--contact-div-contact-pile-figure-translate-from-m': "-38vw" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1758705908864-3c293c2b6665?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Y2FyJTIwc2VhdCUyMGxlYXRoZXIlMjBzdGl0Y2hpbmd8ZW58MXwwfHx8MTc5MTQ2MjcxMXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=260&amp;q=60" alt="Two black leather sports seats with red stitching" width="1600" height="1068" loading="lazy" />
        </figure>
        <figure style={{ '--contact-div-contact-pile-figure-translate-from': "0px", '--contact-div-contact-pile-figure-translate-from-2': "62vh", '--contact-div-contact-pile-figure-rotate-from': "-16deg", '--contact-div-contact-pile-figure-rotate-to': "-4deg", '--contact-div-contact-pile-figure-translate-from-m': "0px" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1596392536132-3052ab8a97f6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8cG9yc2NoZSUyMGFscHMlMjByb2FkfGVufDF8MHx8fDE3OTE0NjI2NTF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=270&amp;q=60" alt="A white classic sports car on an empty road below wooded hills" width="1600" height="1067" loading="lazy" />
        </figure>
        <figure style={{ '--contact-div-contact-pile-figure-translate-from': "40vw", '--contact-div-contact-pile-figure-translate-from-2': "42vh", '--contact-div-contact-pile-figure-rotate-from': "-29deg", '--contact-div-contact-pile-figure-rotate-to': "-9deg", '--contact-div-contact-pile-figure-translate-from-m': "40vw" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1621523027246-a5c3eae0382d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8aGFuZCUyMGhvbGRpbmclMjBjYXIlMjBrZXklMjBmb2J8ZW58MXwwfHx8MTc5MTQ2Mjg5M3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=320&amp;q=60" alt="A hand holding a red key fob above a black car seen from above" width="1600" height="1067" loading="lazy" />
        </figure>
        <figure style={{ '--contact-div-contact-pile-figure-translate-from': "16vw", '--contact-div-contact-pile-figure-translate-from-2': "72vh", '--contact-div-contact-pile-figure-rotate-from': "37deg", '--contact-div-contact-pile-figure-rotate-to': "11deg", '--contact-div-contact-pile-figure-translate-from-m': "16vw" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1547652510-bcba39c013b7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y2FyJTIwdGFpbCUyMGxpZ2h0JTIwY2xvc2UlMjB1cCUyMHJlZHxlbnwxfDB8fHwxNzkxNDYyODkyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=210&amp;q=60" alt="A thin red light glowing in a dark mist" width="1600" height="1067" loading="lazy" />
        </figure>
      </div>
      <dl className="contact__details" data-8b-items="">
        <div>
          <dt className="m-text-8">Desk</dt>
          <dd className="m-text">
            <a data-8b-placeholder="phone" className="m-link" href="tel:+41220000000">+41 22 000 00 00</a>
          </dd>
        </div>
        <div>
          <dt className="m-text-8">E-mail</dt>
          <dd className="m-text">
            <a data-8b-placeholder="email" className="m-link" href="mailto:desk@velmont.example">desk@velmont.example</a>
          </dd>
        </div>
        <div>
          <dt className="m-text-8">Garage</dt>
          <dd className="m-text">Example Street 1, 1200 Geneva</dd>
        </div>
        <div>
          <dt className="m-text-8">Hours</dt>
          <dd className="m-text">Every day, 06:00 to midnight; the night line answers in between.</dd>
        </div>
      </dl>
    </section>
  );
}
