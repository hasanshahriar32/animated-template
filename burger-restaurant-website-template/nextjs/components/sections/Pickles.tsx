/** pickles: photo of pickle jars with a price sticker beside a list of five house pickles */
export default function Pickles() {
  return (
    <section id="pickles" className="pk" data-8b-section="pickles" aria-labelledby="pickles-title">
      <div className="pk-media">
        <figure className="pk-photo" data-8b-motion="checks" data-8b-enter="85%">
          <img src="https://images.unsplash.com/photo-1627861446476-42fd9925e151?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cGlja2xlcyUyMGphcnxlbnwxfDB8fHwxNzkxNTcwNTI4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=990&q=60" alt="Four tall jars of cucumbers packed with dill and garlic on a dark green table" width="1600" height="1030" loading="lazy" />
        </figure>
        <div className="pk-sticker m-badge" data-8b-motion="stamp" data-8b-enter="82%">
          <span className="m-badge__back" aria-hidden="true" />
          <span className="m-badge__edge" aria-hidden="true" />
          <span className="m-badge__label">
            <span>Take a jar</span>
            <span>home</span>
            <span>£6</span>
          </span>
        </div>
      </div>
      <div className="pk-copy">
        <h2 id="pickles-title" className="m-text-2" data-8b-motion="slam" data-8b-enter="82%">Pickled upstairs before we open.</h2>
        <p className="m-text-3">At seven every morning Ruth fills the jars in the room above the bar. Whatever is ready by noon goes on the burgers; the rest waits its turn.</p>
        <ul className="pk-list" data-8b-items=":scope > li">
          <li>
            <h3 className="m-text-6">Dill spears</h3>
            <p className="m-text-5">Cucumber, dill, garlic and a long cold cure. The jar on every table.</p>
          </li>
          <li>
            <h3 className="m-text-6">Bread and butter chips</h3>
            <p className="m-text-5">Sweet, sour and turmeric yellow. On the Hot Hen.</p>
          </li>
          <li>
            <h3 className="m-text-6">Pink onions</h3>
            <p className="m-text-5">Red onion in hot brine, pink by lunchtime. On the Little Smash.</p>
          </li>
          <li>
            <h3 className="m-text-6">Jalapeño rings</h3>
            <p className="m-text-5">A quick cure that keeps the heat. On the Green Room.</p>
          </li>
          <li>
            <h3 className="m-text-6">Green tomato</h3>
            <p className="m-text-5">Firm and tart, the winter jar. Ask what's in it this week.</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
