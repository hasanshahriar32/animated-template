/** kitchen: the week's lunch menu: five bowls that roll onto a butter-yellow slab (animation: scene:kitchen) */
export default function Kitchen() {
  return (
    <section id="kitchen" data-8b-section="kitchen" aria-labelledby="kitchen-title">
      <div className="l-wrap kt-slab m-surface-5">
        <div className="kt-head">
          <div className="l-head">
            <h2 id="kitchen-title" className="m-text-3">Cooked here, this morning</h2>
            <p className="m-text-6">Rosa cooks every lunch from scratch in our own kitchen, vegetables first, and plans every diet and allergy with you. This is the menu for the week of 12 October.</p>
          </div>
          <p className="m-badge-2">Nut-free kitchen</p>
        </div>
        <ol className="kt-week" data-8b-items=":scope > .kt-day" data-8b-fixed="5">
          <li className="kt-day m-surface">
            <div className="m-frame kt-bowl">
              <img src="https://images.unsplash.com/photo-1625535608282-8f181a38f9e7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8c291cCUyMGJvd2wlMjBvdmVyaGVhZHxlbnwxfDJ8fHwxNzkxNDU0NDA2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=220&amp;q=60" alt="A white bowl of clear vegetable broth" width="4160" height="4160" loading="lazy" />
            </div>
            <p className="m-text-7">Monday</p>
            <h3 className="m-text-4">Chicken and vegetable broth</h3>
            <p className="m-text-5">Pudding: apple slices and yoghurt</p>
          </li>
          <li className="kt-day m-surface">
            <div className="m-frame kt-bowl">
              <img src="https://images.unsplash.com/photo-1610452229974-74c9283a3873?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8c291cCUyMGJvd2wlMjBvdmVyaGVhZHxlbnwxfDJ8fHwxNzkxNDU0NDA2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=240&amp;q=60" alt="A bowl of beef and root vegetable stew" width="3833" height="3833" loading="lazy" />
            </div>
            <p className="m-text-7">Tuesday</p>
            <h3 className="m-text-4">Beef and root vegetable stew</h3>
            <p className="m-text-5">Pudding: rice pudding</p>
          </li>
          <li className="kt-day m-surface">
            <div className="m-frame kt-bowl">
              <img src="https://images.unsplash.com/photo-1645939976619-adbd86ccdf47?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8cG9ycmlkZ2UlMjBib3dsJTIwYmVycmllcyUyMG92ZXJoZWFkfGVufDF8Mnx8fDE3OTE0NTQ0MDV8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=180&amp;q=60" alt="A bowl of yoghurt with oats and raspberries" width="3024" height="3307" loading="lazy" />
            </div>
            <p className="m-text-7">Wednesday</p>
            <h3 className="m-text-4">Fish pie with peas</h3>
            <p className="m-text-5">Pudding: yoghurt, oats and raspberries</p>
          </li>
          <li className="kt-day m-surface">
            <div className="m-frame kt-bowl">
              <img src="https://images.unsplash.com/photo-1562166453-964fd947f2a4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8cG9ycmlkZ2UlMjBib3dsJTIwYmVycmllcyUyMG92ZXJoZWFkfGVufDF8Mnx8fDE3OTE0NTQ0MDV8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=240&amp;q=60" alt="A wooden bowl of sliced fruit and berries" width="3456" height="3456" loading="lazy" />
            </div>
            <p className="m-text-7">Thursday</p>
            <h3 className="m-text-4">Chickpea and spinach curry</h3>
            <p className="m-text-5">Pudding: a rainbow fruit bowl</p>
          </li>
          <li className="kt-day m-surface">
            <div className="m-frame kt-bowl">
              <img src="https://images.unsplash.com/photo-1541598060305-1a7438a7f937?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8cG9ycmlkZ2UlMjBib3dsJTIwYmVycmllcyUyMG92ZXJoZWFkfGVufDF8Mnx8fDE3OTE0NTQ0MDV8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=210&amp;q=60" alt="A white bowl of raspberries and blueberries" width="3360" height="3360" loading="lazy" />
            </div>
            <p className="m-text-7">Friday</p>
            <h3 className="m-text-4">Tomato pasta with hidden veg</h3>
            <p className="m-text-5">Pudding: berries and cream</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
