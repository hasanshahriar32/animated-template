/** box: this week's seven vegetables as a table of rows with farm, cut day and a small photo, laid out like a field that swings up to face the reader (animation: scene:box-field) */
export default function Box() {
  return (
    <section id="box" data-8b-section="box" aria-labelledby="box-title">
      <div className="bx-head">
        <h2 className="m-text-3" id="box-title" data-8b-motion="rows" data-8b-split="lines" data-8b-enter="86%">In the box this week</h2>
        <p className="m-text-5 bx-lead">Seven things, all from the farms below, most of them cut on Monday or Tuesday morning.</p>
      </div>
      <div className="bx-field">
        <ol className="bx-rows" data-8b-items=":scope > .bx-row">
          <li className="bx-row">
            <h3 className="m-text-7 bx-name">Carrots</h3>
            <p className="bx-meta">
              <span className="m-text-4">Nantes, tops left on</span>
              <span className="m-text-4">Hollow Lane Farm, Cranbrook</span>
            </p>
            <p className="m-text-4 bx-when">Cut Monday</p>
            <figure className="bx-photo">
              <img src="https://images.unsplash.com/photo-1633380110125-f6e685676160?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y2Fycm90cyUyMHdpdGglMjB0b3BzfGVufDF8MHx8fDE3OTE0MTA3NTB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=240&amp;q=60" alt="Bunched carrots with their green tops" width="1600" height="1066" loading="lazy" />
            </figure>
          </li>
          <li className="bx-row">
            <h3 className="m-text-7 bx-name">Beetroot</h3>
            <p className="bx-meta">
              <span className="m-text-4">Boltardy, in a bunch</span>
              <span className="m-text-4">Wickham Fields, Rye</span>
            </p>
            <p className="m-text-4 bx-when">Cut Monday</p>
            <figure className="bx-photo">
              <img src="https://images.unsplash.com/photo-1533231040102-5ec7a63e6d0a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8YmVldHJvb3QlMjBmcmVzaHxlbnwxfDB8fHwxNzkxNDEwNzUxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=280&amp;q=60" alt="Beetroot tied in a bunch by their red stems" width="1600" height="1067" loading="lazy" />
            </figure>
          </li>
          <li className="bx-row">
            <h3 className="m-text-7 bx-name">Cavolo nero</h3>
            <p className="bx-meta">
              <span className="m-text-4">The dark Tuscan kale</span>
              <span className="m-text-4">Ashdown Growers, Forest Row</span>
            </p>
            <p className="m-text-4 bx-when">Cut Tuesday</p>
            <figure className="bx-photo">
              <img src="https://images.unsplash.com/photo-1669062265384-7be1b176fdef?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8a2FsZSUyMGxlYXZlc3xlbnwxfDB8fHwxNzkxNDEwNzUyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=340&amp;q=60" alt="A curly kale plant growing in a field" width="1600" height="1067" loading="lazy" />
            </figure>
          </li>
          <li className="bx-row">
            <h3 className="m-text-7 bx-name">Crown Prince squash</h3>
            <p className="bx-meta">
              <span className="m-text-4">Cured on the farm</span>
              <span className="m-text-4">Little Hoath, Ticehurst</span>
            </p>
            <p className="m-text-4 bx-when">Cut in September</p>
            <figure className="bx-photo">
              <img src="https://images.unsplash.com/photo-1570142056130-9f6b59c6287a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fHNxdWFzaCUyMHB1bXBraW4lMjBoYXJ2ZXN0fGVufDF8MHx8fDE3OTE0MTA3NTN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=430&amp;q=60" alt="An orange squash ripening among broad leaves" width="1600" height="1067" loading="lazy" />
            </figure>
          </li>
          <li className="bx-row">
            <h3 className="m-text-7 bx-name">Pink Fir potatoes</h3>
            <p className="bx-meta">
              <span className="m-text-4">Knobbly and waxy</span>
              <span className="m-text-4">Little Hoath, Ticehurst</span>
            </p>
            <p className="m-text-4 bx-when">Lifted Monday</p>
            <figure className="bx-photo">
              <img src="https://images.unsplash.com/photo-1573196444577-af471298e034?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8cG90YXRvZXMlMjBzb2lsJTIwaGFydmVzdHxlbnwxfDB8fHwxNzkxNDEwNzU0fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=580&amp;q=60" alt="Freshly lifted potatoes lying on dark soil" width="1600" height="1067" loading="lazy" />
            </figure>
          </li>
          <li className="bx-row">
            <h3 className="m-text-7 bx-name">Rainbow chard</h3>
            <p className="bx-meta">
              <span className="m-text-4">Stems and all</span>
              <span className="m-text-4">Wickham Fields, Rye</span>
            </p>
            <p className="m-text-4 bx-when">Cut Tuesday</p>
            <figure className="bx-photo">
              <img src="https://images.unsplash.com/photo-1555694758-3d2012e37ab8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cmFpbmJvdyUyMGNoYXJkfGVufDF8MHx8fDE3OTE0MTA3NTV8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=890&amp;q=60" alt="Chard leaves with bright orange and red stems" width="1600" height="1071" loading="lazy" />
            </figure>
          </li>
          <li className="bx-row">
            <h3 className="m-text-7 bx-name">Red onions</h3>
            <p className="bx-meta">
              <span className="m-text-4">Dried in the barn</span>
              <span className="m-text-4">Hollow Lane Farm, Cranbrook</span>
            </p>
            <p className="m-text-4 bx-when">Lifted in August</p>
            <figure className="bx-photo">
              <img src="https://images.unsplash.com/photo-1668295037469-8b0e8d11cd2a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cmVkJTIwb25pb25zfGVufDF8MHx8fDE3OTE0MTA3NTZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="A pile of red onions with papery skins" width="1600" height="1066" loading="lazy" />
            </figure>
          </li>
        </ol>
      </div>
      <p className="m-text bx-note">The list changes every Friday with whatever is ready. Swap up to three things, or mark what you never want, until Sunday midnight.</p>
    </section>
  );
}
