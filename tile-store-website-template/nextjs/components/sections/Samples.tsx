import SampleForm from '@/components/ui/SampleForm';

/** samples: a free-sample form: twelve tile chips (up to five), name, email and postcode, beside a shelf photo */
export default function Samples() {
  return (
    <section id="samples" data-8b-section="samples" aria-labelledby="samples-title">
      <div className="sp__edge" aria-hidden="true" />
      <figure className="sp__photo">
        <img src="https://images.unsplash.com/photo-1749207325185-2d4a456273eb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTV8fHRpbGUlMjBzYW1wbGVzfGVufDF8MHx8fDE3OTE1Njc4NTN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=850&amp;q=60" alt="Shelves of tile samples in rows of greens, blues, greys and creams" width="9504" height="6336" loading="lazy" />
      </figure>
      <div className="sp__head">
        <h2 id="samples-title" className="sp__title m-text-3" data-8b-motion="bond"><span className="line">Five samples,</span> <span className="line">free</span></h2>
        <p className="m-text">Pick up to five tiles. We post real cut pieces, ten centimetres across, the next working day. Lay them on your floor and look at them in your own light.</p>
      </div>
      <SampleForm />
      <div className="sp__blue" aria-hidden="true">
        <span className="fill" data-8b-motion="field" data-from="top" />
      </div>
    </section>
  );
}
