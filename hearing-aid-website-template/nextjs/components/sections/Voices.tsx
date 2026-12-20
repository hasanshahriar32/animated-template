/** voices: dark section with six patient quotes in two columns that drift against each other (animation: scene:voices) */
export default function Voices() {
  return (
    <section id="voices" data-8b-section="voices">
      <div className="vo__head">
        <h2 className="m-text-3 vo__title">What our patients hear now.</h2>
        <p className="m-text-4 vo__lead">In their words, a few weeks after fitting. We print every one of them on the wall of the waiting room.</p>
      </div>
      <div className="vo__cols">
        <ul className="vo__col vo__col-a" data-8b-items="">
          <li className="vo__quote">
            <blockquote className="m-text-6">“My granddaughter whispers. I used to nod along. Now I whisper back.”</blockquote>
            <p className="m-text-5 vo__who">Alasdair, 78 · Morningside</p>
          </li>
          <li className="vo__quote">
            <blockquote className="m-text-6">“They found the problem was wax. Ten minutes, no charge, and I walked out hearing the traffic.”</blockquote>
            <p className="m-text-5 vo__who">Priya, 44 · Stockbridge</p>
          </li>
          <li className="vo__quote">
            <blockquote className="m-text-6">“Nobody tried to sell me anything. That is why I came back.”</blockquote>
            <p className="m-text-5 vo__who">George, 69 · Portobello</p>
          </li>
        </ul>
        <ul className="vo__col vo__col-b" data-8b-items="">
          <li className="vo__quote">
            <blockquote className="m-text-6">“I teach. I had started dreading the back row. This term I can hear the jokes.”</blockquote>
            <p className="m-text-5 vo__who">Fiona, 52 · Leith</p>
          </li>
          <li className="vo__quote">
            <blockquote className="m-text-6">“Ewan came to Mum’s care home twice in one week until the fit was right.”</blockquote>
            <p className="m-text-5 vo__who">Callum, for his mother · Corstorphine</p>
          </li>
          <li className="vo__quote">
            <blockquote className="m-text-6">“The blackbird outside the kitchen window has been there all along.”</blockquote>
            <p className="m-text-5 vo__who">Margaret, 81 · Bruntsfield</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
