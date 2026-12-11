/** lessons: a beginners' hour: a photo, three numbered tips and a booking button */
export default function Rookie() {
  return (
    <section id="rookie" data-8b-section="lessons">
      <div className="rk-grid">
        <figure className="rk-photo">
          <img src="https://images.unsplash.com/photo-1693579873130-555f9cc99a38?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Ym93bGluZyUyMGJhbGwlMjBoYW5kfGVufDF8MHx8fDE3OTE1Njc3NTh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=950&q=60" alt="A bowler in a yellow shirt holding a blue ball at the top of the lane" width="1600" height="1067" loading="lazy" />
        </figure>
        <div className="rk-copy">
          <h2 className="m-text" data-8b-motion="rise" data-8b-enter="90%">Never bowled?<br />Good.</h2>
          <p className="m-text-3">Rookie hour runs every Sunday at 11am: forty minutes with a coach, two games after, £8 with shoes.</p>
          <ol className="rk-steps" data-8b-items=":scope > li">
            <li>
              <span className="m-text rk-n">1</span>
              <h3 className="m-text-5">Pick a ball</h3>
              <p className="m-text-2">About a tenth of your weight. Two fingers and a thumb, and no squeezing.</p>
            </li>
            <li>
              <span className="m-text rk-n">2</span>
              <h3 className="m-text-5">Walk four steps</h3>
              <p className="m-text-2">Start slow, finish low and slide on the last step.</p>
            </li>
            <li>
              <span className="m-text rk-n">3</span>
              <h3 className="m-text-5">Aim at the arrows</h3>
              <p className="m-text-2">Look at the arrows on the lane, not the pins. The pins take care of themselves.</p>
            </li>
          </ol>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Book rookie hour</span>
          </a>
        </div>
      </div>
    </section>
  );
}
