import SignupForm from '@/components/ui/SignupForm';

/** contact: "Start with one hour": five photo cards in a peak, a sign-up form and drop-in, phone and email details (animation: scene:contact-skyline) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact">
      <div className="wrap">
        <h2 className="m-text-2 contact__title">Start with one hour</h2>
        <p className="m-text-7 contact__lead">Tell us where you live and when you are free. Every Monday we send the open hours near you, and you pick one or none.</p>
        <div className="contact__sky" data-8b-items=":scope > .contact__card" data-8b-fixed="5">
          <figure className="m-tab contact__card">
            <img loading="lazy" src="https://images.unsplash.com/photo-1756699280136-2fad5299c3f1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fG1hbiUyMGJsdWUlMjB3YWxsJTIwcG9ydHJhaXQlMjBzbWlsaW5nfGVufDF8MXx8fDE3OTE0NTUzNzB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=220&amp;q=60" width="4000" height="6000" alt="A smiling man in a blue robe against a blue wall" />
          </figure>
          <figure className="m-tab-2 contact__card">
            <img loading="lazy" src="https://images.unsplash.com/photo-1496774201529-c0a04e49eba6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8c21pbGluZyUyMG1hbiUyMGdyZWVuJTIwd2FsbHxlbnwxfDF8fHwxNzkxNDU1MzQwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=240&amp;q=60" width="2427" height="3263" alt="A man in a white top laughing by a green door" />
          </figure>
          <figure className="m-tab-3 contact__card">
            <img loading="lazy" src="https://images.unsplash.com/photo-1624781982928-c80ab779cb9f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8cG9ydHJhaXQlMjB5ZWxsb3clMjBiYWNrZ3JvdW5kfGVufDF8MXx8fDE3OTE0NTUyOTF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=310&amp;q=60" width="3550" height="4437" alt="A man in sunglasses stretching against a yellow wall" />
          </figure>
          <figure className="m-tab contact__card">
            <img loading="lazy" src="https://images.unsplash.com/photo-1655923104050-d515f6e9aa11?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTV8fG9sZGVyJTIwbWFuJTIwcG9ydHJhaXQlMjBjb2xvcmZ1bCUyMHdhbGx8ZW58MXwxfHx8MTc5MTQ1NTM3Mnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=220&amp;q=60" width="4000" height="6000" alt="A man with goggles on his head against an orange wall" />
          </figure>
          <figure className="m-tab-2 contact__card">
            <img loading="lazy" src="https://images.unsplash.com/photo-1628149739794-2544d11feb24?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8bWFuJTIwYmx1ZSUyMHdhbGwlMjBwb3J0cmFpdCUyMHNtaWxpbmd8ZW58MXwxfHx8MTc5MTQ1NTM3MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=220&amp;q=60" width="3448" height="4592" alt="A man in sunglasses looking aside against a blue wall" />
          </figure>
        </div>
        <div className="contact__grid">
          <SignupForm />
          <dl className="contact__details">
            <div>
              <dt className="m-text-4">Drop in</dt>
              <dd className="m-text">1 Example Street, Glasgow G1 0ZZ</dd>
              <dd className="m-text">Wednesdays, 12:00 to 14:00</dd>
            </div>
            <div>
              <dt className="m-text-4">Call</dt>
              <dd className="m-text">
                <a data-8b-placeholder="phone" className="m-link" href="tel:+441410000000">0141 000 0000</a>
              </dd>
              <dd className="m-text">Monday to Friday, 9:30 to 17:00</dd>
            </div>
            <div>
              <dt className="m-text-4">Write</dt>
              <dd className="m-text">
                <a data-8b-placeholder="email" className="m-link" href="mailto:hello@sparehour.example">hello@sparehour.example</a>
              </dd>
              <dd className="m-text">Groups: <a data-8b-placeholder="email" className="m-link" href="mailto:groups@sparehour.example">groups@sparehour.example</a></dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
