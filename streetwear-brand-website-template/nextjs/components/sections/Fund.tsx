import type { CSSProperties } from 'react';

/** the brighter fund: a charity splash: heading, line, nominate link, two sticker photos and a note */
export default function Fund() {
  return (
    <section id="fund" data-8b-section="the brighter fund">
      <div className="fd-splash">
        <svg className="fd-bg" viewBox="0 0 640 420" preserveAspectRatio="none" aria-hidden="true">
          <path d="M596.5 187.2C596.8 220.5 584.3 267.2 566.7 301.1C549.2 335.1 542 339.5 508.7 357.2C475.4 374.8 442.4 385.4 400.2 389.3C358 393.3 337.3 380.5 297.6 376.9C257.9 373.4 229.8 378.2 201.6 371.5C173.3 364.7 182.3 359.1 156.4 343.3C130.5 327.6 90.3 319.4 72 292.6C53.7 265.8 65.8 241.7 65 209.3C64.2 176.9 58 152.6 68.1 130.6C78.2 108.6 87.8 112 115.5 99.3C143.2 86.6 163 80.7 206.6 67.3C250.1 53.8 285.2 36.8 333.1 32C381 27.2 413.6 36.4 445.9 43.3C478.3 50.2 471 48.2 494.8 66.5C518.6 84.8 544.7 110.8 565 134.9C585.3 159.1 596.1 154 596.5 187.2Z" />
        </svg>
        {" "}
        <h2 className="m-text-2">The brighter<br />fund</h2>
        {" "}
        <svg className="fd-under" viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden="true" data-8b-motion="scrawl" data-8b-enter="85.9%" style={{ '--scrawl-len': "197px" } as CSSProperties}>
          <path d="M3 8c30-6 60 4 96 0s64-6 98 1" />
        </svg>
        {" "}
        <p className="m-text-7">Five cents of every dollar buys markers, paper and studio time for youth art clubs near our stockists.</p>
        {" "}
        <a data-8b-placeholder="email" className="m-link" href="mailto:fund@scrawl.example">
          <span className="m-link__label">Nominate a club</span>
          <svg className="m-link__line" viewBox="0 0 120 10" preserveAspectRatio="none" aria-hidden="true">
            <path d="M2 6c14-5 22 4 36 0s24-5 38 0 26 4 42-1" />
          </svg>
        </a>
      </div>
      <div className="fd-photos">
        <figure className="fd-photo m-sticker" data-8b-motion="slap" data-turn="-12" style={{ '--slap-rotate-from': "-17deg", '--slap-rotate-to': "-5deg", '--slap-delay': "0s" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1581688550502-f86e852fdee9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fGdpcmwlMjBwYWludGluZyUyMHBhcGVyJTIwcGFpbnRicnVzaHxlbnwxfDB8fHwxNzkxMjcyNTA3fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=720&q=60" alt="A girl in a mustard dress and a red flower headband holding a paintbrush" width="900" height="648" loading="lazy" />
        </figure>
        <figure className="fd-photo m-sticker" data-8b-motion="slap" data-turn="10" style={{ '--slap-rotate-from': "14deg", '--slap-rotate-to': "4deg", '--slap-delay': "0.08s" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1536221993589-9edbbca2c7fc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8a2lkcyUyMGFydCUyMGNsYXNzJTIwcGFpbnRpbmd8ZW58MXwwfHx8MTc5MTIzNjQ0MHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=750&q=60" alt="A boy leaning over a table, painting with a watercolour set" width="900" height="600" loading="lazy" />
        </figure>
        <div className="fd-note" data-8b-motion="peel" data-turn="8">
          <p className="m-text-6">This year</p>
          <p className="m-text">Workshops in nine cities, led by the kids who drew our last two drops.</p>
        </div>
      </div>
    </section>
  );
}
