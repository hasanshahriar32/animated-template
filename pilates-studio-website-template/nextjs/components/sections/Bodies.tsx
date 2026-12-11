/** bodies: who the classes are for: four tall portrait frames with a heading and one line each (demo: runners, pregnancy, desk backs, over sixty) (animation: scene:bodies) */
export default function Bodies() {
  return (
    <section id="bodies" data-8b-section="bodies" aria-labelledby="bodies-title">
      <header className="bo-head">
        <h2 className="m-text-3" id="bodies-title">Who walks in on a Monday</h2>
        <p className="m-text">There is no Pilates body. There are runners, new mothers, people who sit all day and people who would like to keep getting up off the floor.</p>
      </header>
      <ul className="bo-list" data-8b-items=":scope > li">
        <li className="bo-item">
          <h3 className="bo-name m-text-4">Runners</h3>
          <figure className="bo-frame">
            <img src="https://images.unsplash.com/photo-1788709443347-f961ffc0670b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTV8fHJ1bm5lciUyMHN0cmV0Y2hpbmd8ZW58MXwxfHx8MTc5MTU2Nzg1OXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=270&amp;q=60" width="4000" height="6000" alt="A runner stretching on a red running track" loading="lazy" />
          </figure>
          <p className="bo-text m-text">Hips that open, ankles that stop rolling and a stride that lasts past the tenth mile.</p>
        </li>
        <li className="bo-item">
          <h3 className="bo-name m-text-4">Pregnancy and after</h3>
          <figure className="bo-frame">
            <img src="https://images.unsplash.com/photo-1710897872898-3bc4353682ce?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8cHJlZ25hbnQlMjB3b21hbiUyMGV4ZXJjaXNlfGVufDF8MXx8fDE3OTE1Njc4NzB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=270&amp;q=60" width="4160" height="6240" alt="A pregnant woman standing tall in profile, one hand under her bump" loading="lazy" />
          </figure>
          <p className="bo-text m-text">Breath, pelvic floor and a safe way back to strength, with a teacher trained for both.</p>
        </li>
        <li className="bo-item">
          <h3 className="bo-name m-text-4">Desk backs</h3>
          <figure className="bo-frame">
            <img src="https://images.unsplash.com/photo-1787089574694-42a0de36f9c3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8c2VuaW9yJTIwd29tYW4lMjBzdHJldGNoaW5nfGVufDF8MXx8fDE3OTE1Njc4NzN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=270&amp;q=60" width="4000" height="6000" alt="A woman on all fours on a mat by a window, stretching her back" loading="lazy" />
          </figure>
          <p className="bo-text m-text">Eight hours in a chair undone on a carriage: a spine that moves again and shoulders that drop.</p>
        </li>
        <li className="bo-item">
          <h3 className="bo-name m-text-4">Sixty and over</h3>
          <figure className="bo-frame">
            <img src="https://images.unsplash.com/photo-1790868939305-33a355941002?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8c2VuaW9yJTIwd29tYW4lMjBzdHJldGNoaW5nfGVufDF8MXx8fDE3OTE1Njc4NzN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=270&amp;q=60" width="4640" height="6960" alt="A woman with white hair rolling her shoulders, eyes closed" loading="lazy" />
          </figure>
          <p className="bo-text m-text">Balance, bone strength and getting up off the floor without having to think about it.</p>
        </li>
      </ul>
    </section>
  );
}
