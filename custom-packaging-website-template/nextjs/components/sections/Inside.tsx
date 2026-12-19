/** inside: a gatefold: two photo flaps open over a message about printing the inside of a box (animation: scene:inside) */
export default function Inside() {
  return (
    <section id="inside" data-8b-section="inside">
      <div className="wrap">
        <div className="inside__top">
          <p className="m-text-3">Inside print</p>
          <p className="m-text-5">On any mailer, from 50 units</p>
        </div>
        <div className="inside__spread">
          <div className="inside__flap inside__flap--left">
            <div className="inside__face inside__face--front">
              <img src="https://images.unsplash.com/photo-1709797396962-6cd9e4728f60?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGJyYW5kZWQlMjBtYWlsZXIlMjBib3h8ZW58MXwwfHx8MTc5MTQ3NDQ2OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=560&amp;q=60" width="440" height="1120" alt="The inside of a box flap printed with a short message" loading="lazy" />
              <span className="inside__shade" aria-hidden="true" />
            </div>
            <div className="inside__face inside__face--back" aria-hidden="true" />
          </div>
          <div className="inside__panel">
            <h2 className="m-text-2">Print the inside, too.</h2>
            <p className="m-text">The lid is what your customer sees first. The inside is what they photograph. Add a message, a pattern or a thank-you under the flap for 9p a box.</p>
            {" "}
            <a className="m-btn" href="#prices">
              <span className="m-btn__label">See inside prices</span>
              <svg className="m-btn__icon" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M2 8h11M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
          <div className="inside__flap inside__flap--right">
            <div className="inside__face inside__face--front">
              <img src="https://images.unsplash.com/photo-1669292618143-8e0337388811?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHNtYWxsJTIwYnVzaW5lc3MlMjBwYWNraW5nJTIwb3JkZXJzfGVufDF8MHx8fDE3OTE0NzQ0OTF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=560&amp;q=60" width="440" height="1120" alt="A printed label reading I was made for you on a box lined with teal tissue" loading="lazy" />
              <span className="inside__shade" aria-hidden="true" />
            </div>
            <div className="inside__face inside__face--back" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
