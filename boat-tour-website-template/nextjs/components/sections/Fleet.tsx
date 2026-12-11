/** fleet: three boats, each with a wide photo, a short description and four facts */
export default function Fleet() {
  return (
    <section id="fleet" className="fleet" data-8b-section="fleet">
      <div className="fleet__head">
        <h2 className="m-text-3" data-8b-motion="lines" data-8b-split="lines">Three boats, all older than their skippers</h2>
        <p className="m-text">We keep them on the slip every winter and paint them every spring. Each one does the trip it was built for.</p>
      </div>
      <div className="fleet__list" data-8b-items=":scope > .boat">
        <article className="boat">
          <figure className="boat__photo m-photo u-drift" data-8b-motion="reveal drift" data-8b-enter="92%">
            <img src="https://images.unsplash.com/photo-1575328514791-2e51500c5779?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8aGFyYm91ciUyMHRvdXIlMjBib2F0JTIwcGFzc2VuZ2Vyc3xlbnwxfDB8fHwxNzkxNDYyNzI5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=720&amp;q=60" alt="Marigold, a wooden launch with a white canopy, full of passengers" width="1200" height="750" loading="lazy" />
          </figure>
          <div className="boat__text">
            <h3 className="m-text-2 boat__name">Marigold</h3>
            <p className="m-text">A wooden launch with an open deck and a brass bell. She runs the Loop all day and knows every mooring by name.</p>
            <dl className="boat__facts">
              <div>
                <dt className="m-text-5">Built</dt>
                <dd className="m-text-7">1958, on this quay</dd>
              </div>
              <div>
                <dt className="m-text-5">Seats</dt>
                <dd className="m-text-7">36 under a canopy aft</dd>
              </div>
              <div>
                <dt className="m-text-5">Runs</dt>
                <dd className="m-text-7">The Harbour Loop</dd>
              </div>
              <div>
                <dt className="m-text-5">Boarding</dt>
                <dd className="m-text-7">Two steps down, a hand offered</dd>
              </div>
            </dl>
          </div>
        </article>
        <article className="boat">
          <figure className="boat__photo m-photo u-drift" data-8b-motion="reveal drift" data-8b-enter="92%">
            <img src="https://images.unsplash.com/photo-1783809338564-675bb3fd277b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8aGFyYm91ciUyMHRvdXIlMjBib2F0JTIwcGFzc2VuZ2Vyc3xlbnwxfDB8fHwxNzkxNDYyNzI5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=620&amp;q=60" alt="Kittiwake, a white excursion boat with a covered saloon, at her berth" width="1200" height="750" loading="lazy" />
          </figure>
          <div className="boat__text">
            <h3 className="m-text-2 boat__name">Kittiwake</h3>
            <p className="m-text">A covered cruiser with a heated saloon, big windows and a top deck for the brave. She takes the Light run twice a day.</p>
            <dl className="boat__facts">
              <div>
                <dt className="m-text-5">Built</dt>
                <dd className="m-text-7">1974, Falmouth</dd>
              </div>
              <div>
                <dt className="m-text-5">Seats</dt>
                <dd className="m-text-7">60, half of them inside</dd>
              </div>
              <div>
                <dt className="m-text-5">Runs</dt>
                <dd className="m-text-7">Lighthouse and seals</dd>
              </div>
              <div>
                <dt className="m-text-5">Boarding</dt>
                <dd className="m-text-7">Step-free ramp, toilet on board</dd>
              </div>
            </dl>
          </div>
        </article>
        <article className="boat">
          <figure className="boat__photo m-photo u-drift" data-8b-motion="reveal drift" data-8b-enter="92%">
            <img src="https://images.unsplash.com/photo-1670711226713-599750185024?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Z2FmZiUyMHJpZ2dlZCUyMHNhaWxpbmclMjBib2F0fGVufDF8MHx8fDE3OTE0NjI3MDF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=720&amp;q=60" alt="Hesper, a varnished wooden ketch, tied up along a pontoon" width="1200" height="750" loading="lazy" />
          </figure>
          <div className="boat__text">
            <h3 className="m-text-2 boat__name">Hesper</h3>
            <p className="m-text">A gaff-rigged ketch that sails twelve guests at a time into the evening. Ask the skipper and you can take the helm.</p>
            <dl className="boat__facts">
              <div>
                <dt className="m-text-5">Built</dt>
                <dd className="m-text-7">1936, as a pilot's tender</dd>
              </div>
              <div>
                <dt className="m-text-5">Seats</dt>
                <dd className="m-text-7">12 on deck, with blankets</dd>
              </div>
              <div>
                <dt className="m-text-5">Runs</dt>
                <dd className="m-text-7">Evenings under sail</dd>
              </div>
              <div>
                <dt className="m-text-5">Boarding</dt>
                <dd className="m-text-7">Over the rail from the pontoon</dd>
              </div>
            </dl>
          </div>
        </article>
      </div>
    </section>
  );
}
