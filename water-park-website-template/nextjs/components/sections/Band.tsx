/** wristband: black section: heading and text above one long orange strap holding six perks and three photos that travels sideways while the stage is held (animation: scene:band) */
export default function Band() {
  return (
    <section id="band" data-8b-section="wristband">
      <div className="band__run">
        <div className="band__stage">
          <div className="band__intro wrap">
            <h2 className="m-text-3" data-8b-motion="surface" data-8b-enter="90%">One band. Every slide, all season.</h2>
            <p className="m-text band__text" data-8b-motion="surface" data-8b-enter="90%">The season wristband is a membership you wear. Tap it at the gate, on a locker and at the café till, from the first weekend of March to the last of October.</p>
          </div>
          <div className="band__strap">
            <ul className="band__track" data-8b-items=":scope > li">
              <li className="band__perk">
                <h3 className="m-text-2 band__title">Every slide, every day</h3>
                <p className="m-text">The Kraken at ten, the lazy river at four, the Kraken again at five to close.</p>
              </li>
              <li className="band__photo">
                <img src="https://images.unsplash.com/photo-1706843540963-ae52d784de62?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8d2F0ZXIlMjBzbGlkZXxlbnwxfDB8fHwxNzkxNDcxNTE2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=860&amp;q=60" alt="A grinning boy in goggles shooting out of an orange tube slide" width="1600" height="1067" loading="lazy" />
              </li>
              <li className="band__perk">
                <h3 className="m-text-2 band__title">First in</h3>
                <p className="m-text">Band holders get the tower to themselves for the half hour before the gates open.</p>
              </li>
              <li className="band__perk">
                <h3 className="m-text-2 band__title">Locker on us</h3>
                <p className="m-text">Tap any free locker and it is yours until you tap it again.</p>
              </li>
              <li className="band__photo">
                <img src="https://images.unsplash.com/photo-1790699593513-c3aacec2b8a2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHdhdGVyJTIwcGFyayUyMHNsaWRlJTIwdHViZXxlbnwxfDB8fHwxNzkxNDcxNTE3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=860&amp;q=60" alt="Two riders in a yellow ring coming down a red and white slide into the pool" width="1600" height="1067" loading="lazy" />
              </li>
              <li className="band__perk">
                <h3 className="m-text-2 band__title">Plus-one Tuesdays</h3>
                <p className="m-text">Bring a friend every Tuesday in term time. They swim free; you look generous.</p>
              </li>
              <li className="band__perk">
                <h3 className="m-text-2 band__title">Chips on the wrist</h3>
                <p className="m-text">Pay at the café with a tap and settle up at the gate on the way out.</p>
              </li>
              <li className="band__photo">
                <img src="https://images.unsplash.com/photo-1790699592497-0cefe74cc31d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fHdhdGVyJTIwcGFyayUyMHNsaWRlJTIwdHViZXxlbnwxfDB8fHwxNzkxNDcxNTE3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=860&amp;q=60" alt="Swimmers in life vests floating on white and yellow rings in a wide blue pool" width="1600" height="1067" loading="lazy" />
              </li>
              <li className="band__perk">
                <h3 className="m-text-2 band__title">Pause any time</h3>
                <p className="m-text">Broken arm, new baby, exams: freeze the band for up to eight weeks a season.</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
