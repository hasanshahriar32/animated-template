/** independent-since-1987: the story of the shop as a letter with a photo of the shop dog */
export default function Story() {
  return (
    <section id="story" className="l-folder" data-8b-section="independent-since-1987" data-tab="4">
      <figure className="m-photo story__photo" data-8b-motion="tabopen">
        <img src="https://images.unsplash.com/photo-1788487638307-00c3fb38bf51?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fHBoYXJtYWN5JTIwc2hlbHZlc3xlbnwxfDF8fHwxNzkxNDA1MDk4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=490&amp;q=60" alt="A brown dog asleep on the wooden counter in front of shelves of jars" width="1600" height="2400" loading="lazy" />
        <figcaption className="m-text-5">Biscuit, on the counter since 2015</figcaption>
      </figure>
      <article className="story__letter m-surface" data-8b-motion="rule">
        <h2 className="m-text-3 story__head">Independent since 1987, and still nobody's branch</h2>
        <div className="story__text">
          <p className="m-text">Margaret Hale opened this counter in 1987 with one dispensing bench and one rule: whoever is unwell gets the next free pharmacist, not the next free till. When she retired, three chains offered to buy the shop. Sami and I bought it instead, from the person who trained us both.</p>
          <p className="m-text">Nothing here is decided by a head office. We stock what our patients ask for, keep the clinic room open on Saturdays, and Biscuit, Margaret's dog, still sleeps on the counter in the afternoons. If something here could be better, tell me at the counter.</p>
        </div>
        <p className="story__sign">
          <span className="m-text-4">Nadia Okafor</span>
          <span className="m-text-5">Owner and superintendent pharmacist</span>
        </p>
      </article>
    </section>
  );
}
