/** vaccinations: sheet with a photo and a table of four vaccines: who, when and a Book link */
export default function Jabs() {
  return (
    <section id="jabs" className="l-folder" data-8b-section="vaccinations" data-tab="2">
      <div className="jabs m-surface" data-8b-motion="rule">
        <figure className="m-photo jabs__photo" data-8b-motion="tabopen">
          <img src="https://images.unsplash.com/photo-1691139599738-bee6565dcacb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fHZhY2NpbmF0aW9ufGVufDF8MHx8fDE3OTE0MDUxOTV8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=630&amp;q=60" alt="A smiling man in glasses holds up his sleeve to show a plaster on his arm" width="1600" height="1067" loading="lazy" />
        </figure>
        <div className="jabs__body">
          <h2 className="m-text-3 jabs__head">Jabs by the season, given in the same room</h2>
          <table className="jabs__table">
            <thead>
              <tr>
                <th scope="col" className="m-text-6">Vaccine</th>
                <th scope="col" className="m-text-6">Who</th>
                <th scope="col" className="m-text-6">When</th>
                <th scope="col">
                  <span className="base-sr">Booking</span>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">
                  <span className="m-text-4">Flu</span>
                </th>
                <td className="m-text-5">Free at 65 and over, in pregnancy or with a long-term condition; £16 for everyone else</td>
                <td className="m-text-5">October to March</td>
                <td>
                  <a className="m-link" href="#order">Book</a>
                </td>
              </tr>
              <tr>
                <th scope="row">
                  <span className="m-text-4">Covid</span>
                </th>
                <td className="m-text-5">Free at 75 and over and for people the NHS invites</td>
                <td className="m-text-5">Spring and autumn rounds</td>
                <td>
                  <a className="m-link" href="#order">Book</a>
                </td>
              </tr>
              <tr>
                <th scope="row">
                  <span className="m-text-4">Travel</span>
                </th>
                <td className="m-text-5">Anyone going abroad; we check your route and history first</td>
                <td className="m-text-5">Six weeks before you fly</td>
                <td>
                  <a className="m-link" href="#order">Book</a>
                </td>
              </tr>
              <tr>
                <th scope="row">
                  <span className="m-text-4">Chickenpox</span>
                </th>
                <td className="m-text-5">Children from one year and adults who never had it</td>
                <td className="m-text-5">All year, two doses</td>
                <td>
                  <a className="m-link" href="#order">Book</a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
