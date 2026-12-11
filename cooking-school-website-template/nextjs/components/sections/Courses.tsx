import type { CSSProperties } from 'react';

/** courses: seven catalogue rows with codes, prices and a sticky photo that changes row by row (animation: scene:courses) */
export default function Courses() {
  return (
    <section id="courses" data-8b-section="courses">
      <h2 className="courses__title m-display justify wrap" data-8b-motion="spread" data-8b-split="words" style={{ '--len': "13" } as CSSProperties}>The Catalogue</h2>
      <div className="courses__body wrap">
        <p className="courses__intro m-text-3">Seven courses run every term, from a single evening to a whole day. Each has a code: quote it when you book.</p>
        <ol className="courses__list" data-8b-items=":scope > .courses__row" data-8b-motion="rule" data-8b-fixed="7" data-8b-enter="90%">
          <li className="courses__row">
            <span className="courses__code m-code">K01</span>
            <div className="courses__what">
              <h3 className="m-title" id="course-k01">The knife class</h3>
              <p className="m-text-3">Hold, sharpen and cut: the one skill every other class leans on.</p>
              <p className="courses__meta m-label">All kitchens · One evening · £85</p>
            </div>
            <a className="courses__book m-label m-link" href="#term" aria-describedby="course-k01">Book</a>
          </li>
          <li className="courses__row">
            <span className="courses__code m-code">B07</span>
            <div className="courses__what">
              <h3 className="m-title" id="course-b07">Sourdough, start to slice</h3>
              <p className="m-text-3">Feed a starter, shape, score and bake two loaves to take home.</p>
              <p className="courses__meta m-label">Bread Room · One day · £145</p>
            </div>
            <a className="courses__book m-label m-link" href="#term" aria-describedby="course-b07">Book</a>
          </li>
          <li className="courses__row">
            <span className="courses__code m-code">P11</span>
            <div className="courses__what">
              <h3 className="m-title" id="course-p11">Choux and the creams that fill it</h3>
              <p className="m-text-3">Éclairs, buns and a pastry cream you will make again at home.</p>
              <p className="courses__meta m-label">Pastry Room · One day · £150</p>
            </div>
            <a className="courses__book m-label m-link" href="#term" aria-describedby="course-p11">Book</a>
          </li>
          <li className="courses__row">
            <span className="courses__code m-code">B12</span>
            <div className="courses__what">
              <h3 className="m-title" id="course-b12">Pasta by hand</h3>
              <p className="m-text-3">Egg doughs, a long pin and four shapes from one sheet.</p>
              <p className="courses__meta m-label">Bread Room · One evening · £90</p>
            </div>
            <a className="courses__book m-label m-link" href="#term" aria-describedby="course-b12">Book</a>
          </li>
          <li className="courses__row">
            <span className="courses__code m-code">H02</span>
            <div className="courses__what">
              <h3 className="m-title" id="course-h02">Cooking over wood</h3>
              <p className="m-text-3">Build the fire, read the heat and cook a whole day's meals on it.</p>
              <p className="courses__meta m-label">Hearth · One day · £165</p>
            </div>
            <a className="courses__book m-label m-link" href="#term" aria-describedby="course-h02">Book</a>
          </li>
          <li className="courses__row">
            <span className="courses__code m-code">H05</span>
            <div className="courses__what">
              <h3 className="m-title" id="course-h05">The whole fish</h3>
              <p className="m-text-3">Choose, scale and fillet, then three ways to cook what you cut.</p>
              <p className="courses__meta m-label">Hearth · One evening · £95</p>
            </div>
            <a className="courses__book m-label m-link" href="#term" aria-describedby="course-h05">Book</a>
          </li>
          <li className="courses__row">
            <span className="courses__code m-code">L04</span>
            <div className="courses__what">
              <h3 className="m-title" id="course-l04">Pickles and the long ferment</h3>
              <p className="m-text-3">Brines, crocks and the jars that see a kitchen through winter.</p>
              <p className="courses__meta m-label">Larder · One day · £135</p>
            </div>
            <a className="courses__book m-label m-link" href="#term" aria-describedby="course-l04">Book</a>
          </li>
        </ol>
        <figure className="courses__frame">
          <img className="courses__photo" src="https://images.unsplash.com/photo-1596633609591-e4e1e9e06b7f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8a25pZmUlMjBza2lsbHMlMjB2ZWdldGFibGVzJTIwY3V0dGluZ3xlbnwxfDF8fHwxNzkxNTUyOTIwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=620&amp;q=60" width="900" height="1350" alt="A chef's knife between carrots, a courgette and a pepper on a dark board" loading="lazy" />
          {" "}
          <img className="courses__photo" src="https://images.unsplash.com/photo-1596575666733-cbcea306ac16?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTV8fHNvdXJkb3VnaCUyMGJyZWFkJTIwbG9hZnxlbnwxfDF8fHwxNzkxNTUyNzc3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=710&amp;q=60" width="900" height="1350" alt="A floured sourdough loaf on a cooling rack" loading="lazy" />
          {" "}
          <img className="courses__photo" src="https://images.unsplash.com/photo-1582217271932-3ace3faf5325?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Y2hvdXglMjBwYXN0cnklMjBlY2xhaXJzfGVufDF8MXx8fDE3OTE1NTI4MDZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=710&amp;q=60" width="900" height="1350" alt="Chocolate éclairs on a plate beside a tray of choux buns" loading="lazy" />
          {" "}
          <img className="courses__photo" src="https://images.unsplash.com/photo-1615502732340-e96c7d3a776a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGZyZXNoJTIwcGFzdGElMjBtYWtpbmclMjBoYW5kc3xlbnwxfDF8fHwxNzkxNTUyOTE5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=710&amp;q=60" width="900" height="1349" alt="Flour sprinkled over fresh tagliatelle" loading="lazy" />
          {" "}
          <img className="courses__photo" src="https://images.unsplash.com/photo-1761178383875-2d3e4ad3ae4d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Y29va2luZyUyMG92ZXIlMjBvcGVuJTIwZmlyZXxlbnwxfDF8fHwxNzkxNTUyNzgwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=710&amp;q=60" width="900" height="1125" alt="Wood burning in an outdoor grill" loading="lazy" />
          {" "}
          <img className="courses__photo" src="https://images.unsplash.com/photo-1572123866325-6f15f82c993d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8d2hvbGUlMjBmaXNoJTIwb24lMjBpY2V8ZW58MXwxfHx8MTc5MTU1MjgwOHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=710&amp;q=60" width="900" height="1125" alt="Whole fish packed in crushed ice" loading="lazy" />
          {" "}
          <img className="courses__photo" src="https://images.unsplash.com/photo-1668048482298-733d626be840?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8ZmVybWVudGluZyUyMGphcnMlMjBwaWNrbGVzfGVufDF8MXx8fDE3OTE1NTI3ODJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=710&amp;q=60" width="900" height="1350" alt="Jars of cucumbers fermenting in brine" loading="lazy" />
        </figure>
      </div>
    </section>
  );
}
