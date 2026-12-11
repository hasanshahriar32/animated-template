import PostcodeForm from '@/components/ui/PostcodeForm';
import { AREAS } from '@/components/ui/areas';

/** contact: a barn photo behind a card that asks for a postcode, lists six delivery areas and gives contacts (animation: scene:contact-open) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <figure className="ct-media">
        <img src="https://images.unsplash.com/photo-1783172600929-4569ceb4550c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8ZmFybSUyMGZpZWxkJTIwZHVzayUyMGdvbGRlbnxlbnwxfDB8fHwxNzkxNDEwODAyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="A white barn lit by the last sun at dusk" width="1600" height="999" loading="lazy" />
      </figure>
      <div className="ct-slip">
        <span className="ct-slip__ground" aria-hidden="true" />
        {" "}
        <h2 className="m-text-3" id="contact-title" data-8b-motion="rows" data-8b-split="lines" data-8b-enter="86%">Do our vans come down your lane?</h2>
        <PostcodeForm />
        <ul className="ct-areas" aria-label="Where we deliver" data-8b-items=":scope > li">
          {AREAS.map(area => (
            <li key={area.prefix} className="m-text-4" data-prefix={area.prefix} data-day={area.day}>{area.text}</li>
          ))}
        </ul>
        <div className="ct-details">
          <div>
            <span className="m-text-4">Write</span>
            <a data-8b-placeholder="email" className="m-link" href="mailto:hello@furrow.example">hello@furrow.example</a>
          </div>
          <div>
            <span className="m-text-4">Call</span>
            <a data-8b-placeholder="phone" className="m-link" href="tel:+441580000000">01580 000 000</a>
          </div>
          <div>
            <span className="m-text-4">Packhouse</span>
            <span className="m-text">1 Example Street, Cranbrook TN17 0ZZ</span>
          </div>
          <div>
            <span className="m-text-4">Phones answered</span>
            <span className="m-text">Monday to Friday, 8 to 5</span>
          </div>
        </div>
      </div>
    </section>
  );
}
