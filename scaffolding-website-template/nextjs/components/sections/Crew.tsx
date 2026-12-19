/** crew: a large photo of two scaffolders beside a white tile with heading, paragraph and three crew facts */
export default function Crew() {
  return (
    <section id="crew" data-8b-section="crew" aria-labelledby="crew-title">
      <figure className="cr-photo" data-8b-motion="rise">
        <img src="https://images.unsplash.com/photo-1644778055925-cf45809c2c17?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Y29uc3RydWN0aW9uJTIwd29ya2VycyUyMHRlYW0lMjBoYXJkJTIwaGF0fGVufDF8MHx8fDE3OTE0NjU1NDJ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1150&q=60" width="1600" height="1067" alt="Two scaffolders in worn hard hats and sunglasses, arm in arm and laughing on site" loading="lazy" />
      </figure>
      <div className="cr-copy m-surface">
        <div>
          <h2 className="m-text-3" id="crew-title"><span className="is-muted">Our own crews,</span> carded and on the books.</h2>
          <p className="m-text">Every scaffolder on a Baylift job holds the card for the work in front of them and is employed by us, not an agency. Monday starts with a toolbox talk at the yard; Friday ends with the wagons loaded for next week.</p>
        </div>
        <ul className="cr-facts" data-8b-items="" data-8b-motion="lift">
          <li>
            <strong className="m-text-5">Apprentices every year</strong>
            <span className="m-text-7">New starters on the training route, each paired with a chargehand.</span>
          </li>
          <li>
            <strong className="m-text-5">Harnessed and on radios</strong>
            <span className="m-text-7">Every gang carries rescue kit, radios and a trained first-aider.</span>
          </li>
          <li>
            <strong className="m-text-5">One chargehand per job</strong>
            <span className="m-text-7">The same name on the tag from the first lift to the strike.</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
