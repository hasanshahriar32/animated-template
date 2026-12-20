/** work: held heading with six photo cards in two lanes rising past it (animation: scene:work) */
export default function Work() {
  return (
    <section id="work" data-8b-section="work">
      <div className="wk-stage">
        <div className="wk-head">
          <h2 className="wk-title m-text-3">Signs painted lately</h2>
        </div>
        <div className="wk-lanes">
          <ul className="wk-lane wk-lane--a" data-8b-items="" data-8b-fixed="3">
            <li className="wk-card">
              <figure className="m-photo">
                <img src="https://images.unsplash.com/photo-1765231357502-f7ce44c2b538?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8c2hvcCUyMGZyb250JTIwc2lnbiUyMGxldHRlcmluZ3xlbnwxfDB8fHwxNzkxNTU2OTg2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=900&amp;q=60" alt="A black hanging sign with gold lettering outside a stone building" width="1600" height="1067" loading="lazy" />
              </figure>
              <p className="m-text-7">Hanging sign, gilded on both faces — a provisions shop in the old town</p>
            </li>
            <li className="wk-card">
              <figure className="m-photo">
                <img src="https://images.unsplash.com/photo-1594346002580-5297548888b4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fHBhaW50aW5nJTIwbGV0dGVycyUyMG9uJTIwd2luZG93fGVufDF8MHx8fDE3OTE1NTcwNjV8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=910&amp;q=60" alt="Red capital letters painted on a white brick wall above a serving hatch" width="1600" height="1065" loading="lazy" />
              </figure>
              <p className="m-text-7">Hatch lettering in two reds on painted brick — a chip shop on the seafront</p>
            </li>
            <li className="wk-card">
              <figure className="m-photo">
                <img src="https://images.unsplash.com/photo-1599562911814-913341eede14?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8aGFuZCUyMHBhaW50ZWQlMjBzaWdufGVufDF8MHx8fDE3OTE1NTY5Njd8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=900&amp;q=60" alt="A small enamel sign with a lined border set among green leaves" width="1600" height="1067" loading="lazy" />
              </figure>
              <p className="m-text-7">Enamel panel with a split shade and a lined border — a sweet shop</p>
            </li>
          </ul>
          <ul className="wk-lane wk-lane--b" data-8b-items="" data-8b-fixed="3">
            <li className="wk-card">
              <figure className="m-photo">
                <img src="https://images.unsplash.com/photo-1787393194245-2fe0093ceef5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fHNob3AlMjBmcm9udCUyMHNpZ24lMjBsZXR0ZXJpbmd8ZW58MXwwfHx8MTc5MTU1Njk4Nnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1030&amp;q=60" alt="Painted window and wall lettering beside a hanging basket of purple flowers" width="1600" height="901" loading="lazy" />
              </figure>
              <p className="m-text-7">Window and wall lettering in one afternoon — a sandwich bar</p>
            </li>
            <li className="wk-card">
              <figure className="m-photo">
                <img src="https://images.unsplash.com/photo-1775665422731-b89ea4ebc1cc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGhhbmQlMjBwYWludGVkJTIwc2lnbnxlbnwxfDB8fHwxNzkxNTU2OTY3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=770&amp;q=60" alt="A shaped purple hanging board with lettering and a painted arrow" width="1600" height="1200" loading="lazy" />
              </figure>
              <p className="m-text-7">Shaped hanging board with a painted arrow — a tearoom down a side lane</p>
            </li>
            <li className="wk-card">
              <figure className="m-photo">
                <img src="https://images.unsplash.com/photo-1575491537154-135f86eed8bd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8aGFuZCUyMHBhaW50ZWQlMjBzaWdufGVufDF8MHx8fDE3OTE1NTY5Njd8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=870&amp;q=60" alt="A green board with hand-painted thank-you lettering in a wooden frame by a garden bed" width="1600" height="1067" loading="lazy" />
              </figure>
              <p className="m-text-7">A thank-you board for a café's garden gate, sign enamel on oak</p>
            </li>
          </ul>
        </div>
      </div>
      <div className="wk-foot">
        <p className="m-text-5">Fascias, windows, hatches and hanging boards from the last two seasons, all lettered by hand.</p>
        {" "}
        <a className="m-btn-3" href="#contact">
          <span className="m-btn__label">Ask about your sign</span>
        </a>
      </div>
    </section>
  );
}
