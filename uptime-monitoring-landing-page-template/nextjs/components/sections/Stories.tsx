/** stories: four customer cards that slide sideways as one horizontal track (animation: scene:stories) */
export default function Stories() {
  return (
    <section className="stories" id="stories" data-8b-section="stories" aria-labelledby="stories-title">
      <div className="sr-head u-wrap">
        <h2 className="m-text-2 sr-title" id="stories-title">Small teams. <span className="m-text-2__dim">No night shift.</span></h2>
        <p className="m-text-4 sr-lead">Four teams that carry their own pager — and mostly sleep through the night now.</p>
      </div>
      <div className="sr-run">
        <div className="sr-pin">
          <div className="sr-track" data-8b-items="" data-8b-box="stories-track@section">
            <article className="sr-card">
              <figure className="sr-photo">
                <img src="https://images.unsplash.com/photo-1752170080773-fed7758395c3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjR8fHNtYWxsJTIwc3RhcnR1cCUyMHRlYW0lMjB3b3JraW5nJTIwbGFwdG9wc3xlbnwxfDB8fHwxNzkyNjA5NDAyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=550&amp;q=60" alt="Three colleagues laughing around laptops at a round table" width="1600" height="1237" loading="lazy" decoding="async" />
              </figure>
              <blockquote className="sr-quote">
                <p className="m-text-4">“We’re four engineers and a payments API. Quietpage is the fifth teammate — the one who doesn’t mind 3 a.m.”</p>
              </blockquote>
              <p className="sr-who">
                <span className="m-text-6">Lena Halvorsen</span>
                <span className="sr-role">CTO, Tallybook</span>
              </p>
              <p className="m-text-3 sr-fact">Paged three times this year. All real.</p>
            </article>
            <article className="sr-card">
              <figure className="sr-photo">
                <img src="https://images.unsplash.com/photo-1683534239440-3b741f48a7ea?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8d29tYW4lMjBlbmdpbmVlciUyMGxhcHRvcCUyMGhvbWUlMjBvZmZpY2V8ZW58MXwxfHx8MTc5MjYwOTQwMnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=550&amp;q=60" alt="A developer working on a laptop at a wooden desk by a window" width="1600" height="2400" loading="lazy" decoding="async" style={{ objectPosition: "50% 62%" }} />
              </figure>
              <blockquote className="sr-quote">
                <p className="m-text-4">“I run the whole backend alone. The rota is just me, so escalation goes to my co-founder. It has never needed to.”</p>
              </blockquote>
              <p className="sr-who">
                <span className="m-text-6">Thandi Mokoena</span>
                <span className="sr-role">Founder, Routewise</span>
              </p>
              <p className="m-text-3 sr-fact">Solo on-call since 2024.</p>
            </article>
            <article className="sr-card">
              <figure className="sr-photo">
                <img src="https://images.unsplash.com/photo-1702301266409-ed1bfe210971?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MzF8fHNtYWxsJTIwc3RhcnR1cCUyMHRlYW0lMjB3b3JraW5nJTIwbGFwdG9wc3xlbnwxfDB8fHwxNzkyNjA5NDAzfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=560&amp;q=60" alt="Two colleagues reviewing something together on a laptop" width="1600" height="1067" loading="lazy" decoding="async" />
              </figure>
              <blockquote className="sr-quote">
                <p className="m-text-4">“Our status page answers the support emails before anyone writes them. That alone pays for the plan.”</p>
              </blockquote>
              <p className="sr-who">
                <span className="m-text-6">Mira Lindqvist</span>
                <span className="sr-role">Head of Support, Pollen Health</span>
              </p>
              <p className="m-text-3 sr-fact">Two thirds fewer tickets during incidents.</p>
            </article>
            <article className="sr-card">
              <figure className="sr-photo">
                <img src="https://images.unsplash.com/photo-1657819307873-c57e45f65f6d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mjh8fHNtYWxsJTIwc3RhcnR1cCUyMHRlYW0lMjB3b3JraW5nJTIwbGFwdG9wc3xlbnwxfDB8fHwxNzkyNjA5NDAyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=670&amp;q=60" alt="Two developers at their desks in a bright shared office" width="1600" height="900" loading="lazy" decoding="async" />
              </figure>
              <blockquote className="sr-quote">
                <p className="m-text-4">“The cron monitor caught a backup that had failed silently for nine days. We moved over from three tools that afternoon.”</p>
              </blockquote>
              <p className="sr-who">
                <span className="m-text-6">Daniel Asante</span>
                <span className="sr-role">Platform lead, Brightfold</span>
              </p>
              <p className="m-text-3 sr-fact">Three tools replaced in one afternoon.</p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
