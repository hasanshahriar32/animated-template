import type { CSSProperties } from 'react';

/** moments: heading and lead, then a held stage where one giant line of seven everyday sounds slides sideways while seven photos rise around it (animation: scene:moments) */
export default function Moments() {
  return (
    <section id="moments" data-8b-section="moments">
      <div className="mo__head">
        <h2 className="m-text-3 mo__title" data-8b-motion="tune" style={{ '--tune-color-1-to': "11", '--tune-color-2-to': "12", '--tune-color-3-to': "15" } as CSSProperties}>The sounds worth coming back for.</h2>
        <p className="m-text-4 mo__lead" data-8b-motion="tune" style={{ '--tune-color-1-to': "79", '--tune-color-2-to': "85", '--tune-color-3-to': "96" } as CSSProperties}>Nobody books a test to hear better in general. They come for one sound in particular, and it is rarely the television.</p>
      </div>
      <div className="mo__track">
        <div className="mo__stage">
          <p className="m-text-6 mo__line"><span className="mo__word" data-8b-box="mo-1@section mo-last@section">Birdsong</span> <span className="mo__word" data-8b-box="mo-2@section mo-last@section">a whisper</span> <span className="mo__word" data-8b-box="mo-3@section mo-last@section">rain on the glass</span> <span className="mo__word" data-8b-box="mo-4@section mo-last@section">the encore</span> <span className="mo__word" data-8b-box="mo-5@section mo-last@section">the kettle</span> <span className="mo__word" data-8b-box="mo-6@section mo-last@section">the tide</span> <span className="mo__word" data-8b-box="mo-7@section mo-last@section">harmony</span></p>
          <ul className="mo__photos" data-8b-items="" data-8b-fixed="7">
            <li className="m-frame mo__photo">
              <img src="https://images.unsplash.com/photo-1712648957455-d089e97fcc87?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8YmlyZCUyMHNpbmdpbmclMjBicmFuY2h8ZW58MXwxfHx8MTc5MTQ2NzIzMnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=280&amp;q=60" alt="A robin singing on a bare branch" width="1600" height="2400" loading="lazy" />
            </li>
            <li className="m-frame mo__photo">
              <img src="https://images.unsplash.com/photo-1742696405936-fe5ef4f37b4b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Z3JhbmRtb3RoZXIlMjBjaGlsZCUyMHdoaXNwZXJ8ZW58MXwxfHx8MTc5MTQ2NzIzNXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=280&amp;q=60" alt="A grandfather holding his grandchild close to his face" width="1600" height="2400" loading="lazy" />
            </li>
            <li className="m-frame mo__photo">
              <img src="https://images.unsplash.com/photo-1621853182577-c5031f615e38?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTV8fHJhaW4lMjBvbiUyMHdpbmRvd3xlbnwxfDF8fHwxNzkxNDY3MjMzfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=280&amp;q=60" alt="Raindrops running down a window pane" width="1600" height="2400" loading="lazy" />
            </li>
            <li className="m-frame mo__photo">
              <img src="https://images.unsplash.com/photo-1626439635784-ed6d0f6ea455?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTd8fGNvbmNlcnQlMjBjcm93ZHxlbnwxfDF8fHwxNzkxNDY3MjM3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=280&amp;q=60" alt="A band under warm stage lights with the crowd's hands raised" width="1600" height="2366" loading="lazy" />
            </li>
            <li className="m-frame mo__photo">
              <img src="https://images.unsplash.com/photo-1548818251-53e9da6f0655?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8a2V0dGxlJTIwc3RlYW0lMjBraXRjaGVufGVufDF8MXx8fDE3OTE0NjcyMzh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=280&amp;q=60" alt="Hot water poured from a kettle into a glass coffee maker" width="1600" height="2400" loading="lazy" />
            </li>
            <li className="m-frame mo__photo">
              <img src="https://images.unsplash.com/photo-1583678127153-c22d2a29a60a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8c2VhJTIwd2F2ZXMlMjBzaG9yZXxlbnwxfDF8fHwxNzkxNDY3MjQwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=280&amp;q=60" alt="A wave breaking on a sandy shore" width="1600" height="2133" loading="lazy" />
            </li>
            <li className="m-frame mo__photo">
              <img src="https://images.unsplash.com/photo-1790348558207-3e8e88e68ac1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8Y2hvaXIlMjBzaW5naW5nfGVufDF8MXx8fDE3OTE0NjcyNDF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=280&amp;q=60" alt="Two singers at microphones with a choir behind them" width="1600" height="2133" loading="lazy" />
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
