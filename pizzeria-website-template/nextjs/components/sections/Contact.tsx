import ContactForm from '@/components/ui/ContactForm';

/** contact: a request form with a reason select and a round send button ringed by ripples (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" data-ground="light" aria-labelledby="contact-title">
      <div className="m-wave" aria-hidden="true" data-8b-motion="swell">
        <svg viewBox="0 0 2880 120" preserveAspectRatio="none">
          <path d="M0 60Q180 8 360 60T720 60T1080 60T1440 60T1800 60T2160 60T2520 60T2880 60V120H0Z" />
        </svg>
      </div>
      <div className="contact__head">
        <h2 className="m-text-2" id="contact-title" data-8b-motion="lift" data-8b-enter="82%" data-8b-items=":scope > .m-lift">What brings <span className="m-lift">you</span> here?</h2>
        <p className="m-text">Tell me what you need and we'll sort it, love. We answer the same day, usually between two pies.</p>
      </div>
      <ContactForm />
    </section>
  );
}
