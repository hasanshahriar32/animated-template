/** wildlife: one large sentence with four inline photo pills, lit word by word as you read (animation: scene:wildlife) */
export default function Wildlife() {
  return (
    <section id="wildlife" data-8b-section="wildlife" aria-labelledby="wildlife-title">
      <div className="wl__plot">
        <h2 className="wl__label m-plot__tab m-plot__tab--tl m-text-6" id="wildlife-title">Room for wildlife</h2>
        <div className="wl__panel m-plot m-surface-2">
          <p className="m-text-7 wl__sentence">Every garden we make keeps a gap under the fence <span className="wl__pill"><img src="https://images.unsplash.com/photo-1637088433741-cd2dc5626dc8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8aGVkZ2Vob2d8ZW58MXwwfHx8MTc5MTQxMDY3NXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=190&q=60" alt="" width="4032" height="3024" loading="lazy" /></span> for hedgehogs, open water <span className="wl__pill"><img src="https://images.unsplash.com/photo-1556010117-29c6a0a69e0f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Z2FyZGVuJTIwcG9uZHxlbnwxfDB8fHwxNzkxNDEwNjc2fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=190&q=60" alt="" width="4928" height="3264" loading="lazy" /></span> for frogs and newts, flowers from March to November <span className="wl__pill"><img src="https://images.unsplash.com/photo-1685563183278-865d96363e6b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGJlZSUyMG9uJTIwZmxvd2VyfGVufDF8MHx8fDE3OTE0MTA2Nzd8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=190&q=60" alt="" width="5020" height="2937" loading="lazy" /></span> for the bees, and seedheads <span className="wl__pill"><img src="https://images.unsplash.com/photo-1610025094613-eb1464690db6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8c2VlZGhlYWRzJTIwd2ludGVyfGVufDF8MHx8fDE3OTE0MTA2Nzh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=190&q=60" alt="" width="5184" height="3456" loading="lazy" /></span> left standing for the winter finches.</p>
        </div>
        <div className="wl__foot m-plot__tab m-plot__tab--br">
          <p className="m-text">Last year our camera traps caught hedgehogs in 23 of the 41 gardens we look after.</p>
          {" "}
          <a className="m-link" href="#seasons">What aftercare involves</a>
        </div>
      </div>
    </section>
  );
}
