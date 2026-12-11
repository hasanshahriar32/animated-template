import ContactForm from '@/components/ui/ContactForm';

/** contact: test-ride booking: showroom address, hours, phone and email, a showroom photo in a notched panel and a booking form (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" className="wrap sec" data-8b-section="contact" aria-labelledby="cn-title">
      <div className="cn-head">
        <h2 className="m-text-3" id="cn-title">Ride one for an hour, free.</h2>
        <p className="cn-visit m-text-6">
          <strong>Hush showroom, 1 Example Street, London E8 0AA</strong>
          <span>Tuesday to Sunday, 10:00 to 19:00</span>
          <span><a data-8b-placeholder="phone" className="m-link" href="tel:+442000000000">020 0000 0000</a> · <a data-8b-placeholder="email" className="m-link" href="mailto:ride@hush.example">ride@hush.example</a></span>
        </p>
      </div>
      <div className="cn-panel">
        <img src="https://images.unsplash.com/photo-1561019509-1314f0b1d275?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8c2Nvb3RlciUyMHNob3AlMjBzaG93cm9vbXxlbnwxfDB8fHwxNzkxNDQ2MTQ3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1480&amp;q=60" alt="The bright Hush showroom with a sea-green scooter by the window" width="1600" height="1067" loading="lazy" />
      </div>
      <ContactForm />
    </section>
  );
}
