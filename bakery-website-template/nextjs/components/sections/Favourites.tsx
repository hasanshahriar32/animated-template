import type { CSSProperties } from 'react';

/** bake-of-the-year: four winners of the yearly vote as photo cards with year stickers: 2025, 2024, 2023, 2022 */
export default function Favourites() {
  return (
    <section id="favourites" data-8b-section="bake-of-the-year">
      <div className="m-surface fv">
        <div className="fv__head">
          <h2 className="m-text-2" data-8b-motion="pop" data-8b-split="chars">Bake of the year</h2>
          <p className="m-text fv__lead">Every December our regulars vote. The winner keeps a spot on the counter for good, and its recipe card goes up by the till.</p>
          <p className="m-text-4 fv__note" data-8b-motion="scribble">Voting for 2026 opens December 1st.</p>
        </div>
        <ul className="fv__row" data-8b-items=":scope > li">
          <li className="fv__item" data-8b-motion="tumble" style={{ '--tumble-rotate-from': "26deg", '--tumble-rotate-to': "0deg" } as CSSProperties}>
            <div className="fv__frame">
              <img src="https://images.unsplash.com/photo-1625876981820-be17a6807189?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGNob2NvbGF0ZSUyMGNoaXAlMjBjb29raWVzfGVufDF8MXx8fDE3OTEzNjU2MzR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=340&amp;q=60" alt="A stack of brown-butter chocolate chip cookies" width="800" height="1000" loading="lazy" />
            </div>
            {" "}
            <span className="m-burst fv__year" data-8b-motion="stamp">2025</span>
            {" "}
            <h3 className="m-text-3">Brown-butter cookie</h3>
            <p className="m-text fv__by">Crisp edge, soft middle, sea salt on top.</p>
          </li>
          <li className="fv__item" data-8b-motion="tumble" style={{ '--tumble-rotate-from': "26deg", '--tumble-rotate-to': "0deg" } as CSSProperties}>
            <div className="fv__frame">
              <img src="https://images.unsplash.com/photo-1675725291010-cb1020860cb2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fHNvdXJkb3VnaCUyMGJyZWFkfGVufDF8MXx8fDE3OTEzNjU1NzN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=350&amp;q=60" alt="A dark-crusted sourdough loaf on a wooden board" width="800" height="1000" loading="lazy" />
            </div>
            {" "}
            <span className="m-burst fv__year" data-8b-motion="stamp">2024</span>
            {" "}
            <h3 className="m-text-3">Country sourdough</h3>
            <p className="m-text fv__by">Thirty-six hours, a loud crust, an open crumb.</p>
          </li>
          <li className="fv__item" data-8b-motion="tumble" style={{ '--tumble-rotate-from': "26deg", '--tumble-rotate-to': "0deg" } as CSSProperties}>
            <div className="fv__frame">
              <img src="https://images.unsplash.com/photo-1645501193492-f3e0fde78eb8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGNpbm5hbW9uJTIwYnVufGVufDF8MXx8fDE3OTEzNjU1NzN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=340&amp;q=60" alt="Golden morning buns close together on a tray" width="800" height="1000" loading="lazy" />
            </div>
            {" "}
            <span className="m-burst fv__year" data-8b-motion="stamp">2023</span>
            {" "}
            <h3 className="m-text-3">Morning bun</h3>
            <p className="m-text fv__by">Orange zest, cinnamon sugar, croissant dough.</p>
          </li>
          <li className="fv__item" data-8b-motion="tumble" style={{ '--tumble-rotate-from': "26deg", '--tumble-rotate-to': "0deg" } as CSSProperties}>
            <div className="fv__frame">
              <img src="https://images.unsplash.com/photo-1747459707229-7b1b7c8367e0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGNyb2lzc2FudHxlbnwxfDF8fHwxNzkxMzY1NTcyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=350&amp;q=60" alt="Croissants fresh from the oven on a baking sheet" width="800" height="1000" loading="lazy" />
            </div>
            {" "}
            <span className="m-burst fv__year" data-8b-motion="stamp">2022</span>
            {" "}
            <h3 className="m-text-3">Plain croissant</h3>
            <p className="m-text fv__by">The one that started the line out the door.</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
