/** reviews: six short quotes with a face and a first name, in a grid (animation: scene:reviews) */
export default function Reviews() {
  return (
    <section id="reviews" data-8b-section="reviews">
      <h2 className="m-text-2 rv__title" data-8b-motion="arrowLine">
        <span className="ln">Overheard <svg className="ar ar--up" viewBox="0 0 32 42" aria-hidden="true"><path d="M16 41V3M2 17 16 3l14 14" /></svg></span>
        <span className="ln">at the bar</span>
      </h2>
      <ul className="rv__grid" data-8b-items=":scope > .rv__item">
        <li className="rv__item">
          <figure className="m-frame-2 rv__face">
            <img src="https://images.unsplash.com/photo-1628499636754-3162d34ca39c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8cGVyc29uJTIwbGF1Z2hpbmclMjBwb3J0cmFpdHxlbnwxfDF8fHwxNzkxNDU1NTMwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=150&amp;q=60" alt="Sam laughing with his head thrown back" width="1600" height="2400" loading="lazy" />
          </figure>
          <blockquote>
            <p className="m-text-5">“Came on a first date and left with a stitch. We’ve booked the Sunday Roast for our anniversary.”</p>
          </blockquote>
          <p className="m-text-3 rv__who">Sam, Big Friday<svg className="rv__brush" viewBox="0 0 160 20" preserveAspectRatio="none" aria-hidden="true"><path d="M4 12c40-6 92-8 152-4" strokeWidth="6" /></svg></p>
        </li>
        <li className="rv__item">
          <figure className="m-frame-2 rv__face">
            <img src="https://images.unsplash.com/photo-1623717217554-72ca676de535?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8cGVyc29uJTIwbGF1Z2hpbmclMjBwb3J0cmFpdHxlbnwxfDF8fHwxNzkxNDU1NTMwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=150&amp;q=60" alt="Priya laughing by the water" width="1600" height="2400" loading="lazy" />
          </figure>
          <blockquote>
            <p className="m-text-5">“The MC asked what I do for a living. I now regret being a dentist.”</p>
          </blockquote>
          <p className="m-text-3 rv__who">Priya, front row, Thursday<svg className="rv__brush" viewBox="0 0 160 20" preserveAspectRatio="none" aria-hidden="true"><path d="M4 12c40-6 92-8 152-4" strokeWidth="6" /></svg></p>
        </li>
        <li className="rv__item">
          <figure className="m-frame-2 rv__face">
            <img src="https://images.unsplash.com/photo-1659273145320-4a9750783c25?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjV8fHBlcnNvbiUyMGxhdWdoaW5nJTIwcG9ydHJhaXR8ZW58MXwxfHx8MTc5MTQ1NTUzMHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=150&amp;q=60" alt="Callum grinning over a bottle of beer" width="1600" height="2399" loading="lazy" />
          </figure>
          <blockquote>
            <p className="m-text-5">“Three quid on a Monday and my face hurt for two days. Best value in Leeds.”</p>
          </blockquote>
          <p className="m-text-3 rv__who">Callum, Fresh Meat<svg className="rv__brush" viewBox="0 0 160 20" preserveAspectRatio="none" aria-hidden="true"><path d="M4 12c40-6 92-8 152-4" strokeWidth="6" /></svg></p>
        </li>
        <li className="rv__item">
          <figure className="m-frame-2 rv__face">
            <img src="https://images.unsplash.com/photo-1645380113813-9c2282bd3e37?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mjh8fHBlcnNvbiUyMGxhdWdoaW5nJTIwcG9ydHJhaXR8ZW58MXwxfHx8MTc5MTQ1NTUzMHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=150&amp;q=60" alt="Ben smiling, lying in the autumn leaves" width="1600" height="2133" loading="lazy" />
          </figure>
          <blockquote>
            <p className="m-text-5">“Went to Work in Progress. Half the jokes died. I still quote the other half.”</p>
          </blockquote>
          <p className="m-text-3 rv__who">Ben, Wednesday<svg className="rv__brush" viewBox="0 0 160 20" preserveAspectRatio="none" aria-hidden="true"><path d="M4 12c40-6 92-8 152-4" strokeWidth="6" /></svg></p>
        </li>
        <li className="rv__item">
          <figure className="m-frame-2 rv__face">
            <img src="https://images.unsplash.com/photo-1643990083739-f2c1a4ee3127?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MzB8fHBlcnNvbiUyMGxhdWdoaW5nJTIwcG9ydHJhaXR8ZW58MXwxfHx8MTc5MTQ1NTUzMHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=150&amp;q=60" alt="Luis laughing in a black and white portrait" width="1600" height="2416" loading="lazy" />
          </figure>
          <blockquote>
            <p className="m-text-5">“The 21:12 went over right on the punchline. I’m convinced they planned it.”</p>
          </blockquote>
          <p className="m-text-3 rv__who">Luis, The Late Show<svg className="rv__brush" viewBox="0 0 160 20" preserveAspectRatio="none" aria-hidden="true"><path d="M4 12c40-6 92-8 152-4" strokeWidth="6" /></svg></p>
        </li>
        <li className="rv__item">
          <figure className="m-frame-2 rv__face">
            <img src="https://images.unsplash.com/photo-1611952534382-324c609940da?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjB8fHdvbWFuJTIwcG9ydHJhaXQlMjBibGFjayUyMGFuZCUyMHdoaXRlfGVufDF8MXx8fDE3OTE0NTU1MzJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=150&amp;q=60" alt="Hannah smiling in a black and white portrait" width="1600" height="2400" loading="lazy" />
          </figure>
          <blockquote>
            <p className="m-text-5">“Took my mum to the roast battle. She has opinions now. So many opinions.”</p>
          </blockquote>
          <p className="m-text-3 rv__who">Hannah, Sunday Roast<svg className="rv__brush" viewBox="0 0 160 20" preserveAspectRatio="none" aria-hidden="true"><path d="M4 12c40-6 92-8 152-4" strokeWidth="6" /></svg></p>
        </li>
      </ul>
    </section>
  );
}
