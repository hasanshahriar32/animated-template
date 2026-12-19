/** buildbook: a photo wall of twelve pictures that pulls back from one full-screen photo to the whole sheet (animation: scene:buildbook) */
export default function Buildbook() {
  return (
    <section id="buildbook" data-8b-section="buildbook">
      <div className="bb__head">
        <h2 className="bb__title m-text-3" data-8b-motion="ink">Every car leaves with its book</h2>
        <p className="bb__intro m-text-5" data-8b-motion="rise">Around 2,400 photographs, every invoice, paint code and part number, bound and handed over with the keys. The next owner will know exactly what was done, and by whom.</p>
      </div>
      <div className="bb__track">
        <div className="bb__stage" data-8b-box="buildbook-stage@section">
          <div className="bb__sheet" data-8b-items="" data-8b-box="buildbook-sheet@section">
            <figure className="bb__ph">
              <img src="https://images.unsplash.com/photo-1549380429-defe8c75e9e1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHNhbmRpbmclMjBjYXIlMjBib2R5JTIwcHJpbWVyfGVufDF8MHx8fDE3OTE1NTY4Mjl8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=370&q=60" alt="Rust breaking through blue paint on a door skin" width="5616" height="3744" loading="lazy" />
            </figure>
            <figure className="bb__ph">
              <img src="https://images.unsplash.com/photo-1698382318239-2b134ca8fa4c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8bWVjaGFuaWMlMjBwb3J0cmFpdCUyMHdvcmtzaG9wfGVufDF8MXx8fDE3OTE0NjY2Mzh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=230&q=60" alt="Spanners hanging in order on the workshop rack" width="4160" height="6240" loading="lazy" />
            </figure>
            <figure className="bb__ph">
              <img src="https://images.unsplash.com/photo-1753838939619-0d3db4f3bddb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8Y2FyJTIwbGVhdGhlciUyMHVwaG9sc3RlcnklMjBzdGl0Y2hpbmd8ZW58MXwwfHx8MTc5MTU1Njc3NHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=330&q=60" alt="Door card in black leather with pale stitching" width="6000" height="4518" loading="lazy" />
            </figure>
            <figure className="bb__ph bb__ph--lead" data-8b-box="buildbook-lead@section">
              <img src="https://images.unsplash.com/photo-1565105158989-36e27c7469e6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8dmludGFnZSUyMGNhciUyMGRhc2hib2FyZCUyMGdhdWdlc3xlbnwxfDB8fHwxNzkxNTU2ODI0fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=750&q=60" alt="Speedometer face of a classic car, close up" width="5087" height="3391" loading="lazy" />
            </figure>
            <figure className="bb__ph">
              <img src="https://images.unsplash.com/photo-1777213001814-3fb7036696dd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y2FyJTIwYm9keSUyMHNoZWxsJTIwYmFyZSUyMG1ldGFsJTIwcmVzdG9yYXRpb258ZW58MXwxfHx8MTc5MTU1Njc2NXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=230&q=60" alt="Fuel filler cap set into cream and orange paint" width="3888" height="5184" loading="lazy" />
            </figure>
            <figure className="bb__ph">
              <img src="https://images.unsplash.com/photo-1765211002310-cdfd9ea5852b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8dmludGFnZSUyMGNhciUyMGVtYmxlbSUyMGJhZGdlfGVufDF8MHx8fDE3OTE1NTY4MzJ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=370&q=60" alt="Chrome badge on a dark wing" width="6000" height="4000" loading="lazy" />
            </figure>
            <figure className="bb__ph">
              <img src="https://images.unsplash.com/photo-1765211002533-abda20c22651?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8Y2xhc3NpYyUyMGNhciUyMGVuZ2luZSUyMGJheXxlbnwxfDB8fHwxNzkxNTU2NzcyfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=370&q=60" alt="V8 engine with its original badge" width="6000" height="4000" loading="lazy" />
            </figure>
            <figure className="bb__ph">
              <img src="https://images.unsplash.com/photo-1741779418805-e47ba14ddcbd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fHNhbmRpbmclMjBjYXIlMjBib2R5JTIwcHJpbWVyfGVufDF8MHx8fDE3OTE1NTY4Mjl8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=440&q=60" alt="Gloved hands checking the panel gaps on a red car" width="7305" height="4109" loading="lazy" />
            </figure>
            <figure className="bb__ph">
              <img src="https://images.unsplash.com/photo-1675060678837-191b7d1aa4e5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGNhciUyMGJvZHklMjBzaGVsbCUyMGJhcmUlMjBtZXRhbCUyMHJlc3RvcmF0aW9ufGVufDF8MXx8fDE3OTE1NTY3NjV8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=230&q=60" alt="Tail lamp and chrome bumper corner" width="2321" height="3500" loading="lazy" />
            </figure>
            <figure className="bb__ph">
              <img src="https://images.unsplash.com/photo-1790114816329-bace2d91a6f4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8cnVzdHklMjBjYXIlMjBib2R5JTIwcGFuZWx8ZW58MXwwfHx8MTc5MTU1NjgyN3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=370&q=60" alt="Rusted wing and wheel found in long grass" width="3984" height="2656" loading="lazy" />
            </figure>
            <figure className="bb__ph">
              <img src="https://images.unsplash.com/photo-1550838689-b6b84faebf4d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Y2FyJTIwYm9keSUyMHNoZWxsJTIwYmFyZSUyMG1ldGFsJTIwcmVzdG9yYXRpb258ZW58MXwxfHx8MTc5MTU1Njc2NXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=230&q=60" alt="Silver door and handle in raking light" width="3840" height="5760" loading="lazy" />
            </figure>
            <figure className="bb__ph">
              <img src="https://images.unsplash.com/photo-1484257133310-4ebafcb43f04?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fGNsYXNzaWMlMjBjYXIlMjByZXN0b3JhdGlvbiUyMHdvcmtzaG9wfGVufDF8MHx8fDE3OTE1NTY3Njd8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=370&q=60" alt="Silver saloon with its bonnet open for inspection" width="2500" height="1667" loading="lazy" />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
