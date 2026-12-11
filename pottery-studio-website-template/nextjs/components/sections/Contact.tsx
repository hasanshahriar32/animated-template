import ContactForm from '@/components/ui/ContactForm';

/** contact: address, hours, email, phone and a message form under a heading whose words gather into a line (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="ct-grid cols">
        <h2 className="ct-title m-text-2" id="contact-title"><span className="ct-word">Come</span> <span className="ct-word">by</span> <span className="ct-word">the</span> <span className="ct-word">studio</span></h2>
        <div className="ct-info">
          <div className="ct-block">
            <p className="m-text-4">Address</p>
            <p className="m-text">1 Example Street<br />Sheffield S1 0ZZ</p>
          </div>
          <div className="ct-block">
            <p className="m-text-4">Open</p>
            <p className="m-text">Tue–Fri 10:00–21:00<br />Sat–Sun 10:00–17:00</p>
          </div>
          <div className="ct-block">
            <p className="m-text-4">Write</p>
            {" "}
            <a data-8b-placeholder="email" className="m-link" href="mailto:hello@fettle.example">
              <span className="m-link__plus" aria-hidden="true">+</span>
              <span className="m-link__label">hello@fettle.example</span>
            </a>
          </div>
          <div className="ct-block">
            <p className="m-text-4">Call</p>
            {" "}
            <a data-8b-placeholder="phone" className="m-link" href="tel:+441140000000">
              <span className="m-link__plus" aria-hidden="true">+</span>
              <span className="m-link__label">0114 000 0000</span>
            </a>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
