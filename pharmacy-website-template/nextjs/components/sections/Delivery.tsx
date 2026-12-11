/** bike-delivery: delivery round: heading and paragraph, a route bar and five stops that slide sideways under the header (animation: scene:delivery) */
export default function Delivery() {
  return (
    <section id="delivery" className="l-folder" data-8b-section="bike-delivery" data-tab="3">
      <div className="delivery__runway">
        <div className="delivery__stage">
          <div className="delivery__head">
            <h2 className="m-text-3 delivery__title">Delivered by bike, Tuesdays and Fridays</h2>
            <p className="m-text">Prescriptions and shop orders within a mile and a half of the counter come by bike, free. Further out, we post them tracked for £3.</p>
          </div>
          <div className="delivery__route" aria-hidden="true">
            <span className="delivery__fill" />
          </div>
          <ol className="delivery__track" data-8b-items=":scope > li">
            <li className="delivery__stop m-surface">
              <figure className="m-photo">
                <img src="https://images.unsplash.com/photo-1633253549370-798512c6f0ef?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGNhcmdvJTIwYmlrZSUyMGRlbGl2ZXJ5fGVufDF8MHx8fDE3OTE0MDQ4NDd8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=450&amp;q=60" alt="A rider in a white helmet cycles past with a crate on the back rack" width="1600" height="1068" loading="lazy" />
              </figure>
              <p className="m-text-5">Leaves 9:30</p>
              <p className="m-text-4 delivery__street">Example Street</p>
              <p className="m-text-5">Bags sealed at the counter, names checked twice.</p>
            </li>
            <li className="delivery__stop m-surface">
              <figure className="m-photo">
                <img src="https://images.unsplash.com/photo-1651964723487-722c8acc07d6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8dGVycmFjZWQlMjBob3VzZXMlMjBzdHJlZXR8ZW58MXwwfHx8MTc5MTQwNTE1MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=430&amp;q=60" alt="A brick terrace with coloured front doors and cars parked outside" width="1600" height="1121" loading="lazy" />
              </figure>
              <p className="m-text-5">Around 9:45</p>
              <p className="m-text-4 delivery__street">Brudenell Row</p>
              <p className="m-text-5">Two repeats and a weekly pack, handed over at the door.</p>
            </li>
            <li className="delivery__stop m-surface">
              <figure className="m-photo">
                <img src="https://images.unsplash.com/photo-1698431194884-295617261396?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8dGVycmFjZWQlMjBob3VzZXMlMjBzdHJlZXR8ZW58MXwwfHx8MTc5MTQwNTE1MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=630&amp;q=60" alt="Tall stone houses in a row, one with a red front door" width="1600" height="757" loading="lazy" />
              </figure>
              <p className="m-text-5">Around 10:05</p>
              <p className="m-text-4 delivery__street">Hollis Avenue</p>
              <p className="m-text-5">A fridge item, carried in its own cool bag.</p>
            </li>
            <li className="delivery__stop m-surface">
              <figure className="m-photo">
                <img src="https://images.unsplash.com/photo-1774156720905-11b4f15b284d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8dGVycmFjZWQlMjBob3VzZXMlMjBzdHJlZXR8ZW58MXwwfHx8MTc5MTQwNTE1MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=480&amp;q=60" alt="Red-brick houses with gables and a tree in blossom" width="1600" height="995" loading="lazy" />
              </figure>
              <p className="m-text-5">Around 10:20</p>
              <p className="m-text-4 delivery__street">Cardigan Grove</p>
              <p className="m-text-5">Last week's pack collected, this week's left in its place.</p>
            </li>
            <li className="delivery__stop m-surface">
              <figure className="m-photo">
                <img src="https://images.unsplash.com/photo-1649182359601-a55bba9eacd9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8dGVycmFjZWQlMjBob3VzZXMlMjBzdHJlZXR8ZW58MXwwfHx8MTc5MTQwNTE1MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=450&amp;q=60" alt="A curving lane of old stone cottages under a grey sky" width="1600" height="1067" loading="lazy" />
              </figure>
              <p className="m-text-5">Around 10:40</p>
              <p className="m-text-4 delivery__street">Kirk Lane</p>
              <p className="m-text-5">Back at the counter by eleven, before the clinic opens.</p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
