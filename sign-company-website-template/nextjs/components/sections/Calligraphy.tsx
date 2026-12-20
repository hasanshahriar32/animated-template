import type { CSSProperties } from 'react';

/** calligraphy: two stationery photos beside a dotted price list of six items */
export default function Calligraphy() {
  return (
    <section id="calligraphy" data-8b-section="calligraphy">
      <div className="cl-head">
        <h2 className="m-text-3" data-8b-motion="shade">Ink on paper</h2>
        <p className="m-text-5">Pointed pen, broad nib and blackletter for weddings, launches, certificates and anything that deserves a name written properly.</p>
      </div>
      <div className="cl-photos">
        <figure className="cl-photo cl-photo--a m-photo" data-8b-motion="brush" style={{ '--brush-delay': "0s" } as CSSProperties} data-8b-enter="86%">
          <img src="https://images.unsplash.com/photo-1581464315847-f567944a0a38?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTd8fGNhbGxpZ3JhcGh5JTIwd2VkZGluZyUyMHBsYWNlJTIwY2FyZHN8ZW58MXwwfHx8MTc5MTU1NzA1Nnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=560&amp;q=60" alt="Calligraphy wedding stationery on handmade paper with a buttonhole of flowers" width="1600" height="1067" loading="lazy" />
        </figure>
        <figure className="cl-photo cl-photo--b m-photo" data-8b-motion="brush" style={{ '--brush-delay': "0.12s" } as CSSProperties} data-8b-enter="86%">
          <img src="https://images.unsplash.com/photo-1592677818395-72868c4b3c03?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Y2FsbGlncmFwaHklMjB3ZWRkaW5nJTIwcGxhY2UlMjBjYXJkc3xlbnwxfDB8fHwxNzkxNTU3MDU2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=450&amp;q=60" alt="Hand-lettered place cards with guests' names and table numbers on a wooden table" width="1600" height="1068" loading="lazy" />
        </figure>
      </div>
      <div className="cl-prices">
        <h3 className="m-text-4">Priced by the piece</h3>
        <dl className="cl-list" data-8b-items="">
          <div className="cl-row">
            <dt className="m-text">Envelope addressing</dt>
            <dd className="m-text">from £4.50</dd>
          </div>
          <div className="cl-row">
            <dt className="m-text">Place cards</dt>
            <dd className="m-text">from £3</dd>
          </div>
          <div className="cl-row">
            <dt className="m-text">Table plans and menus</dt>
            <dd className="m-text">from £140</dd>
          </div>
          <div className="cl-row">
            <dt className="m-text">Certificates and scrolls</dt>
            <dd className="m-text">from £45</dd>
          </div>
          <div className="cl-row">
            <dt className="m-text">Vows and letters, framed</dt>
            <dd className="m-text">from £90</dd>
          </div>
          <div className="cl-row">
            <dt className="m-text">Book plates and labels</dt>
            <dd className="m-text">from £2.50</dd>
          </div>
        </dl>
        <p className="m-text-7">Minimum order £60. Inks matched to your stationery; samples posted before the full run.</p>
      </div>
    </section>
  );
}
