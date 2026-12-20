import type { CSSProperties } from 'react';

/** drivers: grid of nine tiles that starts shuffled and slides into order: four portraits, four quotes and a standard tile (animation: scene:drivers) */
export default function Drivers() {
  return (
    <section id="drivers" data-8b-section="drivers">
      <div className="dr-hold">
        <div className="dr-pin">
          <div className="dr-head">
            <h2 className="m-text-2">Drivers Who Know the Back Way</h2>
            <p className="m-text-3">Forty-two drivers, most of them with us for more than five years. Four of them, in their own words.</p>
          </div>
          <div className="dr-grid" data-8b-items="" data-8b-fixed="9" data-8b-box="drivers-grid">
            <figure className="dr-tile dr-tile--photo" style={{ '--c': "1", '--r': "1", '--pc': "1", '--pr': "1" } as CSSProperties}>
              <img src="https://images.unsplash.com/photo-1741389265274-fd22f41dd5e3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8bWFuJTIwZHJpdmVyJTIwY2FyJTIwd2luZG93JTIwc21pbGluZ3xlbnwxfDF8fHwxNzkxNTcxMDA4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=280&amp;q=60" width="1067" height="1600" alt="Hamid smiling from the driver's window of his car" loading="lazy" />
            </figure>
            <figure className="dr-tile dr-tile--words" style={{ '--c': "1", '--r': "2", '--pc': "2", '--pr': "1" } as CSSProperties}>
              <blockquote>
                <p className="m-text">“I learned Melbourne on night shifts. I still know which lane at T2 clears first after the Singapore flight.”</p>
              </blockquote>
              <figcaption className="m-text-4">Hamid Rahimi · 11 years</figcaption>
            </figure>
            <figure className="dr-tile dr-tile--photo" style={{ '--c': "2", '--r': "1", '--pc': "1", '--pr': "2" } as CSSProperties}>
              <img src="https://images.unsplash.com/photo-1776780669865-5306c8fd2a17?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8d29tYW4lMjBwb3J0cmFpdCUyMHNtaWxpbmclMjBjYXJ8ZW58MXwxfHx8MTc5MTU3MDk3M3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=280&amp;q=60" width="1067" height="1600" alt="Simone leaning on the open window of an orange van at sunset" loading="lazy" />
            </figure>
            <figure className="dr-tile dr-tile--words" style={{ '--c': "2", '--r': "2", '--pc': "2", '--pr': "2" } as CSSProperties}>
              <blockquote>
                <p className="m-text">“After a fourteen-hour flight people want quiet, cold water and the radio low. I can do all three.”</p>
              </blockquote>
              <figcaption className="m-text-4">Simone Okafor · 7 years</figcaption>
            </figure>
            <figure className="dr-tile dr-tile--photo" style={{ '--c': "3", '--r': "1", '--pc': "1", '--pr': "3" } as CSSProperties}>
              <img src="https://images.unsplash.com/photo-1656170015316-e9fa9e2962c5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8b2xkZXIlMjBtYW4lMjBwb3J0cmFpdCUyMGNhcnxlbnwxfDF8fHwxNzkxNTcxMDA5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=280&amp;q=60" width="1067" height="1600" alt="Dimitri smiling beside the open door of a white car" loading="lazy" />
            </figure>
            <figure className="dr-tile dr-tile--words" style={{ '--c': "3", '--r': "2", '--pc': "2", '--pr': "3" } as CSSProperties}>
              <blockquote>
                <p className="m-text">“I drove the airport run before the tollway. When the freeway jams, I know the way through Essendon.”</p>
              </blockquote>
              <figcaption className="m-text-4">Dimitri Kostas · 23 years</figcaption>
            </figure>
            <figure className="dr-tile dr-tile--photo" style={{ '--c': "4", '--r': "1", '--pc': "1", '--pr': "4" } as CSSProperties}>
              <img src="https://images.unsplash.com/photo-1599276276786-bba4f0f9bd26?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8bWFuJTIwZHJpdmVyJTIwY2FyJTIwd2luZG93JTIwc21pbGluZ3xlbnwxfDF8fHwxNzkxNTcxMDA4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=280&amp;q=60" width="1067" height="1600" alt="Jordan laughing in the driver's seat under the lights of a car park" loading="lazy" />
            </figure>
            <figure className="dr-tile dr-tile--words" style={{ '--c': "4", '--r': "2", '--pc': "2", '--pr': "4" } as CSSProperties}>
              <blockquote>
                <p className="m-text">“My favourite pickup is the 5 am holiday rush: four kids, two boosters, everyone asleep by Bulla Road.”</p>
              </blockquote>
              <figcaption className="m-text-4">Jordan Mensah · 5 years</figcaption>
            </figure>
            <div className="dr-tile dr-tile--standard" style={{ '--c': "5", '--r': "1", '--pc': "1", '--pr': "5" } as CSSProperties}>
              <p className="m-text-4">Every driver</p>
              <p className="m-text">Five years on Melbourne roads, a clean record, our own street-knowledge test and a car under four years old.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
