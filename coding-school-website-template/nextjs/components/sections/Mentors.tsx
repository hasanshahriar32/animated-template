/** mentors: a sticky portrait window that changes as four mentor stories scroll past (animation: scene:mentors) */
export default function Mentors() {
  return (
    <section id="mentors" data-8b-section="mentors" aria-labelledby="mentors-title">
      <div className="wrap">
        <div className="mentors__head">
          <h2 id="mentors-title" className="m-text-3">Mentors who made the same jump.</h2>
          <p className="m-text-6">Every mentor changed careers after thirty. Each teaches the module closest to the work they do now, and each remembers their own first week.</p>
        </div>
        <div className="mentors__grid">
          <div className="viewer">
            <figure className="viewer__shot">
              <img src="https://images.unsplash.com/photo-1674660418347-b40d4ca37830?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTl8fHBvcnRyYWl0JTIwYmxhY2slMjB3b21hbiUyMDQwfGVufDF8MXx8fDE3OTE1NzEwODR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=560&q=60" width="4160" height="5200" alt="Portrait of Ruth Okafor in warm low light" loading="lazy" />
            </figure>
            <figure className="viewer__shot">
              <img src="https://images.unsplash.com/photo-1713238392341-92fb2cdc12de?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8cG9ydHJhaXQlMjBtYW4lMjBiZWFyZCUyMDQwJTIwd2luZG93JTIwbGlnaHR8ZW58MXwxfHx8MTc5MTU3MTA0MXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=650&q=60" width="7333" height="11000" alt="Portrait of Martin Hale, grey-bearded, looking out of a car window" loading="lazy" />
            </figure>
            <figure className="viewer__shot">
              <img src="https://images.unsplash.com/photo-1638112895590-a038956f1d75?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8cG9ydHJhaXQlMjBtYW4lMjA1MCUyMGdsYXNzZXN8ZW58MXwxfHx8MTc5MTU3MTAzOXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=650&q=60" width="5031" height="6302" alt="Portrait of Dev Raman in glasses and a green sweater" loading="lazy" />
            </figure>
            <figure className="viewer__shot">
              <img src="https://images.unsplash.com/photo-1788551063751-fe913e097088?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8cG9ydHJhaXQlMjB3b21hbiUyMGdyZXklMjBoYWlyfGVufDF8MXx8fDE3OTE1NzEwODN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=650&q=60" width="3376" height="6000" alt="Portrait of Carol Webb, long grey hair, standing in a colonnade" loading="lazy" />
            </figure>
          </div>
          <div className="mentors__list" data-8b-items=":scope > .mentor" data-8b-fixed="4">
            <article className="mentor">
              <h3 className="m-text-7">Ruth Okafor</h3>
              <dl className="mentor__path">
                <div>
                  <dt className="m-text-4">Was</dt>
                  <dd className="m-text">Midwife for fourteen years</dd>
                </div>
                <div>
                  <dt className="m-text-4">Now</dt>
                  <dd className="m-text">Senior front-end engineer, Tollgate Health</dd>
                </div>
              </dl>
              <p className="m-text-5">Ruth wrote her first function on a night-shift break. She teaches accessibility as if every user were a patient at four in the morning, which, she says, some of them are.</p>
              {" "}
              <span className="m-badge">Teaches Interfaces</span>
            </article>
            <article className="mentor">
              <h3 className="m-text-7">Martin Hale</h3>
              <dl className="mentor__path">
                <div>
                  <dt className="m-text-4">Was</dt>
                  <dd className="m-text">Bus mechanic</dd>
                </div>
                <div>
                  <dt className="m-text-4">Now</dt>
                  <dd className="m-text">Back-end lead, Halyard</dd>
                </div>
              </dl>
              <p className="m-text-5">Martin still diagnoses servers like engines: listen first, replace parts last. He runs the Thursday pairing nights and brings the biscuits.</p>
              {" "}
              <span className="m-badge">Teaches Data &amp; servers</span>
            </article>
            <article className="mentor">
              <h3 className="m-text-7">Dev Raman</h3>
              <dl className="mentor__path">
                <div>
                  <dt className="m-text-4">Was</dt>
                  <dd className="m-text">Chemistry teacher</dd>
                </div>
                <div>
                  <dt className="m-text-4">Now</dt>
                  <dd className="m-text">Staff engineer, Brindle</dd>
                </div>
              </dl>
              <p className="m-text-5">Dev left the classroom at forty-one and came back to one at forty-four. His first-night lesson has kept more people on the course than any brochure.</p>
              {" "}
              <span className="m-badge">Teaches Foundations</span>
            </article>
            <article className="mentor">
              <h3 className="m-text-7">Carol Webb</h3>
              <dl className="mentor__path">
                <div>
                  <dt className="m-text-4">Was</dt>
                  <dd className="m-text">Bookkeeper for a builders' merchant</dd>
                </div>
                <div>
                  <dt className="m-text-4">Now</dt>
                  <dd className="m-text">Data engineer, Fernmoor Data</dd>
                </div>
              </dl>
              <p className="m-text-5">Carol learned version control the hard way, by losing a week of work. She makes sure nobody in her module ever does.</p>
              {" "}
              <span className="m-badge">Teaches Working in a team</span>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
