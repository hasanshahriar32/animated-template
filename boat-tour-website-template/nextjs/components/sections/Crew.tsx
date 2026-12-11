/** crew: three skippers with a portrait, name, boat, a quote and their favourite stretch */
export default function Crew() {
  return (
    <section id="crew" className="crew" data-8b-section="crew">
      <h2 className="m-text-3 crew__title" data-8b-motion="lines" data-8b-split="lines">Three skippers, one rule: home before the tide turns</h2>
      <ol className="crew__list" data-8b-items=":scope > .mate">
        <li className="mate">
          <figure className="mate__photo m-photo u-drift" data-8b-motion="reveal drift" data-8b-enter="92%">
            <img src="https://images.unsplash.com/photo-1667249789780-59108690712e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8d29tYW4lMjBzYWlsb3IlMjBwb3J0cmFpdCUyMGJvYXR8ZW58MXwxfHx8MTc5MTQ2MjczMnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=200&amp;q=60" alt="Ros Pennick sitting on the bow of a blue boat by the sea" width="480" height="600" loading="lazy" />
          </figure>
          <div className="mate__name">
            <h3 className="m-text-4">Ros Pennick</h3>
            <p className="m-text-5">Skipper of Marigold since 1996</p>
          </div>
          <div className="mate__words">
            <p className="m-text">“I learned to row in this harbour before I could ride a bike. The Loop still surprises me most mornings.”</p>
            <p className="m-text-7">Her stretch: the fish quay at first light</p>
          </div>
        </li>
        <li className="mate">
          <figure className="mate__photo m-photo u-drift" data-8b-motion="reveal drift" data-8b-enter="92%">
            <img src="https://images.unsplash.com/photo-1606991641918-ba6afbb9e0df?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8d29tYW4lMjBzYWlsb3IlMjBwb3J0cmFpdCUyMGJvYXR8ZW58MXwxfHx8MTc5MTQ2MjczMnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=200&amp;q=60" alt="Jonah Reyes leaning out of a window on the side of a boat" width="480" height="600" loading="lazy" />
          </figure>
          <div className="mate__name">
            <h3 className="m-text-4">Jonah Reyes</h3>
            <p className="m-text-5">Skipper of Kittiwake since 2017</p>
          </div>
          <div className="mate__words">
            <p className="m-text">“The seals know the sound of our engine. Cut it at the right moment and they come up to look at you.”</p>
            <p className="m-text-7">His stretch: the ledges on a falling tide</p>
          </div>
        </li>
        <li className="mate">
          <figure className="mate__photo m-photo u-drift" data-8b-motion="reveal drift" data-8b-enter="92%">
            <img src="https://images.unsplash.com/photo-1713019239099-912e56d7f9cc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8ZmlzaGVybWFuJTIwcG9ydHJhaXQlMjB3ZWF0aGVyZWR8ZW58MXwxfHx8MTc5MTQ2MjczMXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=200&amp;q=60" alt="Tomas Kerrow sitting by the water in a white shirt and waistcoat" width="480" height="600" loading="lazy" />
          </figure>
          <div className="mate__name">
            <h3 className="m-text-4">Tomas Kerrow</h3>
            <p className="m-text-5">Skipper of Hesper since 1981</p>
          </div>
          <div className="mate__words">
            <p className="m-text">“Hesper is older than me and better behaved. Give her a breath of wind and she does the rest.”</p>
            <p className="m-text-7">His stretch: Tern Cove as the sun goes</p>
          </div>
        </li>
      </ol>
    </section>
  );
}
