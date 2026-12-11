'use client';

import { Fragment, useState } from 'react';

const SHELVES = [
  {
    id: 'shelf-skin',
    name: 'Skin & Sun',
    motion: false,
    src: 'https://images.unsplash.com/photo-1751821195194-0bbc1caab446?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8c3Vuc2NyZWVuJTIwc2tpbmNhcmV8ZW58MXwxfHx8MTc5MTQwNTE0Nnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60',
    alt: 'Sun cream drawn in white shapes on two sunlit legs',
    height: 2133,
    items: [
      'Mineral SPF 50 for children and for skin that reacts to everything',
      'Unscented emollients for eczema, in tubs and pumps',
      'After-sun with no alcohol, and plain advice on burns'
    ]
  },
  {
    id: 'shelf-sleep',
    name: 'Sleep & Calm',
    motion: true,
    src: 'https://images.unsplash.com/photo-1686059437289-e4c4c2320a17?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8aGVyYmFsJTIwdGVhJTIwc2xlZXB8ZW58MXwxfHx8MTc5MTQwNTE0N3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=440&q=60',
    alt: 'A cup of tea with floating daisies on white bed linen',
    height: 2400,
    items: [
      'Herbal teas and remedies we would take ourselves',
      'Earplugs, eye masks and a quiet word about what keeps you up',
      'Short-term sleep aids, only after a chat at the counter'
    ]
  },
  {
    id: 'shelf-baby',
    name: 'Baby & Bath',
    motion: false,
    src: 'https://images.unsplash.com/photo-1640447067543-55cd45ab3e46?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fGJhYnklMjBmZWV0JTIwdG93ZWx8ZW58MXwwfHx8MTc5MTQwNTM5Nnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60',
    alt: "A baby's bare feet on a soft blue towel",
    height: 1068,
    items: [
      'Formula kept in stock, including the hard-to-find ones',
      'Nappy cream, saline drops and a thermometer that works',
      'Teething, colic and fevers talked through, day or evening'
    ]
  },
  {
    id: 'shelf-travel',
    name: 'Travel Kit',
    motion: false,
    src: 'https://images.unsplash.com/photo-1650886714591-d654bf096487?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8dHJhdmVsJTIwdG9pbGV0cnklMjBiYWd8ZW58MXwxfHx8MTc5MTQwNTE0OXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60',
    alt: 'A white knitted wash bag of travel-size toiletries beside a comb',
    height: 2000,
    items: [
      'Travel-size everything, and a first-aid pouch we pack to order',
      'Motion sickness, altitude and insect bite remedies',
      'Malaria tablets with a consultation, priced before you commit'
    ]
  }
];

/** the four shelf rows and their panels: one open at a time */
export default function ShopShelves() {
  const [open, setOpen] = useState('shelf-sleep');

  return (
    <>
      <div className="shop__rows" data-8b-items=":scope > .shop__row" data-8b-fixed="4">
        {SHELVES.map((shelf, i) => (
          <Fragment key={shelf.id}>
            {i > 0 ? ' ' : null}
            <button className="shop__row m-surface-2" type="button" aria-expanded={open === shelf.id} aria-controls={shelf.id} onClick={() => setOpen(shelf.id)}>
              <span className="m-text-2 shop__name">{shelf.name}</span>
              <span className="m-icon" aria-hidden="true">
                <svg className="m-icon__svg" viewBox="0 0 24 24">
                  <path d="M12 5v13M6 12l6 6 6-6" />
                </svg>
              </span>
            </button>
          </Fragment>
        ))}
      </div>
      <div className="shop__drawer">
        {SHELVES.map(shelf => (
          <div className="shop__panel m-surface" id={shelf.id} key={shelf.id} hidden={open !== shelf.id}>
            {shelf.motion ? (
              <figure className="m-photo shop__photo" data-8b-motion="tabopen" data-8b-enter="85%">
                <img src={shelf.src} alt={shelf.alt} width="1600" height={shelf.height} loading="lazy" />
              </figure>
            ) : (
              <figure className="m-photo shop__photo">
                <img src={shelf.src} alt={shelf.alt} width="1600" height={shelf.height} loading="lazy" />
              </figure>
            )}
            <div className="shop__body">
              <h3 className="m-text-3">{shelf.name}</h3>
              <ul className="shop__items">
                {shelf.items.map(item => (
                  <li className="m-text" key={item}>{item}</li>
                ))}
              </ul>
              <a className="m-link" href="#contact">Ask us to order something</a>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
