/** city: two rows of street photos sliding in opposite directions under a two-line heading, and a paragraph on licence and parking (animation: scene:city) */
export default function City() {
  return (
    <section id="city" className="sec" data-8b-section="city" aria-labelledby="ct-title">
      <h2 className="m-text-3 ct-title" id="ct-title"><span className="ct-line ct-line--1">Parks where a car can't.</span> <span className="ct-line ct-line--2">Leaves before the bus does.</span></h2>
      <div className="ct-lanes">
        <ul className="ct-lane ct-lane--1" data-8b-items=":scope > li">
          <li>
            <img src="https://images.unsplash.com/photo-1713754982550-6eab59dd347c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8d2hpdGUlMjB2ZXNwYSUyMHNjb290ZXJ8ZW58MXwwfHx8MTc5MTQ0NTk5Nnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=400&amp;q=60" alt="A white scooter parked on a quiet road under autumn trees" width="1600" height="1067" loading="lazy" />
          </li>
          <li>
            <img src="https://images.unsplash.com/photo-1780127263387-63db85c455b3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8d2hpdGUlMjB2ZXNwYSUyMHNjb290ZXJ8ZW58MXwwfHx8MTc5MTQ0NTk5Nnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=400&amp;q=60" alt="A white scooter by a pole next to railway tracks" width="1600" height="1067" loading="lazy" />
          </li>
          <li>
            <img src="https://images.unsplash.com/photo-1778085768597-96f3389ad0e2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8d2hpdGUlMjBzY29vdGVyJTIwd2FsbHxlbnwxfDB8fHwxNzkxNDQ2MDAxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=470&amp;q=60" alt="A small white scooter outside a dark green building" width="1600" height="900" loading="lazy" />
          </li>
          <li>
            <img src="https://images.unsplash.com/photo-1669242884046-9ff9db8e8c22?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8YmxhY2slMjB2ZXNwYXxlbnwxfDB8fHwxNzkxNDQ2MDAwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=400&amp;q=60" alt="A cream scooter by a stone stairway lined with flower pots" width="1600" height="1067" loading="lazy" />
          </li>
        </ul>
        <ul className="ct-lane ct-lane--2" data-8b-items=":scope > li">
          <li>
            <img src="https://images.unsplash.com/photo-1769164092647-c4406a85eb65?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fHdoaXRlJTIwdmVzcGElMjBzY29vdGVyfGVufDF8MHx8fDE3OTE0NDU5OTZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=340&amp;q=60" alt="A scooter in a narrow cobbled alley, in black and white" width="1600" height="1060" loading="lazy" />
          </li>
          <li>
            <img src="https://images.unsplash.com/photo-1776603729771-3b537d63100f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHNjb290ZXIlMjBtaXJyb3J8ZW58MXwwfHx8MTc5MTQ0NjE0MXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=330&amp;q=60" alt="A row of parked scooters in front of pastel houses" width="1600" height="1067" loading="lazy" />
          </li>
          <li>
            <img src="https://images.unsplash.com/photo-1787053364592-27330d56c03c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8c2Nvb3RlciUyMG1pcnJvcnxlbnwxfDB8fHwxNzkxNDQ2MTQxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=330&amp;q=60" alt="A red and a pale blue scooter parked on a cobbled square" width="1600" height="1067" loading="lazy" />
          </li>
          <li>
            <img src="https://images.unsplash.com/photo-1623079397242-c2e809a6ef1d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fHJpZGluZyUyMHNjb290ZXIlMjBjaXR5fGVufDF8MHx8fDE3OTE0NDYxNDh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=520&amp;q=60" alt="A rider on a black scooter passing concrete pillars" width="1600" height="681" loading="lazy" />
          </li>
        </ul>
      </div>
      <p className="m-text ct-note">A Hush counts as a moped, so a one-day CBT puts you on the road at sixteen. It fits a bike bay, a front garden or the space beside the bins, and it turns the trip across town into fifteen minutes nobody hears.</p>
    </section>
  );
}
