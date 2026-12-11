/** dough: five steps of the dough held in one tilted frame, each next photo wiping up over the last as the step names light up (animation: scene:dough) */
export default function Dough() {
  return (
    <section id="dough" data-8b-section="dough" aria-labelledby="dough-title">
      <div className="m-wave" aria-hidden="true">
        <svg viewBox="0 0 2880 120" preserveAspectRatio="none">
          <path d="M0 60Q180 8 360 60T720 60T1080 60T1440 60T1800 60T2160 60T2520 60T2880 60V120H0Z" />
        </svg>
      </div>
      <div className="dough__head">
        <h2 className="m-text-2" id="dough-title" data-8b-motion="lift" data-8b-enter="82%" data-8b-items=":scope > .m-lift">I take <span className="m-lift">my</span> time</h2>
        <p className="m-text">Every pie you eat here started two days before you sat down. Five steps, no shortcuts, the same since my first night on Example Street.</p>
      </div>
      <div className="dough__track">
        <div className="dough__stage">
          <ol className="dough__steps" data-8b-items=":scope > li" data-8b-fixed="5">
            <li className="dough__step">
              <span className="dough__num m-text-4">Step 1</span>
              <h3 className="dough__name m-text-2">Rest</h3>
              <p className="dough__note m-text">Forty-eight hours in the cold. The dough does the work, I just wait.</p>
            </li>
            <li className="dough__step">
              <span className="dough__num m-text-4">Step 2</span>
              <h3 className="dough__name m-text-2">Knead</h3>
              <p className="dough__note m-text">By hand, at seven in the morning, before the street wakes up.</p>
            </li>
            <li className="dough__step">
              <span className="dough__num m-text-4">Step 3</span>
              <h3 className="dough__name m-text-2">Stretch</h3>
              <p className="dough__note m-text">Fingers from the middle out. A rolling pin never touches it.</p>
            </li>
            <li className="dough__step">
              <span className="dough__num m-text-4">Step 4</span>
              <h3 className="dough__name m-text-2">Sauce</h3>
              <p className="dough__note m-text">Plum tomatoes, salt and one spiral of it. Nothing else.</p>
            </li>
            <li className="dough__step">
              <span className="dough__num m-text-4">Step 5</span>
              <h3 className="dough__name m-text-2">Fire</h3>
              <p className="dough__note m-text">Ninety seconds in the wood oven. Puffed, spotted, done.</p>
            </li>
          </ol>
          <div className="dough__frame-wrap">
            <div className="dough__frame" data-8b-items=":scope > .dough__shot" data-8b-fixed="5">
              <img className="dough__shot" src="https://images.unsplash.com/photo-1604745186348-f2ced902a93c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8ZG91Z2glMjBiYWxscyUyMHByb29maW5nfGVufDF8MXx8fDE3OTE0NDA4MDh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=450&amp;q=60" alt="Rows of dough balls resting on a floured tray" width="900" height="1350" loading="lazy" />
              {" "}
              <img className="dough__shot" src="https://images.unsplash.com/photo-1652283321082-72bb2b601abd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8cGl6emElMjBkb3VnaCUyMGhhbmRzfGVufDF8MXx8fDE3OTE0NDA4MDd8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=450&amp;q=60" alt="Hands kneading a ball of dough on a floured table" width="900" height="1350" loading="lazy" />
              {" "}
              <img className="dough__shot" src="https://images.unsplash.com/photo-1626202380338-2369f39e30d4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8ZG91Z2glMjBiYWxscyUyMHByb29maW5nfGVufDF8MXx8fDE3OTE0NDA4MDh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=450&amp;q=60" alt="Hands stretching a round of dough above a red and white cloth" width="900" height="1350" loading="lazy" />
              {" "}
              <img className="dough__shot" src="https://images.unsplash.com/photo-1754799565094-14f6e224aa9f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8cGl6emElMjB0b21hdG8lMjBzYXVjZSUyMHNwcmVhZGluZ3xlbnwxfDF8fHwxNzkxNDQwODEwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=450&amp;q=60" alt="Tomato sauce spread over a stretched base in a spiral" width="900" height="1350" loading="lazy" />
              {" "}
              <img className="dough__shot" src="https://images.unsplash.com/photo-1693307090398-2a6d5cc39c77?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8d29vZCUyMGZpcmVkJTIwcGl6emElMjBvdmVufGVufDF8MXx8fDE3OTE0NDA4MTF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=450&amp;q=60" alt="A pizza blistering in the flames of a wood oven" width="900" height="1350" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
