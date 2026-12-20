/** parties: red section: three party packages as white cards at stepped heights, each with a photo, a price per head, three inclusions and a link (demo: Birthdays, Hen and stag, Office parties) */
export default function Parties() {
  return (
    <section id="parties" data-8b-section="parties">
      <div className="pt-head">
        <h2 className="m-text-3" data-8b-motion="sing" data-8b-split="words" data-sing-from="color-2">Parties that end in a duet</h2>
        <p className="m-text">Tell us the date and the head count. We hold the room, chill the bottles and keep the queue moving so everybody gets a song.</p>
      </div>
      <ul className="pt-list" data-8b-items="">
        <li className="m-surface pt-card">
          <figure className="pt-photo" data-8b-motion="level" data-8b-enter="86%">
            <img src="https://images.unsplash.com/photo-1674076442296-2e2f3fcb0897?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGZyaWVuZHMlMjBiaXJ0aGRheSUyMHBhcnR5JTIwc2luZ2luZ3xlbnwxfDB8fHwxNzkxNDY3NTgzfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=640&amp;q=60" alt="Friends at a dark table with drinks and birthday balloons, looking up at the stage" width="1600" height="1067" loading="lazy" />
          </figure>
          <h3 className="m-text-6">Birthdays</h3>
          <p className="m-text-4 pt-price">From £26 a head</p>
          <ul className="m-text pt-incl">
            <li>Three hours in a room your size</li>
            <li>A bottle of fizz for every four</li>
            <li>Sharing platters and a candle we light on cue</li>
          </ul>
          {" "}
          <a className="m-link" href="#contact">Plan a birthday</a>
        </li>
        <li className="m-surface pt-card">
          <figure className="pt-photo" data-8b-motion="level" data-8b-enter="86%">
            <img src="https://images.unsplash.com/photo-1778949367481-04f79bfc76fb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fGZyaWVuZHMlMjBiaXJ0aGRheSUyMHBhcnR5JTIwc2luZ2luZ3xlbnwxfDB8fHwxNzkxNDY3NTgzfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=660&amp;q=60" alt="A small crowd around a candlelit table in a warm, low-lit room" width="1600" height="1032" loading="lazy" />
          </figure>
          <h3 className="m-text-6">Hen and stag</h3>
          <p className="m-text-4 pt-price">From £32 a head</p>
          <ul className="m-text pt-incl">
            <li>The Velvet or The Neon for three hours</li>
            <li>A cocktail each on arrival</li>
            <li>A playlist we build with you the week before</li>
          </ul>
          {" "}
          <a className="m-link" href="#contact">Plan a send-off</a>
        </li>
        <li className="m-surface pt-card">
          <figure className="pt-photo" data-8b-motion="level" data-8b-enter="86%">
            <img src="https://images.unsplash.com/photo-1738156793840-e7ad46384761?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTd8fGthcmFva2UlMjBzaW5naW5nfGVufDF8MHx8fDE3OTE0Njc1MDV8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=640&amp;q=60" alt="Colleagues in party shirts and sequins singing in front of a screen" width="1600" height="1067" loading="lazy" />
          </figure>
          <h3 className="m-text-6">Office parties</h3>
          <p className="m-text-4 pt-price">From £38 a head</p>
          <ul className="m-text pt-incl">
            <li>The Ballroom and the main stage to yourselves</li>
            <li>A host who runs the queue fairly</li>
            <li>Food from the kitchen until midnight</li>
          </ul>
          {" "}
          <a className="m-link" href="#contact">Plan the party</a>
        </li>
      </ul>
    </section>
  );
}
