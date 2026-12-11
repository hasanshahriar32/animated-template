import type { CSSProperties } from 'react';

/** masons: seven masons as rows with a drawn mark, name, role and a line (demo: Tom Hearn, Ellie Pratt, Dan Okafor, Martha Vowles, Sam Beddoe, Ruth Allard, Josh Tanner) */
export default function Masons() {
  return (
    <section id="masons" data-8b-section="masons" aria-labelledby="masons-title">
      <div className="ms-grid l-wrap">
        <div className="ms-head">
          <h2 className="m-text-2" id="masons-title" data-8b-motion="lines" data-8b-split="lines">Seven masons, seven marks</h2>
          <p className="m-text-5">A banker mark is a mason's signature, cut where nobody will see it until the building is taken down. Ours are below.</p>
        </div>
        <ol className="ms-list" data-8b-items=":scope > li">
          <li className="ms-row">
            <svg className="m-mark" viewBox="0 0 48 48" aria-hidden="true" data-8b-motion="cut" style={{ '--cut-length': "109.43023681640625px" } as CSSProperties}>
              <path d="M24 6V42M8 15L40 33M40 15L8 33" />
            </svg>
            {" "}
            <div>
              <h3 className="m-text-3">Tom Hearn</h3>
              <p className="m-text-4">Banker mason · founded the yard</p>
            </div>
            <p className="m-text">Draws every template and still cuts the hardest mouldings himself.</p>
          </li>
          <li className="ms-row">
            <svg className="m-mark" viewBox="0 0 48 48" aria-hidden="true" data-8b-motion="cut" style={{ '--cut-length': "90.60990905761719px" } as CSSProperties}>
              <path d="M10 38L24 10L38 38M24 10V38" />
            </svg>
            {" "}
            <div>
              <h3 className="m-text-3">Ellie Pratt</h3>
              <p className="m-text-4">Letter cutter</p>
            </div>
            <p className="m-text">Memorials, house names and the long inscriptions nobody else will take on.</p>
          </li>
          <li className="ms-row">
            <svg className="m-mark" viewBox="0 0 48 48" aria-hidden="true" data-8b-motion="cut" style={{ '--cut-length': "84px" } as CSSProperties}>
              <path d="M12 12H36V36M12 12V36H24" />
            </svg>
            {" "}
            <div>
              <h3 className="m-text-3">Dan Okafor</h3>
              <p className="m-text-4">Fixer mason</p>
            </div>
            <p className="m-text">Sets what the banker makes, and runs the scaffold crews on site.</p>
          </li>
          <li className="ms-row">
            <svg className="m-mark" viewBox="0 0 48 48" aria-hidden="true" data-8b-motion="cut" style={{ '--cut-length': "95.59797668457031px" } as CSSProperties}>
              <path d="M10 38V10L24 24L38 10V38" />
            </svg>
            {" "}
            <div>
              <h3 className="m-text-3">Martha Vowles</h3>
              <p className="m-text-4">Carver</p>
            </div>
            <p className="m-text">Corbels, finials and the odd gargoyle, copied from what the weather left.</p>
          </li>
          <li className="ms-row">
            <svg className="m-mark" viewBox="0 0 48 48" aria-hidden="true" data-8b-motion="cut" style={{ '--cut-length': "137.82337951660156px" } as CSSProperties}>
              <path d="M24 6L42 24L24 42L6 24ZM24 6V42" />
            </svg>
            {" "}
            <div>
              <h3 className="m-text-3">Sam Beddoe</h3>
              <p className="m-text-4">Banker mason</p>
            </div>
            <p className="m-text">Ashlar, steps and window surrounds for new houses and extensions.</p>
          </li>
          <li className="ms-row">
            <svg className="m-mark" viewBox="0 0 48 48" aria-hidden="true" data-8b-motion="cut" style={{ '--cut-length': "80px" } as CSSProperties}>
              <path d="M8 12H40M24 12V40M14 40H34" />
            </svg>
            {" "}
            <div>
              <h3 className="m-text-3">Ruth Allard</h3>
              <p className="m-text-4">Conservation mason</p>
            </div>
            <p className="m-text">Lime mortars, surveys and the paperwork that listed buildings need.</p>
          </li>
          <li className="ms-row">
            <svg className="m-mark" viewBox="0 0 48 48" aria-hidden="true" data-8b-motion="cut" style={{ '--cut-length': "100.35202026367188px" } as CSSProperties}>
              <path d="M8 40H40M12 40L24 8L36 40" />
            </svg>
            {" "}
            <div>
              <h3 className="m-text-3">Josh Tanner</h3>
              <p className="m-text-4">Apprentice, third year</p>
            </div>
            <p className="m-text">Cutting his first mouldings, and his mark is already on two churches.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
