/** evenings: four dark green event tickets that stack as you scroll: late picking, little pickers' mornings, orchard supper, pumpkin weekends (animation: scene:evenings-stack) */
export default function Evenings() {
  return (
    <section id="evenings" data-8b-section="evenings">
      <div className="evenings__head">
        <h2 className="evenings__title m-text-3">Evenings and weekends</h2>
        <p className="evenings__lead m-text-5">The field changes after five o'clock. A few times a season we keep the gate open late.</p>
      </div>
      <ol className="evenings__list" data-8b-items="">
        <li className="evenings__ticket m-ticket-2" data-8b-box="evenings-ticket">
          <figure className="evenings__photo">
            <img src="https://images.unsplash.com/photo-1773797175918-280600f94452?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fHN0cmluZyUyMGxpZ2h0cyUyMGdhcmRlbiUyMGV2ZW5pbmd8ZW58MXwwfHx8MTc5MTU1NjU1MXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=770&amp;q=60" alt="Strings of warm lights over a path at dusk with people walking" width="1600" height="1067" loading="lazy" />
          </figure>
          <div className="evenings__body">
            <div>
              <p className="evenings__when m-text-2">Fridays in June and July, 5pm to 9pm</p>
              <h3 className="evenings__name m-text-6">Late picking</h3>
              <p className="evenings__text m-text">Strawberries in the long light, a coffee van by the hut and no queue at the scales.</p>
            </div>
            {" "}
            <a className="m-link" href="#visit">Book a late slot</a>
          </div>
        </li>
        <li className="evenings__ticket m-ticket-2" data-8b-box="evenings-ticket">
          <figure className="evenings__photo">
            <img src="https://images.unsplash.com/photo-1786189667100-6a137fa49cc6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8d2VsbGluZ3RvbiUyMGJvb3RzJTIwZ3Jhc3N8ZW58MXwwfHx8MTc5MTU1NjUyNHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=770&amp;q=60" alt="A small girl in red rubber boots sitting in long grass" width="1600" height="1067" loading="lazy" />
          </figure>
          <div className="evenings__body">
            <div>
              <p className="evenings__when m-text-2">Tuesdays in the summer holidays, 9am to 11am</p>
              <h3 className="evenings__name m-text-6">Little pickers' mornings</h3>
              <p className="evenings__text m-text">Low rows kept back for the under-sevens, small punnets, and a story under the oak at half past ten.</p>
            </div>
            {" "}
            <a className="m-link" href="#visit">Book a morning</a>
          </div>
        </li>
        <li className="evenings__ticket m-ticket-2" data-8b-box="evenings-ticket">
          <figure className="evenings__photo">
            <img src="https://images.unsplash.com/photo-1633958981796-f6ca87f4ee0d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fG9yY2hhcmQlMjBzdW1tZXIlMjBldmVuaW5nfGVufDF8MHx8fDE3OTE1NTY1MjJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=770&amp;q=60" alt="Low sun setting over rows of orchard trees on a hillside" width="1600" height="1067" loading="lazy" />
          </figure>
          <div className="evenings__body">
            <div>
              <p className="evenings__when m-text-2">One Saturday in August, from 6.30pm</p>
              <h3 className="evenings__name m-text-6">Orchard supper</h3>
              <p className="evenings__text m-text">A long table between the plum trees and a menu cooked from whatever is ripest that week.</p>
            </div>
            {" "}
            <a className="m-link" href="#visit">Ask for a seat</a>
          </div>
        </li>
        <li className="evenings__ticket m-ticket-2" data-8b-box="evenings-ticket">
          <figure className="evenings__photo">
            <img src="https://images.unsplash.com/photo-1664058087347-e6a4d496de59?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8cHVtcGtpbiUyMHBhdGNofGVufDF8MHx8fDE3OTE1NTY0NDl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=770&amp;q=60" alt="A happy yellow dog lying on straw beside pumpkins" width="1600" height="1067" loading="lazy" />
          </figure>
          <div className="evenings__body">
            <div>
              <p className="evenings__when m-text-2">The last three weekends of October</p>
              <h3 className="evenings__name m-text-6">Pumpkin weekends</h3>
              <p className="evenings__text m-text">Choose one from the barn field, borrow a wheelbarrow, and bring the dog.</p>
            </div>
            {" "}
            <a className="m-link" href="#visit">Plan a visit</a>
          </div>
        </li>
      </ol>
    </section>
  );
}
