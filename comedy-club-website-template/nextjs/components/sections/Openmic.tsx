import OpenmicForm from '@/components/ui/OpenmicForm';

/** openmic: open-mic sign-up: heading, three steps with numbers, a photo and a short form */
export default function Openmic() {
  return (
    <section id="openmic" data-8b-section="openmic">
      <div className="om__head">
        <h2 className="m-text-2 om__title" data-8b-motion="arrowLine">
          <span className="ln">Fresh Meat <svg className="ar ar--up" viewBox="0 0 32 42" aria-hidden="true"><path d="M16 41V3M2 17 16 3l14 14" /></svg></span>
          <span className="ln">five minutes, </span>
          <span className="ln">one mic</span>
        </h2>
        <p className="m-text-5 om__lead">Every Monday twelve people walk up to our mic for the first, second or fiftieth time. Some are on posters now. Some are accountants. Both are fine.</p>
      </div>
      <div className="om__body">
        <ol className="om__steps" data-8b-items=":scope > .om__step">
          <li className="om__step">
            <span className="m-text-4 om__num" data-8b-motion="squash" aria-hidden="true">1</span>
            <h3 className="m-text-2">Send us your name</h3>
            <p className="m-text">Fill in the form or email <a data-8b-placeholder="email" className="m-link-3" href="mailto:openmic@snort.example">openmic@snort.example</a>. No clip needed for a first spot.</p>
          </li>
          <li className="om__step">
            <span className="m-text-4 om__num" data-8b-motion="squash" aria-hidden="true">2</span>
            <h3 className="m-text-2">Get your Monday</h3>
            <p className="m-text">Usually within three weeks. You get the date, the running order and the MC’s phone number.</p>
          </li>
          <li className="om__step">
            <span className="m-text-4 om__num" data-8b-motion="squash" aria-hidden="true">3</span>
            <h3 className="m-text-2">Do five minutes</h3>
            <p className="m-text">A light at the back comes on at four and a half. When it does, say goodnight. Bring a friend; we’ll bring the rest.</p>
          </li>
        </ol>
        <figure className="m-frame om__pic">
          <img src="https://images.unsplash.com/photo-1683304554869-8a871c913096?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8c3RhbmQlMjB1cCUyMGNvbWVkaWFuJTIwbWljcm9waG9uZXxlbnwxfDF8fHwxNzkxNDU1NTAwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" alt="A lone microphone on a dark stage with a red glow behind it" width="1600" height="2400" loading="lazy" />
        </figure>
        <OpenmicForm />
      </div>
    </section>
  );
}
