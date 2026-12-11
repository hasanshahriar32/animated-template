/** faq: five questions as native <details> */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="m-wave" aria-hidden="true" data-8b-motion="swell">
        <svg viewBox="0 0 2880 120" preserveAspectRatio="none">
          <path d="M0 60Q180 8 360 60T720 60T1080 60T1440 60T1800 60T2160 60T2520 60T2880 60V120H0Z" />
        </svg>
      </div>
      <div className="faq__head">
        <h2 className="m-text-2" id="faq-title" data-8b-motion="lift" data-8b-enter="82%" data-8b-items=":scope > .m-lift">Asked <span className="m-lift">at</span> the counter</h2>
        <p className="m-text">The things the neighbours ask me most. Anything else, shout through the hatch.</p>
      </div>
      <div className="faq__list" data-8b-items=":scope > details">
        <details>
          <summary>
            <span className="faq__q">Can I book for a big group?</span>
            <span className="faq__icon" aria-hidden="true" />
          </summary>
          <p className="faq__a m-text">Up to twenty-four of you on the long table, any night but Thursday. Book through the form below or call the shop.</p>
        </details>
        <details>
          <summary>
            <span className="faq__q">Is there anything gluten-free?</span>
            <span className="faq__icon" aria-hidden="true" />
          </summary>
          <p className="faq__a m-text">Yes: a gluten-free base for any pie, baked on its own tray. Tell us about any allergy when you order.</p>
        </details>
        <details>
          <summary>
            <span className="faq__q">Are dogs welcome?</span>
            <span className="faq__icon" aria-hidden="true" />
          </summary>
          <p className="faq__a m-text">Very. Water bowl by the door, crusts by negotiation.</p>
        </details>
        <details>
          <summary>
            <span className="faq__q">Do you deliver?</span>
            <span className="faq__icon" aria-hidden="true" />
          </summary>
          <p className="faq__a m-text">Within a mile of Example Street on our own bike, from five o'clock every night we're open.</p>
        </details>
        <details>
          <summary>
            <span className="faq__q">Can I take dough home?</span>
            <span className="faq__icon" aria-hidden="true" />
          </summary>
          <p className="faq__a m-text">Dough balls are £2 each at the slice window, rested and ready to stretch. Bake them as hot as your oven goes.</p>
        </details>
      </div>
    </section>
  );
}
