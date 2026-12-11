/** units: four unit sizes as faces of a block that turns and then opens flat into a row (a column on phones) (animation: scene:units-block) */
export default function Units() {
  return (
    <section id="units" data-8b-section="units">
      <div className="un__stage">
        <p className="un__side un__side--a m-text-7">Unit sizes</p>
        <h2 className="un__title m-text-6">Four sizes, one key</h2>
        <p className="un__side un__side--b m-text-7">Locker—Box room—Spare room—Garage</p>
        <ul className="un__faces" data-8b-items=":scope > .un__face" data-8b-fixed="4">
          <li className="un__face">
            <img src="https://images.unsplash.com/photo-1659729751444-dd8e40685a4f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Y2FyZGJvYXJkJTIwYm94ZXMlMjBzdGFja2VkfGVufDF8MXx8fDE3OTE0NDM2OTV8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60" alt="A neat stack of white storage boxes on a table" width="1600" height="2205" loading="lazy" />
            {" "}
            <div className="un__label">
              <h3 className="un__name m-text-3">Locker</h3>
              <p className="m-text-7">15 sq ft · 1.4 m² · 2.4 m high</p>
              <p className="un__fits m-text">Twenty boxes, two suitcases and the winter coats.</p>
              <p className="un__price m-text">From <strong>£8</strong> a week</p>
            </div>
          </li>
          <li className="un__face">
            <img src="https://images.unsplash.com/photo-1612611823244-20a40a6e734b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8YmljeWNsZSUyMGFnYWluc3QlMjB3aGl0ZSUyMHdhbGx8ZW58MXwxfHx8MTc5MTQ0MzcwMHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=360&q=60" alt="A blue city bicycle hung on a white wall" width="1600" height="2401" loading="lazy" />
            {" "}
            <div className="un__label">
              <h3 className="un__name m-text-3">Box room</h3>
              <p className="m-text-7">35 sq ft · 3.3 m² · 2.4 m high</p>
              <p className="un__fits m-text">Two bikes, a mattress and thirty boxes.</p>
              <p className="un__price m-text">From <strong>£15</strong> a week</p>
            </div>
          </li>
          <li className="un__face">
            <img src="https://images.unsplash.com/photo-1730154838368-c37b1fdebcf6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8bW92aW5nJTIwYm94ZXN8ZW58MXwwfHx8MTc5MTQ0MzY5NHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=660&q=60" alt="A bright room filled with packed boxes and house plants" width="1600" height="1060" loading="lazy" />
            {" "}
            <div className="un__label">
              <h3 className="un__name m-text-3">Spare room</h3>
              <p className="m-text-7">75 sq ft · 7 m² · 2.4 m high</p>
              <p className="un__fits m-text">A one-bed flat: sofa, bed, table and forty boxes.</p>
              <p className="un__price m-text">From <strong>£27</strong> a week</p>
            </div>
          </li>
          <li className="un__face">
            <img src="https://images.unsplash.com/photo-1591528287446-43c9c0e1075e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjJ8fG1vdmluZyUyMGJveGVzfGVufDF8MHx8fDE3OTE0NDM2OTR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=720&q=60" alt="A red-walled room packed to the window with cardboard boxes" width="1600" height="1200" loading="lazy" />
            {" "}
            <div className="un__label">
              <h3 className="un__name m-text-3">Garage</h3>
              <p className="m-text-7">150 sq ft · 14 m² · 2.4 m high</p>
              <p className="un__fits m-text">A three-bed house, or a shop's stock between seasons.</p>
              <p className="un__price m-text">From <strong>£46</strong> a week</p>
            </div>
          </li>
        </ul>
        <p className="un__foot m-text-2">Prices for a 4-week month, VAT included. Your first month is half price when you book online.</p>
      </div>
    </section>
  );
}
