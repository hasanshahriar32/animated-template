import type { CSSProperties } from 'react';
import AddToCart from '@/components/ui/AddToCart';

/** journal: heading, lead, three photos, four product facts, price and an Add to cart button that feeds the header count (animation: scene:fan) */
export default function Journal() {
  return (
    <section id="journal" className="jr" data-8b-section="journal">
      <div className="jr-head">
        <h2 className="m-text-2 jr-h2" data-8b-motion="step"><span className="m-text-2__line">The Feelings</span> <span className="m-text-2__line">Journal</span></h2>
        <p className="m-text jr-lead">A printed companion to the course: one prompt a day for twelve weeks, a feelings index at the back and paper that takes a fountain pen.</p>
      </div>
      <div className="jr-pile" data-8b-items=":scope > figure" data-8b-fixed="3">
        <figure className="m-frame jr-photo" style={{ '--journal-figure-m-frame-rotate-from': "-8deg" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1649710025212-5b63cda94759?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjJ8fG9wZW4lMjBqb3VybmFsJTIwcGVuJTIwd3JpdGluZ3xlbnwxfDB8fHwxNzkxMzIxODc1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=670&q=60" alt="A hand writing with a black pen in a small spiral notebook" width="1600" height="1067" loading="lazy" />
        </figure>
        <figure className="m-frame jr-photo" style={{ '--journal-figure-m-frame-rotate-from': "5deg" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1709039549249-dd25168a8e63?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjR8fG9wZW4lMjBqb3VybmFsJTIwcGVuJTIwd3JpdGluZ3xlbnwxfDB8fHwxNzkxMzIxODc1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=650&q=60" alt="An open ring-bound notebook with ochre pages and a fountain pen lying across it" width="1600" height="1067" loading="lazy" />
        </figure>
        <figure className="m-frame jr-photo" style={{ '--journal-figure-m-frame-rotate-from': "-2.5deg" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1731963094554-c5c981ccdefd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjF8fG9wZW4lMjBqb3VybmFsJTIwcGVuJTIwd3JpdGluZ3xlbnwxfDB8fHwxNzkxMzIxODc1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=630&q=60" alt="Black and white close-up of a hand writing lines of text in a notebook" width="1600" height="1066" loading="lazy" />
        </figure>
      </div>
      <div className="jr-buy">
        <ul className="jr-facts" data-8b-items=":scope > li">
          <li className="m-surface m-text-5">192 pages, lay-flat binding</li>
          <li className="m-surface m-text-5">A5, linen cover</li>
          <li className="m-surface m-text-5">84 prompts and a feelings index</li>
          <li className="m-surface m-text-5">Ships within three days</li>
        </ul>
        <AddToCart />
      </div>
    </section>
  );
}
