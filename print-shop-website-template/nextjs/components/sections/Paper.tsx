import type { CSSProperties } from 'react';

/** paper: photo of coloured card edges beside a table of six paper stocks with weight badges */
export default function Paper() {
  return (
    <section id="paper" data-8b-section="paper" aria-labelledby="paper-title">
      <div className="pp-grid">
        <figure className="pp-photo" data-8b-motion="crop">
          <img src="https://images.unsplash.com/photo-1632047094596-851f985c6c85?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8cGFwZXIlMjBzdGFjayUyMGNvbG9yZnVsfGVufDF8MHx8fDE3OTE1Njc2NjB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=890&amp;q=60" alt="The edges of stacked card in many colours" width="1600" height="1067" loading="lazy" />
        </figure>
        <div className="pp-main">
          <h2 className="m-text-3" id="paper-title">
            <span className="pp-sel" data-8b-motion="select">Pick your paper.</span>
          </h2>
          <p className="m-text-5">Hold it before you choose it: every stock below sits in the swatch drawer by the counter.</p>
          <table className="pp-table m-surface">
            <thead className="m-text-4">
              <tr>
                <th scope="col">Stock</th>
                <th scope="col">Weight</th>
                <th scope="col">Feel</th>
                <th scope="col">Good for</th>
              </tr>
            </thead>
            <tbody data-8b-items=":scope > tr">
              <tr>
                <th scope="row" className="m-text-6">Bond</th>
                <td>
                  <span className="m-badge pp-w pp-w--1" data-8b-motion="stamp" style={{ '--stamp-delay': "0s" } as CSSProperties}>
                    <span className="m-badge__label">100 gsm</span>
                  </span>
                </td>
                <td className="m-text">Smooth, uncoated</td>
                <td className="m-text">Letters, zine pages</td>
              </tr>
              <tr>
                <th scope="row" className="m-text-6">Silk</th>
                <td>
                  <span className="m-badge pp-w pp-w--2" data-8b-motion="stamp" style={{ '--stamp-delay': "0.07s" } as CSSProperties}>
                    <span className="m-badge__label">170 gsm</span>
                  </span>
                </td>
                <td className="m-text">Soft sheen</td>
                <td className="m-text">Posters, flyers</td>
              </tr>
              <tr>
                <th scope="row" className="m-text-6">Recycled</th>
                <td>
                  <span className="m-badge pp-w pp-w--3" data-8b-motion="stamp" style={{ '--stamp-delay': "0.14s" } as CSSProperties}>
                    <span className="m-badge__label">120 gsm</span>
                  </span>
                </td>
                <td className="m-text">Flecked, uncoated</td>
                <td className="m-text">Reports, menus</td>
              </tr>
              <tr>
                <th scope="row" className="m-text-6">Matt board</th>
                <td>
                  <span className="m-badge pp-w pp-w--4" data-8b-motion="stamp" style={{ '--stamp-delay': "0.21s" } as CSSProperties}>
                    <span className="m-badge__label">350 gsm</span>
                  </span>
                </td>
                <td className="m-text">Chalky and stiff</td>
                <td className="m-text">Postcards, covers</td>
              </tr>
              <tr>
                <th scope="row" className="m-text-6">Kraft</th>
                <td>
                  <span className="m-badge pp-w pp-w--5" data-8b-motion="stamp" style={{ '--stamp-delay': "0.28s" } as CSSProperties}>
                    <span className="m-badge__label">300 gsm</span>
                  </span>
                </td>
                <td className="m-text">Brown and rough</td>
                <td className="m-text">Tags, invitations</td>
              </tr>
              <tr>
                <th scope="row" className="m-text-6">Colour card</th>
                <td>
                  <span className="m-badge pp-w pp-w--6" data-8b-motion="stamp" style={{ '--stamp-delay': "0.35s" } as CSSProperties}>
                    <span className="m-badge__label">240 gsm</span>
                  </span>
                </td>
                <td className="m-text">Eighteen colours</td>
                <td className="m-text">Signs, school projects</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
