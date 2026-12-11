/** farms: seven farms on a horizontal track that slides sideways while the page scrolls down (animation: scene:farms) */
export default function Farms() {
  return (
    <section id="farms" data-8b-section="farms" aria-labelledby="farms-title">
      <div className="farms__stage">
        <div className="farms__track">
          <div className="farms__intro">
            <h2 className="m-text-3" id="farms-title">Seven farms we buy from</h2>
            <p className="m-text-8">We buy whole wheels straight from the people who make them, and visit every farm at least once a year to taste in their own cellars.</p>
          </div>
          <ul className="farms__list" data-8b-items=":scope > .farms__panel">
            <li className="farms__panel">
              <figure className="farms__photo">
                <img src="https://images.unsplash.com/photo-1575497749278-5f6b0c41ba3b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8eW9ya3NoaXJlJTIwZGFsZXMlMjBmYXJtfGVufDF8MHx8fDE3OTE0MTE5MzB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1040&amp;q=60" alt="Green fields under a grey sky in the Dales" width="6016" height="4016" loading="lazy" />
              </figure>
              <h3 className="m-text-7">Fossdyke Farm</h3>
              <p className="m-text-8">Swaledale, North Yorkshire</p>
              <p className="m-text-4 farms__meta">
                <span>Cow</span>
                <span>Cloth-bound Cheddar</span>
              </p>
            </li>
            <li className="farms__panel">
              <figure className="farms__photo">
                <img src="https://images.unsplash.com/photo-1745394496911-af9423da537a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8ZGFpcnklMjBmYXJtJTIwbW9ybmluZyUyMG1pc3R8ZW58MXwwfHx8MTc5MTQxMTkzN3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1040&amp;q=60" alt="Cows grazing in a foggy pasture at dawn" width="2750" height="1833" loading="lazy" />
              </figure>
              <h3 className="m-text-7">Hartside Dairy</h3>
              <p className="m-text-8">Teesdale, County Durham</p>
              <p className="m-text-4 farms__meta">
                <span>Cow</span>
                <span>Hartside Blue</span>
              </p>
            </li>
            <li className="farms__panel">
              <figure className="farms__photo">
                <img src="https://images.unsplash.com/photo-1758716147204-5397d5e1dacb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Z29hdCUyMGhlcmQlMjBtb3VudGFpbnxlbnwxfDB8fHwxNzkxNDExODYxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1040&amp;q=60" alt="A herd of white goats grazing in a dry field" width="6000" height="4000" loading="lazy" />
              </figure>
              <h3 className="m-text-7">Ashgrove Goats</h3>
              <p className="m-text-8">The Mendips, Somerset</p>
              <p className="m-text-4 farms__meta">
                <span>Goat</span>
                <span>Crottins and logs</span>
              </p>
            </li>
            <li className="farms__panel">
              <figure className="farms__photo">
                <img src="https://images.unsplash.com/photo-1735806366224-4aa27f160cf0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8ZmFybWVyJTIwbWlsa2luZ3xlbnwxfDB8fHwxNzkxNDExOTM0fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1040&amp;q=60" alt="A farmer kneeling beside a cow in a field" width="6000" height="4000" loading="lazy" />
              </figure>
              <h3 className="m-text-7">Fruitière de Mont Vachère</h3>
              <p className="m-text-8">Haut-Jura, France</p>
              <p className="m-text-4 farms__meta">
                <span>Cow</span>
                <span>Comté</span>
              </p>
            </li>
            <li className="farms__panel">
              <figure className="farms__photo">
                <img src="https://images.unsplash.com/photo-1760900383891-cc486f692bdd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8c2hlZXAlMjBmbG9jayUyMGhpbGxzaWRlfGVufDF8MHx8fDE3OTE0MTE4NjB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1040&amp;q=60" alt="Sheep walking along a grassy mountain slope" width="6000" height="4000" loading="lazy" />
              </figure>
              <h3 className="m-text-7">Wensley Fold</h3>
              <p className="m-text-8">Wensleydale, North Yorkshire</p>
              <p className="m-text-4 farms__meta">
                <span>Ewe</span>
                <span>Wensley Ewe</span>
              </p>
            </li>
            <li className="farms__panel">
              <figure className="farms__photo">
                <img src="https://images.unsplash.com/photo-1761837861354-e56e58805645?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8c3RvbmUlMjBiYXJuJTIwY291bnRyeXNpZGV8ZW58MXwwfHx8MTc5MTQxMTkzMXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=920&amp;q=60" alt="A stone farmhouse on a snow-dusted hillside" width="3648" height="2736" loading="lazy" />
              </figure>
              <h3 className="m-text-7">High Lathe</h3>
              <p className="m-text-8">Nidderdale, North Yorkshire</p>
              <p className="m-text-4 farms__meta">
                <span>Cow</span>
                <span>Washed-rind rounds</span>
              </p>
            </li>
            <li className="farms__panel">
              <figure className="farms__photo">
                <img src="https://images.unsplash.com/photo-1572289502196-06c5e48872e8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8eW9ya3NoaXJlJTIwZGFsZXMlMjBmYXJtfGVufDF8MHx8fDE3OTE0MTE5MzB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1040&amp;q=60" alt="Green hills and trees under heavy cloud" width="6016" height="4016" loading="lazy" />
              </figure>
              <h3 className="m-text-7">Coombe Bottom</h3>
              <p className="m-text-8">The Quantocks, Somerset</p>
              <p className="m-text-4 farms__meta">
                <span>Ewe</span>
                <span>Coombe Tomme</span>
              </p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
