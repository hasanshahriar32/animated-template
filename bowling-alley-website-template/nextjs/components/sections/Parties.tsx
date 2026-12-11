/** parties: four party packages as panels that ride in from the right while the section is held (animation: scene:parties) */
export default function Parties() {
  return (
    <section id="parties" data-8b-section="parties">
      <div className="pt-pin">
        <div className="pt-track" data-8b-items=":scope > .pt-panel">
          <div className="pt-intro">
            <h2 className="m-text" data-8b-motion="rise" data-8b-enter="90%">Throw a party<br />at the lanes</h2>
            <p className="m-text-3">Lanes, food and a host who keeps the scores and the noise going. Tell us the headcount and we will build the night around it.</p>
            {" "}
            <a className="m-btn-3" href="#contact">
              <span className="m-btn-3__label">Plan a party</span>
            </a>
          </div>
          <article className="pt-panel">
            <img src="https://images.unsplash.com/photo-1688632107202-7902806ff3d4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTV8fGtpZHMlMjBiaXJ0aGRheSUyMHBhcnR5fGVufDF8MHx8fDE3OTE1Njc4Mzd8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=620&q=60" alt="Children around a party table with a birthday cake" width="1200" height="801" loading="lazy" />
            {" "}
            <div className="pt-text">
              <h3 className="m-text-5">Kids' parties</h3>
              <p className="m-text-2">Two games with the bumpers up, hot dogs and fries, a slushie each and a cake moment in the party booth. Ages 5 to 12.</p>
              <p className="m-pill">From £14.50 a child</p>
            </div>
          </article>
          <article className="pt-panel">
            <img src="https://images.unsplash.com/photo-1681641090195-5adb0c54eeb0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8ZnJpZW5kcyUyMGNlbGVicmF0aW5nJTIwY2hlZXJzJTIwYmFyfGVufDF8MHx8fDE3OTE1Njc4MzV8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=630&q=60" alt="A group of friends laughing around a table with drinks" width="1200" height="800" loading="lazy" />
            {" "}
            <div className="pt-text">
              <h3 className="m-text-5">Office socials</h3>
              <p className="m-text-2">A private block of lanes, sharing platters, team scoreboards and a bar tab you set. Up to 60 people.</p>
              <p className="m-pill">From £28 a head</p>
            </div>
          </article>
          <article className="pt-panel">
            <img src="https://images.unsplash.com/photo-1771395834098-ded1cc2b297c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8ZnJpZW5kcyUyMGNlbGVicmF0aW5nJTIwY2hlZXJzJTIwYmFyfGVufDF8MHx8fDE3OTE1Njc4MzV8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=630&q=60" alt="Friends raising cocktails over a table of snacks" width="1200" height="800" loading="lazy" />
            {" "}
            <div className="pt-text">
              <h3 className="m-text-5">Big birthdays</h3>
              <p className="m-text-2">Glow lanes, a round of slushie cocktails, a playlist you send ahead and a cake we bring out with the lights down.</p>
              <p className="m-pill">From £24 a head</p>
            </div>
          </article>
          <article className="pt-panel">
            <img src="https://images.unsplash.com/photo-1724692727301-27bb57701291?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8Ym93bGluZyUyMGFsbGV5fGVufDF8MHx8fDE3OTE1Njc3NTV8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=630&q=60" alt="A bowler choosing a ball from the return rack" width="1200" height="796" loading="lazy" />
            {" "}
            <div className="pt-text">
              <h3 className="m-text-5">Lane takeover</h3>
              <p className="m-text-2">All sixteen lanes, the bar and the jukebox are yours for the night, with our hosts running the games.</p>
              <p className="m-pill">From £1,900 a night</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
