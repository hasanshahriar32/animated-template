/** print-room: print room for hire: intro, a photo and a rates table */
export default function PrintRoom() {
  return (
    <section id="print-room" data-8b-section="print-room" className="room">
      <div className="room__grid">
        <div className="room__intro">
          <h2 className="m-text-2" data-8b-motion="register">the print room is open</h2>
          <p className="m-text">Bring a file, leave with a stack. Artists, students and other studios book our two drums by the hour; we mix the inks and keep your sleeves out of the rollers.</p>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">book a slot</span>
          </a>
        </div>
        <div className="m-print room__photo" data-8b-motion="ink">
          <img className="m-print__img" src="https://images.unsplash.com/photo-1581508512961-0e3b9524db40?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8b2Zmc2V0JTIwcHJpbnRpbmclMjBtYWNoaW5lfGVufDF8MHx8fDE3OTEyOTkxMzF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=970&amp;q=60" alt="A print room with heavy presses under tall factory windows" width="1600" height="1067" loading="lazy" />
        </div>
        <div className="room__card">
          <table className="room__rates m-text">
            <caption className="m-text-6">rates</caption>
            {" "}
            <thead className="m-text-3">
              <tr>
                <th scope="col">run</th>
                <th scope="col">what you get</th>
                <th scope="col">price</th>
              </tr>
            </thead>
            <tbody data-8b-motion="feed" data-8b-items=":scope > *">
              <tr>
                <td>A4, one ink</td>
                <td>up to 100 sheets</td>
                <td>€40</td>
              </tr>
              <tr>
                <td>A3, one ink</td>
                <td>up to 100 sheets</td>
                <td>€65</td>
              </tr>
              <tr>
                <td>each extra ink</td>
                <td>one more pass</td>
                <td>€15</td>
              </tr>
              <tr>
                <td>paper from our shelf</td>
                <td>per sheet</td>
                <td>from €0.20</td>
              </tr>
              <tr>
                <td>an hour with a printer</td>
                <td>help on the drums</td>
                <td>€35</td>
              </tr>
            </tbody>
          </table>
          <p className="m-text-3">Open Tuesday to Saturday, ten to six. Send files as PDF, one layer per ink.</p>
        </div>
      </div>
    </section>
  );
}
