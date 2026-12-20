/** faq: six questions and answers as native details elements beside a heading, on a light grey ground */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq">
      <h2 className="m-text-3" data-8b-motion="sing" data-8b-split="words" data-sing-from="color-5">Before you warm up</h2>
      <div className="fq-list" data-8b-items="">
        <details>
          <summary className="m-text-6">Do I have to sing?</summary>
          <p className="m-text">No. Plenty of people come for the cocktails and the cheering. Nobody is handed a mic they didn’t ask for.</p>
        </details>
        <details>
          <summary className="m-text-6">How long can we book a room?</summary>
          <p className="m-text">From one hour, then in half-hour steps. If the room is free after you, add time from the tablet without leaving your seat.</p>
        </details>
        <details>
          <summary className="m-text-6">Can we bring our own playlist?</summary>
          <p className="m-text">Send it to us up to a day before and we’ll queue it. Anything already on the system plays the moment you pick it.</p>
        </details>
        <details>
          <summary className="m-text-6">Can I change the key of any song?</summary>
          <p className="m-text">Yes. Every song goes up or down by three semitones from the remote in your room, and on the main stage the host does it for you.</p>
        </details>
        <details>
          <summary className="m-text-6">Is there food?</summary>
          <p className="m-text">Small plates and sharing platters until midnight, with vegan and gluten-free picks on every list.</p>
        </details>
        <details>
          <summary className="m-text-6">Can children come?</summary>
          <p className="m-text">Under-18s are welcome in the private rooms with an adult until 9pm. After 9pm the whole bar is over-18s only.</p>
        </details>
      </div>
    </section>
  );
}
