/** stage: dark section: a sticky tall photo beside a heading, a paragraph and the week's seven nights with times */
export default function Stage() {
  return (
    <section id="stage" data-8b-section="stage">
      <figure className="st-photo" data-8b-motion="level" data-8b-enter="86%">
        <img src="https://images.unsplash.com/photo-1649772308558-db37c0dfae7e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8bWljcm9waG9uZSUyMHN0YWdlJTIwc3BvdGxpZ2h0fGVufDF8MXx8fDE3OTE0Njc1NTh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" alt="A lone microphone stand in a white spotlight on a dark stage" width="1200" height="1600" loading="lazy" />
      </figure>
      <div className="st-body">
        <h2 className="m-text-3" data-8b-motion="sing" data-8b-split="words" data-sing-from="color-4">The main stage</h2>
        <p className="m-text-5">Not ready for an audience? Book a room. Ready? Write your song on a slip at the bar and wait for your name. Seven nights, seven moods, and a live band on Thursdays.</p>
        <ul className="st-week" data-8b-items="" data-8b-fixed="7">
          <li className="st-night">
            <span className="m-text-4 st-day">Monday</span>
            <span className="m-text-6 st-name">Duets</span>
            <span className="m-text-4 st-time">8pm</span>
          </li>
          <li className="st-night">
            <span className="m-text-4 st-day">Tuesday</span>
            <span className="m-text-6 st-name">Musicals</span>
            <span className="m-text-4 st-time">8pm</span>
          </li>
          <li className="st-night">
            <span className="m-text-4 st-day">Wednesday</span>
            <span className="m-text-6 st-name">Unplugged</span>
            <span className="m-text-4 st-time">8pm</span>
          </li>
          <li className="st-night">
            <span className="m-text-4 st-day">Thursday</span>
            <span className="m-text-6 st-name">Live band karaoke</span>
            <span className="m-text-4 st-time">9pm</span>
          </li>
          <li className="st-night">
            <span className="m-text-4 st-day">Friday</span>
            <span className="m-text-6 st-name">Power ballads</span>
            <span className="m-text-4 st-time">9pm</span>
          </li>
          <li className="st-night">
            <span className="m-text-4 st-day">Saturday</span>
            <span className="m-text-6 st-name">Requests till three</span>
            <span className="m-text-4 st-time">9pm</span>
          </li>
          <li className="st-night">
            <span className="m-text-4 st-day">Sunday</span>
            <span className="m-text-6 st-name">Soul Sunday</span>
            <span className="m-text-4 st-time">4pm</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
