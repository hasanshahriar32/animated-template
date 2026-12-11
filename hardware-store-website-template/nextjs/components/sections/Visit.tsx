import VisitForm from '@/components/ui/VisitForm';

/** visit: a shop-front photo that steps back into its half while hours, address, phone, email and a newsletter form come in (animation: scene:visit) */
export default function Visit() {
  return (
    <section id="visit" data-8b-section="visit" aria-labelledby="visit-title">
      <figure className="visit__photo">
        <img src="https://images.unsplash.com/photo-1768180316485-2c7306ab38ff?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8c2hvcCUyMGRvb3J3YXklMjBvcGVufGVufDF8MHx8fDE3OTE0NDE2OTR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1800&amp;q=60" width="5541" height="3694" alt="The open shop door on Example Road, plants on the step and the window full of stock" loading="lazy" />
        {" "}
        <figcaption className="m-text-6 visit__caption">1 Example Road, Northfield</figcaption>
      </figure>
      <div className="visit__info">
        <h2 className="m-text-3" id="visit-title">Come in, the kettle is on</h2>
        <dl className="visit__hours">
          <div>
            <dt className="m-text-6">Monday to Friday</dt>
            <dd className="m-text-7">8:00–18:00</dd>
          </div>
          <div>
            <dt className="m-text-6">Saturday</dt>
            <dd className="m-text-7">8:00–17:00</dd>
          </div>
          <div>
            <dt className="m-text-6">Sunday</dt>
            <dd className="m-text-7">10:00–16:00</dd>
          </div>
        </dl>
        <p className="m-text">1 Example Road, Northfield NF4 0ZZ. Two loading bays at the back for timber and sheets; the 14 and 22 buses stop outside the door.</p>
        <div className="visit__contact m-text">
          <a data-8b-placeholder="phone" className="m-link" href="tel:01130000000">0113 000 0000</a>
          {" "}
          <a data-8b-placeholder="email" className="m-link" href="mailto:counter@sixpenny.example">counter@sixpenny.example</a>
        </div>
        <VisitForm />
      </div>
    </section>
  );
}
