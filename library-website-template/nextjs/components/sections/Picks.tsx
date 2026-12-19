/** staff-picks: six staff book picks on a shelf that slides sideways while the section is held (animation: scene:picks) */
export default function Picks() {
  return (
    <section id="picks" data-8b-section="staff-picks" aria-labelledby="picks-title">
      <div className="pk-stage">
        <div className="pk-head l-grid">
          <h2 className="m-text-2" id="picks-title">Six books chosen by the people <span className="m-mark" data-8b-motion="mark">who shelve them</span>.</h2>
          <p className="m-text">Every month each of us picks one book and writes down why. All six wait on the table by the Central entrance.</p>
        </div>
        <div className="pk-viewport">
          <ol className="pk-track" data-8b-items="" data-8b-box="picks-track@section">
            <li className="pk-card">
              <figure className="pk-card__img">
                <img src="https://images.unsplash.com/photo-1696952384817-3d09eb983833?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8aGFuZHMlMjBob2xkaW5nJTIwc3RhY2slMjBvZiUyMGJvb2tzfGVufDF8MXx8fDE3OTE0NjI3NzF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=390&amp;q=60" alt="Hands holding a tall stack of white-edged paperbacks" width="2000" height="3000" loading="lazy" />
              </figure>
              <div className="pk-card__text">
                <p className="pk-card__who m-text-4">Maya, children’s floor</p>
                <h3 className="m-text-3">Piranesi</h3>
                <p className="pk-card__author m-text-4">Susanna Clarke</p>
                <p className="m-text">A house of endless halls and tides. Read it slowly, the way you would walk our stacks after closing.</p>
              </div>
            </li>
            <li className="pk-card">
              <figure className="pk-card__img">
                <img src="https://images.unsplash.com/photo-1680637858119-0b9117c271a2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cmVhZGluZyUyMGJvb2slMjBwYXJrJTIwYmVuY2h8ZW58MXwxfHx8MTc5MTQ2Mjc3NHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=390&amp;q=60" alt="A woman reading on a park bench under bare trees" width="3681" height="5521" loading="lazy" />
              </figure>
              <div className="pk-card__text">
                <p className="pk-card__who m-text-4">Tomas, Hillcrest seed library</p>
                <h3 className="m-text-3">Braiding Sweetgrass</h3>
                <p className="pk-card__author m-text-4">Robin Wall Kimmerer</p>
                <p className="m-text">Botany and gratitude in one voice. It changed how I write the notes on the seed packets we lend.</p>
              </div>
            </li>
            <li className="pk-card">
              <figure className="pk-card__img">
                <img src="https://images.unsplash.com/photo-1709641473735-c158edb8fa4d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8b3BlbiUyMGJvb2slMjBwYWdlcyUyMGNsb3NldXB8ZW58MXwxfHx8MTc5MTQ2Mjc3Nnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=390&amp;q=60" alt="An open book seen close up in soft grey light" width="5773" height="8660" loading="lazy" />
              </figure>
              <div className="pk-card__text">
                <p className="pk-card__who m-text-4">Ruth, city archive</p>
                <h3 className="m-text-3">The Hare with Amber Eyes</h3>
                <p className="pk-card__author m-text-4">Edmund de Waal</p>
                <p className="m-text">A family history told through 264 tiny carved objects. The best argument I know for keeping things.</p>
              </div>
            </li>
            <li className="pk-card">
              <figure className="pk-card__img">
                <img src="https://images.unsplash.com/photo-1662919633691-87d584f87d0f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8cmVhZGluZyUyMGJvb2slMjBvbiUyMHRyYWlufGVufDF8MXx8fDE3OTE0NjI3NzN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=390&amp;q=60" alt="A young woman in a coat reading pages as she walks through a crowd" width="2545" height="3817" loading="lazy" />
              </figure>
              <div className="pk-card__text">
                <p className="pk-card__who m-text-4">Dev, Eastgate desk</p>
                <h3 className="m-text-3">Small Things Like These</h3>
                <p className="pk-card__author m-text-4">Claire Keegan</p>
                <p className="m-text">A hundred pages, one winter, one decent man. You can finish it in a long lunch break.</p>
              </div>
            </li>
            <li className="pk-card">
              <figure className="pk-card__img">
                <img src="https://images.unsplash.com/photo-1680120009195-3676f254f2ad?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cmVhZGluZyUyMGJvb2slMjBvbiUyMHRyYWlufGVufDF8MXx8fDE3OTE0NjI3NzN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=390&amp;q=60" alt="A black and white photo of a woman reading in a lower bunk of a sleeper cabin" width="2350" height="3019" loading="lazy" />
              </figure>
              <div className="pk-card__text">
                <p className="pk-card__who m-text-4">Ana, digital skills</p>
                <h3 className="m-text-3">Klara and the Sun</h3>
                <p className="pk-card__author m-text-4">Kazuo Ishiguro</p>
                <p className="m-text">A robot learns about love by watching people. I give it to everyone who is afraid of their new phone.</p>
              </div>
            </li>
            <li className="pk-card">
              <figure className="pk-card__img">
                <img src="https://images.unsplash.com/photo-1761530622107-d7675f0f1694?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8cmVhZGluZyUyMGJvb2slMjBwYXJrJTIwYmVuY2h8ZW58MXwxfHx8MTc5MTQ2Mjc3NHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=390&amp;q=60" alt="An open book left on a weathered park bench among fallen leaves" width="4000" height="5328" loading="lazy" />
              </figure>
              <div className="pk-card__text">
                <p className="pk-card__who m-text-4">Sam, home delivery</p>
                <h3 className="m-text-3">The Overstory</h3>
                <p className="pk-card__author m-text-4">Richard Powers</p>
                <p className="m-text">Long, generous and full of trees. I carry it to readers who want one book to last the winter.</p>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
