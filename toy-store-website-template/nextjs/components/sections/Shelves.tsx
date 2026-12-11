/** shelves: six shelf blocks, each a question kids ask, with a category pill, a line of examples and a square toy photo (animation: scene:shelves) */
export default function Shelves() {
  return (
    <section id="shelves" data-8b-section="shelves" aria-labelledby="shelves-title">
      <div className="sh-view">
        <header className="sh-head u-wrap">
          <h2 id="shelves-title" className="m-text-3">Shelved by the question, not the age</h2>
          <p className="m-text-4">Kids don't shop by age band. They shop by what they're itching to find out, so that's how the whole shop is sorted.</p>
        </header>
        <div className="sh-track">
          <ul className="sh-list" data-8b-items=":scope > li">
            <li className="sh-item">
              <p className="m-text-7 sh-q">How does it work?</p>
              <p className="sh-kind">
                <span className="m-badge-2">Science kits</span>
              </p>
              <p className="m-text sh-ex">Microscopes, crystal gardens, circuits that buzz.</p>
              <figure className="sh-photo">
                <img src="https://images.unsplash.com/photo-1782320400061-fbbf7a6098f4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8a2lkcyUyMHNjaWVuY2UlMjBraXR8ZW58MXwyfHx8MTc5MTQxNDQ2Mnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" alt="Five test tubes of coloured water in a wooden rack" width="2688" height="2688" loading="lazy" />
              </figure>
            </li>
            <li className="sh-item">
              <p className="m-text-7 sh-q">How high can it go?</p>
              <p className="sh-kind">
                <span className="m-badge-3">Building</span>
              </p>
              <p className="m-text sh-ex">Wooden blocks, magnetic tiles, balancing towers.</p>
              <figure className="sh-photo">
                <img src="https://images.unsplash.com/photo-1762102369311-666bd62eb3d8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8d29vZGVuJTIwYnVpbGRpbmclMjBibG9ja3N8ZW58MXwyfHx8MTc5MTQxNDQ2MXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" alt="Wooden cubes, cones and balls balanced in a tall tower" width="2560" height="2560" loading="lazy" />
              </figure>
            </li>
            <li className="sh-item">
              <p className="m-text-7 sh-q">Can I make my own?</p>
              <p className="sh-kind">
                <span className="m-badge">Craft boxes</span>
              </p>
              <p className="m-text sh-ex">Paints, clay, looms and far too much glitter.</p>
              <figure className="sh-photo">
                <img src="https://images.unsplash.com/photo-1583156944293-8951639522fc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8a2lkcyUyMGNyYWZ0JTIwc3VwcGxpZXN8ZW58MXwyfHx8MTc5MTQxNDQ2NHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" alt="Paints, brushes and coloured pencils laid out on a green table" width="3456" height="3456" loading="lazy" />
              </figure>
            </li>
            <li className="sh-item">
              <p className="m-text-7 sh-q">Where does this bit go?</p>
              <p className="sh-kind">
                <span className="m-badge-4">Puzzles</span>
              </p>
              <p className="m-text sh-ex">Jigsaws from 12 to 1,000 pieces, tangrams, 3D puzzles.</p>
              <figure className="sh-photo">
                <img src="https://images.unsplash.com/photo-1684773585761-fde68b4ece42?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8amlnc2F3JTIwcHV6emxlJTIwcGllY2VzfGVufDF8Mnx8fDE3OTE0MTQ0NjF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" alt="Hundreds of jigsaw pieces spread over a wooden table" width="3456" height="3456" loading="lazy" />
              </figure>
            </li>
            <li className="sh-item">
              <p className="m-text-7 sh-q">What does this button do?</p>
              <p className="sh-kind">
                <span className="m-badge-2">Wind-ups and robots</span>
              </p>
              <p className="m-text sh-ex">Tin walkers, coding bots, anything with a key.</p>
              <figure className="sh-photo">
                <img src="https://images.unsplash.com/photo-1680714794307-f74f962391d9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8dG95JTIwcm9ib3R8ZW58MXwyfHx8MTc5MTQxNDQ2NXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" alt="A red tin robot toy with an antenna on its head" width="3200" height="3381" loading="lazy" />
              </figure>
            </li>
            <li className="sh-item">
              <p className="m-text-7 sh-q">Who wants a cuddle?</p>
              <p className="sh-kind">
                <span className="m-badge-3">Soft toys</span>
              </p>
              <p className="m-text sh-ex">Octopuses, bears, sloths and one very large hare.</p>
              <figure className="sh-photo">
                <img src="https://images.unsplash.com/photo-1671043119167-d1b8f88a88c6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8cGx1c2glMjB0b3l8ZW58MXwyfHx8MTc5MTQxNDQ2NXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" alt="A smiling red plush octopus sitting on a table" width="2252" height="2251" loading="lazy" />
              </figure>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
