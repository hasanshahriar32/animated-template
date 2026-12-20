/** visit: a pinned live-visit card (crew, five room rows with status, progress rail) beside five timed steps; the card ticks rooms off as you scroll (animation: scene:visit) */
export default function Visit() {
  return (
    <section id="visit" data-8b-section="visit">
      <div className="wrap">
        <div className="visit__head">
          <h2 className="m-text-3">Follow your clean, room by room.</h2>
          <p className="m-text-4">You don't need to be home. The app shows who is on the way, which room they are in and what is already done.</p>
        </div>
        <div className="visit__grid">
          <div className="visit__stage">
            <article className="visit__card m-surface-2" aria-label="An example visit in the Homefolk app">
              <div className="visit__band">
                <span className="m-text-6">Tuesday · 9:00 – 12:30</span>
                <span className="m-badge"><span className="visit__live" aria-hidden="true" />Live</span>
              </div>
              <div className="visit__crew">
                <span className="visit__faces">
                  <img src="https://images.unsplash.com/photo-1743807059766-9d3ca4f35b60?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8aG91c2VrZWVwZXIlMjBwb3J0cmFpdHxlbnwxfDF8fHwxNzkxNDQzOTY2fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=60&q=60" alt="" width="200" height="200" loading="lazy" />
                  <img src="https://images.unsplash.com/photo-1668434484067-7f42d511812f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8aG91c2VrZWVwZXIlMjBwb3J0cmFpdHxlbnwxfDF8fHwxNzkxNDQzOTY2fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=40&q=60" alt="" width="200" height="200" loading="lazy" />
                </span>
                {" "}
                <span className="m-text-6">Rosa and Dev, your crew</span>
              </div>
              <ul className="visit__rooms" data-8b-items="" data-8b-fixed="5">
                <li className="visit__room m-text-6" data-room="kitchen" data-state="done">
                  <span className="visit__sweep" aria-hidden="true" />
                  <span className="visit__dot" aria-hidden="true" />
                  <span className="visit__name">Kitchen</span>
                  <span className="visit__status">
                    <span data-label="waiting">Waiting</span>
                    <span data-label="cleaning">Cleaning</span>
                    <span data-label="done"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>Done</span>
                  </span>
                </li>
                <li className="visit__room m-text-6" data-room="bathroom" data-state="done">
                  <span className="visit__sweep" aria-hidden="true" />
                  <span className="visit__dot" aria-hidden="true" />
                  <span className="visit__name">Bathroom</span>
                  <span className="visit__status">
                    <span data-label="waiting">Waiting</span>
                    <span data-label="cleaning">Cleaning</span>
                    <span data-label="done"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>Done</span>
                  </span>
                </li>
                <li className="visit__room m-text-6" data-room="bedrooms" data-state="done">
                  <span className="visit__sweep" aria-hidden="true" />
                  <span className="visit__dot" aria-hidden="true" />
                  <span className="visit__name">Bedrooms</span>
                  <span className="visit__status">
                    <span data-label="waiting">Waiting</span>
                    <span data-label="cleaning">Cleaning</span>
                    <span data-label="done"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>Done</span>
                  </span>
                </li>
                <li className="visit__room m-text-6" data-room="living" data-state="done">
                  <span className="visit__sweep" aria-hidden="true" />
                  <span className="visit__dot" aria-hidden="true" />
                  <span className="visit__name">Living</span>
                  <span className="visit__status">
                    <span data-label="waiting">Waiting</span>
                    <span data-label="cleaning">Cleaning</span>
                    <span data-label="done"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>Done</span>
                  </span>
                </li>
                <li className="visit__room m-text-6" data-room="laundry" data-state="done">
                  <span className="visit__sweep" aria-hidden="true" />
                  <span className="visit__dot" aria-hidden="true" />
                  <span className="visit__name">Laundry</span>
                  <span className="visit__status">
                    <span data-label="waiting">Waiting</span>
                    <span data-label="cleaning">Cleaning</span>
                    <span data-label="done"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>Done</span>
                  </span>
                </li>
              </ul>
              <div className="visit__rail" aria-hidden="true">
                <span className="visit__fill" />
              </div>
              <p className="m-text-6 visit__note">
                <span className="visit__note-done">Signed off at 12:24 · keys back in your lock box</span>
                <span className="visit__note-live">In progress · photos arrive as each room is finished</span>
              </p>
            </article>
          </div>
          <ol className="visit__steps" data-8b-items="" data-8b-fixed="5">
            <li className="visit__step" data-done="" data-now="">
              <span className="mark visit__mark" data-8b-motion="mark" data-8b-enter="60% toggle" aria-hidden="true" hidden />
              {" "}
              <p className="visit__step-meta m-text-6"><span className="m-badge">8:52</span>On your street</p>
              <h3 className="m-text-5">You know who's coming before they knock.</h3>
              <p className="m-text">The app sends their names and photos when they set off. Most visits start within ten minutes of the booked time, and if traffic says otherwise, you hear it from Rosa, not a robot.</p>
            </li>
            <li className="visit__step" data-done="" data-now="kitchen">
              <span className="mark visit__mark" data-8b-motion="mark" data-8b-enter="60% toggle" aria-hidden="true" hidden />
              {" "}
              <p className="visit__step-meta m-text-6"><span className="m-badge" data-room="kitchen">Kitchen</span>First, the heaviest room</p>
              <h3 className="m-text-5">We start where the grease is.</h3>
              <p className="m-text">Orange cloths come out, the hob gets degreased, fronts and handles are wiped and the fridge shelves are cleared, washed and put back in order.</p>
            </li>
            <li className="visit__step" data-done="kitchen" data-now="bathroom">
              <span className="mark visit__mark" data-8b-motion="mark" data-8b-enter="60% toggle" aria-hidden="true" hidden />
              {" "}
              <p className="visit__step-meta m-text-6"><span className="m-badge" data-room="bathroom">Bathroom</span>Wet rooms next</p>
              <h3 className="m-text-5">Blue cloths, steam and a squeegee.</h3>
              <p className="m-text">Limescale comes off the taps and glass, grout gets steamed, and the towels come back folded in thirds on a dry rail.</p>
            </li>
            <li className="visit__step" data-done="kitchen bathroom" data-now="bedrooms living">
              <span className="mark visit__mark" data-8b-motion="mark" data-8b-enter="60% toggle" aria-hidden="true" hidden />
              {" "}
              <p className="visit__step-meta m-text-6"><span className="m-badge" data-room="bedrooms">Bedrooms + living</span>Top down, towards the door</p>
              <h3 className="m-text-5">Dust first, beds made, floors last.</h3>
              <p className="m-text">Ledges and frames are dusted before anything touches the floor, beds get fresh linen, and we vacuum and mop our way out of each room.</p>
            </li>
            <li className="visit__step" data-done="kitchen bathroom bedrooms living laundry" data-now="">
              <span className="mark visit__mark" data-8b-motion="mark" data-8b-enter="60% toggle" aria-hidden="true" hidden />
              {" "}
              <p className="visit__step-meta m-text-6"><span className="m-badge" data-room="laundry">Laundry</span>Then the walk-through</p>
              <h3 className="m-text-5">Every room photographed, then signed off.</h3>
              <p className="m-text">Before we leave, each room gets a photo in the app. Sign it off from wherever you are, or tap the room that needs another look and we fix it before the van moves.</p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
