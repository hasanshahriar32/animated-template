/** faq: a host photo and phone line at the left, six questions at the right (native <details>) */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="faq__inner">
        <div className="faq__side">
          <h2 className="m-text-3" id="faq-title" data-8b-motion="rise" data-8b-enter="86%" data-8b-split="lines">Before You<br /> Drive Out</h2>
          <div className="faq__host">
            <div className="m-frame faq__photo" data-8b-motion="horizon" data-8b-enter="86%">
              <img src="https://images.unsplash.com/photo-1605762830970-ab1104c9b0a6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8d29tYW4lMjBoaWtlciUyMHBvcnRyYWl0JTIwc21pbGluZ3xlbnwxfDF8fHwxNzkxNDEzMzcyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=480&amp;q=60" alt="Mara, the Snowline host" width="1600" height="2178" loading="lazy" style={{ objectPosition: "52% 30%" }} />
            </div>
            <div>
              <p className="m-text">Still unsure about something? Mara answers the phone from eight to eight, every day.</p>
              {" "}
              <a data-8b-placeholder="phone" className="m-link" href="tel:+17600000000">+1 760 000 0000</a>
            </div>
          </div>
        </div>
        <div className="faq__list" data-8b-items=":scope > details">
          <details className="faq__item">
            <summary>
              <span className="m-text-4">Is there wifi or phone signal?</span>
              <span className="faq__sign" aria-hidden="true" />
            </summary>
            <p className="m-text">Not in the stays. Each ridge has a small cabin at the gate with wifi and a landline for emergencies, and your host is always reachable.</p>
          </details>
          <details className="faq__item">
            <summary>
              <span className="m-text-4">What happens if it is cloudy?</span>
              <span className="faq__sign" aria-hidden="true" />
            </summary>
            <p className="m-text">Clouds come and go fast up here. If a whole stay is overcast, tell us before checkout and we give you a free night to use within a year.</p>
          </details>
          <details className="faq__item">
            <summary>
              <span className="m-text-4">Are the stays warm in winter?</span>
              <span className="faq__sign" aria-hidden="true" />
            </summary>
            <p className="m-text">Yes. Cabins and suites have wood stoves, domes and pods have quiet electric heating and heavy duvets, and every bed has a hot water bottle.</p>
          </details>
          <details className="faq__item">
            <summary>
              <span className="m-text-4">Can we bring children or a dog?</span>
              <span className="faq__sign" aria-hidden="true" />
            </summary>
            <p className="m-text">Children are welcome in the canvas suites at Juniper Mesa. Dogs can stay in the Rim Cabins at Snowline for $30 a night.</p>
          </details>
          <details className="faq__item">
            <summary>
              <span className="m-text-4">Is there running water and a real toilet?</span>
              <span className="faq__sign" aria-hidden="true" />
            </summary>
            <p className="m-text">Every stay has its own bathroom with a hot shower and a flushing toilet. Water comes from the ridge's own well and is safe to drink.</p>
          </details>
          <details className="faq__item">
            <summary>
              <span className="m-text-4">What is the cancellation policy?</span>
              <span className="faq__sign" aria-hidden="true" />
            </summary>
            <p className="m-text">Cancel up to fourteen days before arrival for a full refund. After that we move your dates once, free, within the next twelve months.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
