import type { CSSProperties } from 'react';

/** opening: dark rounded lesson screen: h1, short paragraph, two actions, three numbered steps and a framed photo of a student with a guitar (animation: scene:opening-field) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" aria-labelledby="opening-title">
      <div className="opening__screen opening__screen--two" id="opening-lesson">
        <div className="opening__echo" style={{ '--i': "4" } as CSSProperties} aria-hidden="true" />
        <div className="opening__echo" style={{ '--i': "3" } as CSSProperties} aria-hidden="true" />
        <div className="opening__echo" style={{ '--i': "2" } as CSSProperties} aria-hidden="true" />
        <div className="opening__echo" style={{ '--i': "1" } as CSSProperties} aria-hidden="true" />
        <div className="opening__field" aria-hidden="true" />
        <div className="opening__lesson on-dark">
          <div className="lesson__head">
            <h1 className="m-text-5" id="opening-title">Every lesson is a conversation in sound</h1>
            <p className="m-text">Fifty minutes, one mentor, your instrument. Low-latency audio lets you play together, not take turns.</p>
            <div className="lesson__actions">
              <a className="m-btn-3" href="#contact">Book a free lesson</a>
              <a className="m-link m-text-6" href="#programs">Choose an instrument</a>
            </div>
          </div>
          <ol className="lesson-steps">
            <li>
              <span className="step-n">1</span>
              <h3>Hear it</h3>
              <p className="m-text-4">Your mentor plays the passage live, slowly first, then at tempo.</p>
            </li>
            <li>
              <span className="step-n">2</span>
              <h3>Play it back</h3>
              <p className="m-text-4">You answer on your instrument and get feedback while the sound is still in the air.</p>
            </li>
            <li>
              <span className="step-n">3</span>
              <h3>Make it yours</h3>
              <p className="m-text-4">Each lesson ends with a recording you keep and a plan for the next seven days.</p>
            </li>
          </ol>
          <figure className="lesson__photo">
            <img fetchPriority="high" srcSet="https://images.unsplash.com/photo-1593697821252-0c9137d9fc45?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Z2lybCUyMHByYWN0aWNpbmclMjBndWl0YXIlMjBoZWFkcGhvbmVzfGVufDF8MHx8fDE3OTEyMzIyNTh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=560&amp;q=60 560w, https://images.unsplash.com/photo-1593697821252-0c9137d9fc45?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Z2lybCUyMHByYWN0aWNpbmclMjBndWl0YXIlMjBoZWFkcGhvbmVzfGVufDF8MHx8fDE3OTEyMzIyNTh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=910&amp;q=60 910w" sizes="(max-width: 767px) 186px, 71vw" src="https://images.unsplash.com/photo-1593697821252-0c9137d9fc45?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Z2lybCUyMHByYWN0aWNpbmclMjBndWl0YXIlMjBoZWFkcGhvbmVzfGVufDF8MHx8fDE3OTEyMzIyNTh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=910&amp;q=60" alt="A student in headphones plays guitar in front of a laptop during an online lesson" width="1600" height="1067" loading="lazy" />
          </figure>
        </div>
      </div>
    </section>
  );
}
