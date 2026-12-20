/** opening: first screen with contact pills, headline, lead, two actions and a row of eight photos; second screen of two portraits, a promise and three facts (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" aria-labelledby="op-title">
      <div className="op-first">
        <div className="op-top">
          <div className="op-pills">
            <a data-8b-placeholder="phone" className="m-iconbtn op-call" href="tel:+441610000000" aria-label="Call Tandem">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
                <path d="M6.5 3.8l3 .4 1.3 3.6-2 1.6a11 11 0 0 0 5.8 5.8l1.6-2 3.6 1.3.4 3a2 2 0 0 1-2.2 2.2A16.5 16.5 0 0 1 4.3 6a2 2 0 0 1 2.2-2.2z" />
              </svg>
            </a>
            {" "}
            <a data-8b-placeholder="phone" className="op-pill" href="tel:+441610000000">0161 000 0000</a>
            {" "}
            <p className="op-pill op-status">
              <span>Spring term</span>
              <span className="op-dot" aria-hidden="true" />
              <strong>6 places left</strong>
            </p>
          </div>
          <p className="op-where">
            <span>Lessons in</span>
            <strong>Manchester &amp; online</strong>
          </p>
        </div>
        <div className="op-hero">
          <a className="op-new" href="#prices">
            <img src="https://images.unsplash.com/photo-1669426054288-96d3e042490b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGNvbG9yZWQlMjBwZW5jaWxzfGVufDF8Mnx8fDE3OTE0NzQyNTZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=80&amp;q=60" alt="" width="46" height="34" />
            <span>Easter revision clinics are booking</span>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h13M13 6l6 6-6 6" />
            </svg>
          </a>
          {" "}
          <h1 className="op-title m-text-2" id="op-title"><span className="op-line">One student, one tutor,</span> <span className="op-line">side <span className="op-tile" aria-hidden="true"><span className="mark"><i /><i /></span></span> by side all year.</span></h1>
          <p className="op-lead m-text-6">Tandem pairs each student with one tutor for the whole school year: GCSE, A-level, 11+ and admissions, at your kitchen table in Manchester or online.</p>
          <div className="op-actions">
            <a className="m-btn" href="#contact">
              <span className="m-btn__label">Book a free call</span>
            </a>
            {" "}
            <a className="m-link" href="#tutors">Meet the tutors</a>
          </div>
        </div>
        <div className="op-row">
          <ul className="op-track" data-8b-items="" data-8b-copies="1 children" data-8b-box="opening-track" aria-label="Moments from lessons">
            <li className="op-shot m-frame">
              <img fetchPriority="high" src="https://images.unsplash.com/photo-1782708273196-86c939d4b01c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Z2lybCUyMHJlYWRpbmclMjBib29rJTIwc2hhZG93fGVufDF8MXx8fDE3OTE0NzQxOTd8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=220&amp;h=220&amp;q=60" alt="Low sun falling in stripes across an open book" width="400" height="400" />
            </li>
            <li className="op-shot m-frame">
              <img src="https://images.unsplash.com/photo-1616089804112-f0a475d1b193?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHN0dWRlbnQlMjB3cml0aW5nJTIwZXhhbXxlbnwxfDB8fHwxNzkxNDc0MjAyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=220&amp;h=220&amp;q=60" alt="A boy working through a sheet with a pencil at a wooden desk" width="400" height="400" />
            </li>
            <li className="op-shot m-frame">
              <img src="https://images.unsplash.com/photo-1709293294555-984e66bafe36?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Y2hlbWlzdHJ5JTIwZ2xhc3N3YXJlfGVufDF8Mnx8fDE3OTE0NzQyNTV8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=220&amp;h=220&amp;q=60" alt="Amber liquid dripping from the lip of a glass beaker" width="400" height="400" />
            </li>
            <li className="op-shot m-frame">
              <img src="https://images.unsplash.com/photo-1773489753005-dba9bf8d72bf?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fHN0dWRlbnQlMjB3cml0aW5nJTIwZXhhbXxlbnwxfDB8fHwxNzkxNDc0MjAyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=220&amp;h=220&amp;q=60" alt="A student writing in chalk on a green board" width="400" height="400" />
            </li>
            <li className="op-shot m-frame">
              <img src="https://images.unsplash.com/photo-1727696707769-57eac3517bbd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fGJveSUyMHN0dWR5aW5nJTIwcG9ydHJhaXR8ZW58MXwxfHx8MTc5MTQ3NDE5OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=220&amp;h=220&amp;q=60" alt="A boy in profile looking down at his work, in black and white" width="400" height="400" />
            </li>
            <li className="op-shot m-frame">
              <img src="https://images.unsplash.com/photo-1669426054288-96d3e042490b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGNvbG9yZWQlMjBwZW5jaWxzfGVufDF8Mnx8fDE3OTE0NzQyNTZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=220&amp;h=220&amp;q=60" alt="Sharpened coloured pencils seen tip-on" width="400" height="400" />
            </li>
            <li className="op-shot m-frame">
              <img src="https://images.unsplash.com/photo-1758685848352-c527c32b2054?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTd8fHN0dWRlbnQlMjB3cml0aW5nJTIwZXhhbXxlbnwxfDB8fHwxNzkxNDc0MjAyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=220&amp;h=220&amp;q=60" alt="Two students working equations on a chalkboard" width="400" height="400" />
            </li>
            <li className="op-shot m-frame">
              <img src="https://images.unsplash.com/photo-1649252504109-686f70fa38af?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8c3R1ZGVudCUyMHdyaXRpbmclMjBleGFtfGVufDF8MHx8fDE3OTE0NzQyMDJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=220&amp;h=220&amp;q=60" alt="A hand writing on lined paper with an orange pencil" width="400" height="400" />
            </li>
          </ul>
        </div>
      </div>
      <div className="op-second">
        <div className="op-stage" data-8b-box="opstage@section">
          <div className="op-sheet" aria-hidden="true" />
          <div className="op-card m-surface-2" data-8b-box="opcard@section">
            <div className="op-pair">
              <figure className="op-half op-half--a">
                <img loading="lazy" src="https://images.unsplash.com/photo-1773394187175-e7d70aa9a8d2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8d29tYW4lMjBwb3J0cmFpdCUyMHdpbmRvdyUyMGxpZ2h0fGVufDF8MXx8fDE3OTE0NzQyNDh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=300&amp;q=60" alt="Ngozi Okafor, a chemistry tutor, standing in warm window light" width="700" height="1052" />
                <figcaption className="m-text-5">
                  <strong>Ms Okafor</strong>
                  <span>Chemistry tutor</span>
                </figcaption>
              </figure>
              <figure className="op-half op-half--b">
                <img loading="lazy" src="https://images.unsplash.com/photo-1779497055954-7ad47ee23287?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fG1hbiUyMHBvcnRyYWl0JTIwc29mdCUyMGxpZ2h0fGVufDF8MXx8fDE3OTE0NzQyNDl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=300&amp;q=60" alt="Theo, a Year 11 student, looking down in golden evening light" width="700" height="875" />
                <figcaption className="m-text-5">
                  <strong>Theo</strong>
                  <span>Year 11</span>
                </figcaption>
              </figure>
            </div>
            <h2 className="op-promise m-text-3">For fifty-five minutes a week, your child is the only student in the room.</h2>
            <ul className="op-facts" data-8b-items="">
              <li className="m-badge">Same tutor all year</li>
              <li className="m-badge">A note home after every lesson</li>
              <li className="m-badge">Pause any month</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
