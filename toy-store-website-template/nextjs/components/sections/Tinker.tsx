import TinkerRun from '@/components/ui/TinkerRun';

/** tinker: four free Saturday workshops strung on a blue ribbon, with a ball that rolls down it (animation: scene:tinker) */
export default function Tinker() {
  return (
    <section id="tinker" data-8b-section="tinker" aria-labelledby="tinker-title">
      <header className="tk-head u-wrap">
        <h2 id="tinker-title" className="m-text-3">The Saturday tinker table</h2>
        <p className="m-text-4">Every Saturday at ten the big table at the back is cleared for one project. Free, no booking, ages five and up. Grown-ups welcome to hold things.</p>
      </header>
      <TinkerRun>
        <svg className="tk-ribbon" aria-hidden="true">
          <path d="M0 0" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {" "}
        <ol className="tk-list" data-8b-items=":scope > li">
          <li className="tk-session">
            <article className="tk-card u-notch">
              <p className="u-notch__tab tk-date m-text-5">Sat 12 Oct</p>
              <figure className="tk-photo">
                <img src="https://images.unsplash.com/photo-1590333626353-98887fe31d2c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8bWFyYmxlJTIwcnVuJTIwdG95fGVufDF8MHx8fDE3OTE0MTQ1MDN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=450&amp;q=60" alt="A green and red plastic marble run with tracks looping down" width="6000" height="4000" loading="lazy" />
              </figure>
              <h3 className="m-text-7 tk-title">Build a marble run</h3>
              <p className="m-text tk-line">Cardboard tubes, tape and one very determined marble.</p>
            </article>
          </li>
          <li className="tk-session">
            <article className="tk-card u-notch">
              <p className="u-notch__tab tk-date m-text-5">Sat 19 Oct</p>
              <figure className="tk-photo">
                <img src="https://images.unsplash.com/photo-1735665096798-0249c9c0f194?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8bWFyYmxlJTIwcnVuJTIwdG95fGVufDF8MHx8fDE3OTE0MTQ1MDN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=400&amp;q=60" alt="A wooden mechanical model kit assembled on a table" width="4032" height="3024" loading="lazy" />
              </figure>
              <h3 className="m-text-7 tk-title">Make a wooden walker</h3>
              <p className="m-text tk-line">Pop out the pieces, add a rubber band, watch it walk.</p>
            </article>
          </li>
          <li className="tk-session">
            <article className="tk-card u-notch">
              <p className="u-notch__tab tk-date m-text-5">Sat 26 Oct</p>
              <figure className="tk-photo">
                <img src="https://images.unsplash.com/photo-1747720627145-e27ce8f364d2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8a2lkcyUyMGJ1aWxkaW5nJTIwd29ya3Nob3AlMjB0YWJsZXxlbnwxfDB8fHwxNzkxNDE0NTAyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=450&amp;q=60" alt="A girl stacking big wooden blocks into a tower" width="6192" height="4128" loading="lazy" />
              </figure>
              <h3 className="m-text-7 tk-title">Tallest tower wins</h3>
              <p className="m-text tk-line">Twenty minutes, a crate of blocks, no glue allowed.</p>
            </article>
          </li>
          <li className="tk-session">
            <article className="tk-card u-notch">
              <p className="u-notch__tab tk-date m-text-5">Sat 2 Nov</p>
              <figure className="tk-photo">
                <img src="https://images.unsplash.com/photo-1619287186989-3dceb7d9571f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGtpZCUyMGJ1aWxkaW5nJTIwbGVnb3xlbnwxfDF8fHwxNzkxNDE0NTM1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=390&amp;q=60" alt="A boy building with a heap of colourful plastic bricks" width="4981" height="6974" loading="lazy" />
              </figure>
              <h3 className="m-text-7 tk-title">Brick city</h3>
              <p className="m-text tk-line">Everyone builds one street. Together it's a town.</p>
            </article>
          </li>
        </ol>
        {" "}
        <span className="tk-ball" aria-hidden="true" />
      </TinkerRun>
    </section>
  );
}
