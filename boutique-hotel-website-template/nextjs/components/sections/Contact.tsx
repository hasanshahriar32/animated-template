import StayForm from '@/components/ui/StayForm';

/** contact: a heading, an aperture photo, address lines and three ways to arrive, beside a stay request form */
export default function Contact() {
  return (
    <section id="contact" className="contact" data-8b-section="contact">
      <div className="contact__intro">
        <h2 className="m-text-2 contact__title" data-8b-motion="tide" data-8b-split="lines">Write to the house</h2>
        <p className="m-text-3">Tell us your dates and the kind of quiet you are after. Rosa or Davide answers within a day.</p>
        <div className="ph contact__ph" data-8b-motion="aperture">
          <div className="ph__in">
            <img src="https://images.unsplash.com/photo-1664546046715-e039cfce393a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8d29vZGVuJTIwZmlzaGluZyUyMGJvYXQlMjBtZWRpdGVycmFuZWFufGVufDF8MHx8fDE3OTEzODEzNDh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=800&amp;q=60" alt="A fishing boat at anchor on still water under a pink evening sky" width="1600" height="1067" loading="lazy" />
          </div>
        </div>
        <dl className="contact__lines">
          <dt className="m-text-4">Address</dt>
          <dd>Example Mole 1, Marina di Serra</dd>
          <dt className="m-text-4">Telephone</dt>
          <dd>
            <a data-8b-placeholder="phone" className="m-link" href="tel:+390830000000">+39 0833 000 000</a>
          </dd>
          <dt className="m-text-4">Email</dt>
          <dd>
            <a data-8b-placeholder="email" className="m-link" href="mailto:stay@ostro.example">stay@ostro.example</a>
          </dd>
        </dl>
        <ul className="contact__ways" data-8b-items=":scope > li">
          <li>
            <span className="m-text-4">By train</span>
            <p className="m-text">Serra station, then eight minutes on foot down Via del Forno. We meet you with the hand cart.</p>
          </li>
          <li>
            <span className="m-text-4">By ferry</span>
            <p className="m-text">The morning boat from the islands lands four minutes from the door.</p>
          </li>
          <li>
            <span className="m-text-4">By car</span>
            <p className="m-text">Leave it at the station car park; the old town is closed to traffic.</p>
          </li>
        </ul>
      </div>
      <StayForm />
    </section>
  );
}
