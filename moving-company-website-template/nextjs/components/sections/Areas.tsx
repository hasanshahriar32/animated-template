import type { CSSProperties } from 'react';

/** areas: wall of eighteen neighbourhood tiles with move counts, a heading and a card for long moves (animation: scene:areas-shuffle) */
export default function Areas() {
  return (
    <section id="areas" data-8b-section="areas">
      <div className="ar__head">
        <p className="m-text-4" data-8b-motion="carry">Where we went in 2025</p>
        <h2 className="ar__title m-text-3">Every postcode, every stair</h2>
        <p className="m-text">The wall starts in alphabetical order and settles in this year’s order: the neighbourhoods we moved most people from or to.</p>
      </div>
      <ol className="ar__wall" data-8b-items="" data-8b-fixed="18">
        <li className="ar__tile" style={{ '--areas-from': "8" } as CSSProperties}>
          <p className="m-text-5">Leith</p>
          <p className="m-text-4">64 moves</p>
        </li>
        <li className="ar__tile" style={{ '--areas-from': "10" } as CSSProperties}>
          <p className="m-text-5">Marchmont</p>
          <p className="m-text-4">51 moves</p>
        </li>
        <li className="ar__tile" style={{ '--areas-from': "11" } as CSSProperties}>
          <p className="m-text-5">Morningside</p>
          <p className="m-text-4">47 moves</p>
        </li>
        <li className="ar__tile" style={{ '--areas-from': "16" } as CSSProperties}>
          <p className="m-text-5">Stockbridge</p>
          <p className="m-text-4">39 moves</p>
        </li>
        <li className="ar__tile" style={{ '--areas-from': "14" } as CSSProperties}>
          <p className="m-text-5">Portobello</p>
          <p className="m-text-4">33 moves</p>
        </li>
        <li className="ar__tile" style={{ '--areas-from': "0" } as CSSProperties}>
          <p className="m-text-5">Bruntsfield</p>
          <p className="m-text-4">31 moves</p>
        </li>
        <li className="ar__tile" style={{ '--areas-from': "13" } as CSSProperties}>
          <p className="m-text-5">Newington</p>
          <p className="m-text-4">29 moves</p>
        </li>
        <li className="ar__tile" style={{ '--areas-from': "7" } as CSSProperties}>
          <p className="m-text-5">Gorgie</p>
          <p className="m-text-4">27 moves</p>
        </li>
        <li className="ar__tile" style={{ '--areas-from': "4" } as CSSProperties}>
          <p className="m-text-5">Dalry</p>
          <p className="m-text-4">22 moves</p>
        </li>
        <li className="ar__tile" style={{ '--areas-from': "1" } as CSSProperties}>
          <p className="m-text-5">Corstorphine</p>
          <p className="m-text-4">20 moves</p>
        </li>
        <li className="ar__tile" style={{ '--areas-from': "17" } as CSSProperties}>
          <p className="m-text-5">Trinity</p>
          <p className="m-text-4">18 moves</p>
        </li>
        <li className="ar__tile" style={{ '--areas-from': "2" } as CSSProperties}>
          <p className="m-text-5">Craiglockhart</p>
          <p className="m-text-4">16 moves</p>
        </li>
        <li className="ar__tile" style={{ '--areas-from': "12" } as CSSProperties}>
          <p className="m-text-5">Musselburgh</p>
          <p className="m-text-4">14 moves</p>
        </li>
        <li className="ar__tile" style={{ '--areas-from': "3" } as CSSProperties}>
          <p className="m-text-5">Dalkeith</p>
          <p className="m-text-4">11 moves</p>
        </li>
        <li className="ar__tile" style={{ '--areas-from': "6" } as CSSProperties}>
          <p className="m-text-5">Glasgow</p>
          <p className="m-text-4">9 moves</p>
        </li>
        <li className="ar__tile" style={{ '--areas-from': "5" } as CSSProperties}>
          <p className="m-text-5">Fife</p>
          <p className="m-text-4">8 moves</p>
        </li>
        <li className="ar__tile" style={{ '--areas-from': "9" } as CSSProperties}>
          <p className="m-text-5">London</p>
          <p className="m-text-4">4 moves</p>
        </li>
        <li className="ar__tile" style={{ '--areas-from': "15" } as CSSProperties}>
          <p className="m-text-5">Skye</p>
          <p className="m-text-4">2 moves</p>
        </li>
      </ol>
      <aside className="ar__card m-surface">
        <p className="m-text-4">Further afield</p>
        <p className="m-text">Anywhere in Scotland and the north of England, with an overnight stop if the road needs one.</p>
        {" "}
        <a className="m-link" href="#contact">Ask about a long move</a>
      </aside>
    </section>
  );
}
