import PassTabs from '@/components/ui/PassTabs';

/** passes: one ticket card with a Day ticket / Season band tab switch, price, what is included and two actions beside a tall photo */
export default function Passes() {
  return (
    <section id="passes" data-8b-section="passes">
      <div className="wrap">
        <div className="passes__head">
          <h2 className="m-text-3" data-8b-motion="surface" data-8b-enter="90%">Pick your band</h2>
          <p className="m-text passes__text" data-8b-motion="surface" data-8b-enter="90%">Kids under three swim free. Every ticket includes a locker, and towels are a pound at the desk.</p>
        </div>
        <div className="passes__card" data-8b-motion="surface" data-8b-enter="90%">
          <figure className="passes__photo" data-8b-motion="settle">
            <img src="https://images.unsplash.com/photo-1766157722714-c1b199b57ad4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTh8fHBvb2wlMjBmbG9hdCUyMHN1bW1lcnxlbnwxfDF8fHwxNzkxNDcxNTY0fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=670&amp;q=60" alt="An amber swim ring floating at the edge of a tiled pool" width="1600" height="2133" loading="lazy" />
          </figure>
          <div className="passes__main">
            <PassTabs />
            <div className="passes__actions">
              <a className="m-btn" href="#visit">
                <span className="m-btn__label">Buy online</span>
              </a>
              {" "}
              <a data-8b-placeholder="phone" className="m-link" href="tel:+441130000000">Call the desk</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
