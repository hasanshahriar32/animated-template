import type { CSSProperties } from 'react';

/** seasons: four colour fields in a horizontal track, one per season, with a flower photo and a giant season word (animation: scene:seasons) */
export default function Seasons() {
  return (
    <section id="seasons" className="seasons" data-8b-section="seasons">
      <div className="seasons__head l-grid">
        <h2 className="m-text-4" data-8b-motion="rise" data-8b-split="lines">Every wedding starts with a flower in season</h2>
        <p className="m-text">We build each day from what our growers are cutting that month, then let the flower choose the linen, the light and the hour of the ceremony.</p>
      </div>
      <div className="seasons__viewport">
        <div className="seasons__track" data-8b-items=":scope > .season" data-8b-fixed="4">
          <article className="season season--spring">
            <div className="season__months">
              <p className="m-text-5">March to May</p>
              <p className="season__flowers m-text-2">Narcissus, fritillary, apple blossom, early ranunculus.</p>
            </div>
            <p className="season__note m-text">Pale linen, bare tables and a ceremony at noon, when the light is kind and the orchard is still cold in the shade.</p>
            <h3 className="season__word m-text-3" style={{ '--len': "6" } as CSSProperties}>Spring</h3>
            <figure className="season__photo">
              <img src="https://images.unsplash.com/photo-1681217626251-abcb4dc1c9e4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8d2hpdGUlMjBuYXJjaXNzdXMlMjBmbG93ZXJzfGVufDF8MHx8fDE3OTE0MDgwNDB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1200&amp;q=60" alt="White double narcissus flowers on a pale grey background" width="7086" height="4724" loading="lazy" />
            </figure>
          </article>
          <article className="season season--summer">
            <div className="season__months">
              <p className="m-text-5">June to August</p>
              <p className="season__flowers m-text-2">Garden roses, sweet peas, cornflowers, scabious.</p>
            </div>
            <p className="season__note m-text">Long tables outside, dinner at eight, and the first dance timed to the last of the light at half past nine.</p>
            <h3 className="season__word m-text-3" style={{ '--len': "6" } as CSSProperties}>Summer</h3>
            <figure className="season__photo">
              <img src="https://images.unsplash.com/photo-1771142169235-70f00cab62f8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fHBhc3RlbCUyMGZsb3dlciUyMGJvdXF1ZXQlMjB3aGl0ZSUyMGJhY2tncm91bmR8ZW58MXwxfHx8MTc5MTQwNzgxOXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=840&amp;q=60" alt="A dense bunch of soft pink and cream garden roses" width="4480" height="6720" loading="lazy" />
            </figure>
          </article>
          <article className="season season--autumn">
            <div className="season__months">
              <p className="m-text-5">September to November</p>
              <p className="season__flowers m-text-2">Dahlias, rose hips, amaranth, the last of the sweet peas.</p>
            </div>
            <p className="season__note m-text">Orchards heavy with fruit, a ceremony at two, candles lit by five and a fire pit for the speeches.</p>
            <h3 className="season__word m-text-3" style={{ '--len': "6" } as CSSProperties}>Autumn</h3>
            <figure className="season__photo">
              <img src="https://images.unsplash.com/photo-1726931302935-72ac77e2b536?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fG9yYW5nZSUyMGRhaGxpYXxlbnwxfDB8fHwxNzkxNDA4MDQyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1260&amp;q=60" alt="A single orange dahlia in full bloom against a black background" width="5531" height="4575" loading="lazy" />
            </figure>
          </article>
          <article className="season season--winter">
            <div className="season__months">
              <p className="m-text-5">December to February</p>
              <p className="season__flowers m-text-2">Amaryllis, hellebores, forced narcissus, evergreens.</p>
            </div>
            <p className="season__note m-text">Glasshouses warmed for the day, dark red on white cloth, and everyone inside by four with something hot.</p>
            <h3 className="season__word m-text-3" style={{ '--len': "6" } as CSSProperties}>Winter</h3>
            <figure className="season__photo">
              <img src="https://images.unsplash.com/photo-1610231726533-3703698b13a7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8ZGFyayUyMHJlZCUyMGZsb3dlcnMlMjBibGFjayUyMGJhY2tncm91bmR8ZW58MXwwfHx8MTc5MTQwODA0NHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1560&amp;q=60" alt="A red amaryllis flower open against a black background" width="3840" height="2560" loading="lazy" />
            </figure>
          </article>
        </div>
      </div>
    </section>
  );
}
