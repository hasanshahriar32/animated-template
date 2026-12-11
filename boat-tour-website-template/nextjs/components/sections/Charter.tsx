/** charter: private hire: a held photo frame that changes picture beside four occasions with prices (animation: scene:charter) */
export default function Charter() {
  return (
    <section id="charter" className="charter" data-8b-section="charter">
      <div className="charter__head">
        <h2 className="m-text-3" data-8b-motion="lines" data-8b-split="lines">Take the whole boat</h2>
        <p className="m-text">Private hire for up to sixty, with your own skipper and your own route. Prices are for the boat, not per head.</p>
      </div>
      <div className="charter__body">
        <div className="charter__frame">
          <div className="charter__photos m-photo">
            <img src="https://images.unsplash.com/photo-1634919688593-59a1fcaec50e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8ZnJpZW5kcyUyMGRyaW5raW5nJTIwb24lMjBib2F0JTIwc3Vuc2V0fGVufDF8MHx8fDE3OTE0NjI3MDN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=560&amp;q=60" alt="Friends gathered under a boat's canopy against the evening sun" width="1000" height="1250" loading="lazy" />
            {" "}
            <img src="https://images.unsplash.com/photo-1785754139598-da065f6258c4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8ZmFtaWx5JTIwb24lMjBib2F0JTIwdHJpcCUyMHNlYXxlbnwxfDB8fHwxNzkxNDYyNzMzfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=560&amp;q=60" alt="Colleagues on the open deck and stairs of a passenger boat" width="1000" height="1250" loading="lazy" />
            {" "}
            <img src="https://images.unsplash.com/photo-1475488805518-f2efa1097a8f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8ZnJpZW5kcyUyMGRyaW5raW5nJTIwb24lMjBib2F0JTIwc3Vuc2V0fGVufDF8MHx8fDE3OTE0NjI3MDN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=560&amp;q=60" alt="Two people at the rail as the sun sets over the water" width="1000" height="1250" loading="lazy" />
            {" "}
            <img src="https://images.unsplash.com/photo-1751568928805-c8b7b439020b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8ZnJpZW5kcyUyMGRyaW5raW5nJTIwb24lMjBib2F0JTIwc3Vuc2V0fGVufDF8MHx8fDE3OTE0NjI3MDN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=560&amp;q=60" alt="A group in life vests at the bow of a boat at dusk" width="1000" height="1250" loading="lazy" />
          </div>
        </div>
        <ol className="charter__list" data-8b-items=":scope > .occasion" data-8b-fixed="4">
          <li className="occasion">
            <h3 className="m-text-4">Birthdays and anniversaries</h3>
            <p className="m-text">Bring a cake and we bring the plates. Marigold is the one for a party that wants to see the whole harbour.</p>
            <p className="m-text-5 occasion__price">Marigold from £420 for two hours</p>
          </li>
          <li className="occasion">
            <h3 className="m-text-4">Office afternoons</h3>
            <p className="m-text">Kittiwake's saloon takes a slideshow if you must; most teams end up on the top deck instead.</p>
            <p className="m-text-5 occasion__price">Kittiwake from £680 for two hours</p>
          </li>
          <li className="occasion">
            <h3 className="m-text-4">Proposals at the light</h3>
            <p className="m-text">Just two of you and a skipper who has done this before. We know exactly where to hold Hesper still.</p>
            <p className="m-text-5 occasion__price">Hesper from £520 for an evening</p>
          </li>
          <li className="occasion">
            <h3 className="m-text-4">School and club trips</h3>
            <p className="m-text">Lifejackets for every size, a skipper who answers every question, and a quiz sheet for the way home.</p>
            <p className="m-text-5 occasion__price">Kittiwake from £9 a head on weekdays</p>
          </li>
        </ol>
      </div>
      {" "}
      <a className="m-btn-2 charter__action" href="#contact">
        <span className="m-btn__label">Ask about a charter</span>
        <span className="m-btn__icon" aria-hidden="true">
          <svg viewBox="0 0 20 20">
            <path d="M6 14 14 6M7 6h7v7" />
          </svg>
        </span>
      </a>
    </section>
  );
}
