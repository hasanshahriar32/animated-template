import type { CSSProperties } from 'react';

/** syllabus: six week cards with a photo, week badge, situation and a phrase in the language, on a 3 by 2 plan (animation: scene:syllabus) */
export default function Syllabus() {
  return (
    <section id="syllabus" data-8b-section="syllabus">
      <div className="l-wrap sy__head">
        <h2 className="m-heading" data-8b-motion="lines" data-8b-enter="90%"><span className="m-heading__line">The syllabus</span> <span className="m-heading__line m-heading__accent">is your Tuesday</span></h2>
        <p className="m-lead sy__lead">Twelve weeks, twelve ordinary situations. You learn what to say at the barber long before anyone mentions the subjunctive.</p>
      </div>
      <ol className="l-wrap sy__plan" data-8b-items=":scope > li">
        <li className="sy__week" style={{ '--syllabus-figure-m-card-translate-from': "-8vw", '--syllabus-figure-m-card-translate-from-2': "-30vh", '--syllabus-figure-m-card-rotate-from': "-16deg", '--syllabus-figure-m-card-rotate-to': "-1.5deg", '--syllabus-figure-m-card-scale-from': "0.62", '--syllabus-figure-m-card-translate-from-m': "-18.237%" } as CSSProperties}>
          <figure className="m-card sy__card">
            <img className="m-card__img" src="https://images.unsplash.com/photo-1734989251994-de774eed808f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTl8fGJhcmlzdGElMjBvcmRlcmluZyUyMGNvZmZlZSUyMGNvdW50ZXJ8ZW58MXwwfHx8MTc5MTM2NTQ5Mnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=350&q=60" alt="A smiling barista hands a red cup across the counter" width="1600" height="1067" loading="lazy" />
            <span className="m-card__peel" aria-hidden="true" />
          </figure>
          {" "}
          <span className="m-badge">Week 1</span>
          {" "}
          <h3 className="m-title">Ordering coffee</h3>
          <p className="sy__phrase" lang="es">“Un cortado, por favor.”</p>
        </li>
        <li className="sy__week" style={{ '--syllabus-figure-m-card-translate-from': "14vw", '--syllabus-figure-m-card-translate-from-2': "-46vh", '--syllabus-figure-m-card-rotate-from': "11deg", '--syllabus-figure-m-card-rotate-to': "0deg", '--syllabus-figure-m-card-scale-from': "1.2", '--syllabus-figure-m-card-translate-from-m': "14vw" } as CSSProperties}>
          <figure className="m-card sy__card">
            <img className="m-card__img" src="https://images.unsplash.com/photo-1709130877146-369a6833b8da?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8dHJhaW4lMjBwbGF0Zm9ybSUyMHdhaXRpbmclMjBwZW9wbGV8ZW58MXwwfHx8MTc5MTM2NTQ5Mnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=740&q=60" alt="A traveller waits on a platform as a red and yellow train pulls in" width="1600" height="900" loading="lazy" />
            <span className="m-card__peel" aria-hidden="true" />
          </figure>
          {" "}
          <span className="m-badge">Week 2</span>
          {" "}
          <h3 className="m-title">The train is late</h3>
          <p className="sy__phrase" lang="fr">“C’est bien le quai pour Lyon&nbsp;?”</p>
        </li>
        <li className="sy__week" style={{ '--syllabus-figure-m-card-translate-from': "18vw", '--syllabus-figure-m-card-translate-from-2': "-12vh", '--syllabus-figure-m-card-rotate-from': "-8deg", '--syllabus-figure-m-card-rotate-to': "1.5deg", '--syllabus-figure-m-card-scale-from': "0.55", '--syllabus-figure-m-card-translate-from-m': "18vw" } as CSSProperties}>
          <figure className="m-card sy__card">
            <img className="m-card__img" src="https://images.unsplash.com/photo-1777828631116-7f9d03707ad0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8bWFya2V0JTIwc3RhbGwlMjB2ZW5kb3IlMjB0YWxraW5nfGVufDF8MHx8fDE3OTEzNjU0OTN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=280&q=60" alt="A couple browsing a stall at an outdoor market" width="1600" height="1067" loading="lazy" />
            <span className="m-card__peel" aria-hidden="true" />
          </figure>
          {" "}
          <span className="m-badge">Week 3</span>
          {" "}
          <h3 className="m-title">Haggling at the market</h3>
          <p className="sy__phrase" lang="it">“Quanto costa questo?”</p>
        </li>
        <li className="sy__week" style={{ '--syllabus-figure-m-card-translate-from': "-20vw", '--syllabus-figure-m-card-translate-from-2': "-62vh", '--syllabus-figure-m-card-rotate-from': "14deg", '--syllabus-figure-m-card-rotate-to': "-1.5deg", '--syllabus-figure-m-card-scale-from': "1.12", '--syllabus-figure-m-card-translate-from-m': "-20vw" } as CSSProperties}>
          <figure className="m-card sy__card">
            <img className="m-card__img" src="https://images.unsplash.com/photo-1590540178859-647e3b7a70bd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8YmFyYmVyc2hvcCUyMGNvbnZlcnNhdGlvbnxlbnwxfDB8fHwxNzkxMzY1NTExfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=610&q=60" alt="A barber trims a customer's hair in a dim shop" width="1600" height="1067" loading="lazy" />
            <span className="m-card__peel" aria-hidden="true" />
          </figure>
          {" "}
          <span className="m-badge">Week 4</span>
          {" "}
          <h3 className="m-title">Small talk at the barber</h3>
          <p className="sy__phrase" lang="pt">“Só um pouco nas pontas.”</p>
        </li>
        <li className="sy__week" style={{ '--syllabus-figure-m-card-translate-from': "4vw", '--syllabus-figure-m-card-translate-from-2': "-40vh", '--syllabus-figure-m-card-rotate-from': "-19deg", '--syllabus-figure-m-card-rotate-to': "0deg", '--syllabus-figure-m-card-scale-from': "0.78", '--syllabus-figure-m-card-translate-from-m': "9.119%" } as CSSProperties}>
          <figure className="m-card sy__card">
            <img className="m-card__img" src="https://images.unsplash.com/photo-1789758385775-98ab6db59e00?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fGRpbm5lciUyMHBhcnR5JTIwZnJpZW5kcyUyMHRhYmxlJTIwdGFsa2luZ3xlbnwxfDB8fHwxNzkxMzY1NTEyfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=450&q=60" alt="Three friends laughing over dinner and wine" width="1600" height="1067" loading="lazy" />
            <span className="m-card__peel" aria-hidden="true" />
          </figure>
          {" "}
          <span className="m-badge">Week 5</span>
          {" "}
          <h3 className="m-title">Dinner with strangers</h3>
          <p className="sy__phrase" lang="de">“Was empfehlen Sie?”</p>
        </li>
        <li className="sy__week" style={{ '--syllabus-figure-m-card-translate-from': "22vw", '--syllabus-figure-m-card-translate-from-2': "-72vh", '--syllabus-figure-m-card-rotate-from': "9deg", '--syllabus-figure-m-card-rotate-to': "1.5deg", '--syllabus-figure-m-card-scale-from': "0.64", '--syllabus-figure-m-card-translate-from-m': "22vw" } as CSSProperties}>
          <figure className="m-card sy__card">
            <img className="m-card__img" src="https://images.unsplash.com/photo-1752650143291-a049c42b15f2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8dG91cmlzdCUyMGFza2luZyUyMGRpcmVjdGlvbnMlMjBzdHJlZXR8ZW58MXwwfHx8MTc5MTM2NTUxMnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=380&q=60" alt="Two friends with backpacks study a paper map on a city street" width="1600" height="900" loading="lazy" />
            <span className="m-card__peel" aria-hidden="true" />
          </figure>
          {" "}
          <span className="m-badge">Week 6</span>
          {" "}
          <h3 className="m-title">Asking the way</h3>
          <p className="sy__phrase" lang="ja-Latn">“Sumimasen, eki wa doko desu ka?”</p>
        </li>
      </ol>
      <p className="l-wrap m-lead sy__more">Then the doctor, the landlord, a first date, a job interview, a polite complaint and a wedding toast. <a className="m-link" href="#languages">Pick your language</a></p>
    </section>
  );
}
