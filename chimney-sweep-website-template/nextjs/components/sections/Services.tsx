/** services: soot panel listing six services as rows, each with a name, a line and a small photo, with a See prices button (animation: scene:sweep) */
export default function Services() {
  return (
    <section id="services" className="services" data-8b-section="services">
      <div className="m-surface-2 inset services__panel">
        <div className="wrap services__head">
          <h2 className="m-text-3 services__title" data-8b-motion="rise" data-8b-enter="90%">What we sweep, line and mend</h2>
          <p className="m-text-6 services__lead" data-8b-motion="rise" data-8b-enter="90%">Six jobs, one crew. Most visits are a sweep and a report; the rest is whatever the camera finds up the flue.</p>
        </div>
        <ol className="wrap services__list" data-8b-items="" data-8b-box="services-list">
          <li className="services__row">
            <h3 className="m-text-4 services__name">Chimney sweeping</h3>
            <p className="m-text services__text">Brushed from hearth to cap with rotary rods, vacuumed under negative pressure and finished with a written report.</p>
            <figure className="m-frame services__ph">
              <img src="https://images.unsplash.com/photo-1649061740049-6061b6606710?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cm9vZnRvcHMlMjBjaGltbmV5cyUyMGR1c2t8ZW58MXwwfHx8MTc5MTQ3NDU4MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=260&amp;q=60" alt="A dark chimney stack against a pale sky with a thread of smoke rising from it" width="6000" height="4000" loading="lazy" />
            </figure>
          </li>
          <li className="services__row">
            <h3 className="m-text-4 services__name">Stoves and inserts</h3>
            <p className="m-text services__text">Wood and pellet stoves stripped down, baffles and flue collars cleaned, door gaskets and glass checked before the first cold night.</p>
            <figure className="m-frame services__ph">
              <img src="https://images.unsplash.com/photo-1780277521170-6f7b723cfb8d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHdvb2QlMjBidXJuaW5nJTIwc3RvdmV8ZW58MXwwfHx8MTc5MTQ3NDU3OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=260&amp;q=60" alt="A black cast-iron stove standing in a wood-panelled corner beside a coal bucket" width="6016" height="4016" loading="lazy" />
            </figure>
          </li>
          <li className="services__row">
            <h3 className="m-text-4 services__name">Flue liners</h3>
            <p className="m-text services__text">Cracked clay tiles relined in stainless steel, sized to the appliance it serves and warranted for as long as you own the house.</p>
            <figure className="m-frame services__ph">
              <img src="https://images.unsplash.com/photo-1551906992-e2ce8f1e6b13?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fGNoaW1uZXklMjBzd2VlcHxlbnwxfDB8fHwxNzkxNDc0NTcyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=260&amp;q=60" alt="A steel flue pipe rising from the top of a stone chimney under a white sky" width="4592" height="3448" loading="lazy" />
            </figure>
          </li>
          <li className="services__row">
            <h3 className="m-text-4 services__name">Caps and crowns</h3>
            <p className="m-text services__text">Rain caps, spark screens and poured crowns that keep water, embers and squirrels where they belong.</p>
            <figure className="m-frame services__ph">
              <img src="https://images.unsplash.com/photo-1742466997231-5056adc35ec0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fGNoaW1uZXklMjBzd2VlcHxlbnwxfDB8fHwxNzkxNDc0NTcyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=260&amp;q=60" alt="A row of black chimney caps on a roof against a bright sky" width="3936" height="2624" loading="lazy" />
            </figure>
          </li>
          <li className="services__row">
            <h3 className="m-text-4 services__name">Masonry repair</h3>
            <p className="m-text services__text">Repointed joints, rebuilt pots and new flashing where the stack meets the roof, before a winter of frost gets into the brick.</p>
            <figure className="m-frame services__ph">
              <img src="https://images.unsplash.com/photo-1596614135752-a82a07da8fd9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8YnJpY2slMjBjaGltbmV5JTIwc21va2V8ZW58MXwxfHx8MTc5MTQ3NDU3NHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=260&amp;q=60" alt="The crumbling top of a brick chimney with a broken clay pot against a blue sky" width="3672" height="4896" loading="lazy" />
            </figure>
          </li>
          <li className="services__row">
            <h3 className="m-text-4 services__name">Smoke and draft problems</h3>
            <p className="m-text services__text">A fire that sulks or smokes into the room has a cause we can measure: a cold flue, a short stack, a house that is too tight. Then we fix it.</p>
            <figure className="m-frame services__ph">
              <img src="https://images.unsplash.com/photo-1767731415425-178001bad7d1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fGNoaW1uZXklMjBzd2VlcHxlbnwxfDB8fHwxNzkxNDc0NTcyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=260&amp;q=60" alt="Smoke drifting from a rustic chimney on an old brick building" width="5849" height="3899" loading="lazy" />
            </figure>
          </li>
        </ol>
        <div className="wrap services__foot">
          <a className="m-btn" href="#report">
            <span className="m-btn__label">See prices</span>
          </a>
        </div>
      </div>
    </section>
  );
}
