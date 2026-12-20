/** rooftops: soot panel with a grid of six captioned rooftop photos in three columns at different heights (animation: scene:drafts) */
export default function Rooftops() {
  return (
    <section id="rooftops" className="rooftops" data-8b-section="rooftops">
      <div className="m-surface-2 inset roofs__panel">
        <div className="wrap roofs__head">
          <h2 className="m-text-3 roofs__title" data-8b-motion="rise" data-8b-enter="90%">This season on the roofs of the valley</h2>
          <p className="m-text-6 roofs__lead" data-8b-motion="rise" data-8b-enter="90%">A few of the stacks we climbed between the first frost and the last fire of spring.</p>
        </div>
        <div className="wrap roofs__cols">
          <div className="roofs__col">
            <figure className="roofs__item">
              <div className="m-frame roofs__ph roofs__ph--tall">
                <img src="https://images.unsplash.com/photo-1696185808466-2bfd8fdc308b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fGJyaWNrJTIwY2hpbW5leSUyMHNtb2tlfGVufDF8MXx8fDE3OTE0NzQ1NzR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=370&amp;q=60" alt="A tall brick chimney rising above a roof against a pale sky" width="3579" height="4474" loading="lazy" />
              </div>
              <figcaption className="m-text-5 roofs__cap">Kingston · liner fitted</figcaption>
            </figure>
            <figure className="roofs__item">
              <div className="m-frame roofs__ph">
                <img src="https://images.unsplash.com/photo-1556009762-36a907690bda?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Y2hpbW5leSUyMHJvb2Z8ZW58MXwwfHx8MTc5MTQ3NDU3M3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=500&amp;q=60" alt="A red brick chimney on an orange roof against a teal sky" width="4608" height="2592" loading="lazy" />
              </div>
              <figcaption className="m-text-5 roofs__cap">Saugerties · stack repointed</figcaption>
            </figure>
          </div>
          <div className="roofs__col">
            <figure className="roofs__item">
              <div className="m-frame roofs__ph">
                <img src="https://images.unsplash.com/photo-1790757895908-e82ce11dfebe?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Y2hpbW5leSUyMHJvb2Z8ZW58MXwwfHx8MTc5MTQ3NDU3M3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=420&amp;q=60" alt="A red brick chimney stack above green tree branches" width="7952" height="5304" loading="lazy" />
              </div>
              <figcaption className="m-text-5 roofs__cap">Woodstock · yearly sweep</figcaption>
            </figure>
            <figure className="roofs__item">
              <div className="m-frame roofs__ph roofs__ph--tall">
                <img src="https://images.unsplash.com/photo-1707940521389-12d5c06ad8eb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Y2hpbW5leSUyMHJvb2Z8ZW58MXwwfHx8MTc5MTQ3NDU3M3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=700&amp;q=60" alt="A sunlit brick chimney on the ridge of a tiled roof" width="6600" height="4400" loading="lazy" />
              </div>
              <figcaption className="m-text-5 roofs__cap">Rhinebeck · crown repoured</figcaption>
            </figure>
          </div>
          <div className="roofs__col">
            <figure className="roofs__item">
              <div className="m-frame roofs__ph">
                <img src="https://images.unsplash.com/photo-1768565569971-2caac3dfc396?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHJvb2Z0b3BzJTIwY2hpbW5leXMlMjBkdXNrfGVufDF8MHx8fDE3OTE0NzQ1ODB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=420&amp;q=60" alt="A rooftop chimney looking out over water at dusk" width="6240" height="4160" loading="lazy" />
              </div>
              <figcaption className="m-text-5 roofs__cap">Catskill · cap and screen</figcaption>
            </figure>
            <figure className="roofs__item">
              <div className="m-frame roofs__ph roofs__ph--tall">
                <img src="https://images.unsplash.com/photo-1762356928383-f0c9d92929eb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8cm9vZnRvcHMlMjBjaGltbmV5cyUyMGR1c2t8ZW58MXwwfHx8MTc5MTQ3NDU4MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=700&amp;q=60" alt="Chimneys and rooftops in silhouette against a twilight sky" width="3872" height="2592" loading="lazy" />
              </div>
              <figcaption className="m-text-5 roofs__cap">Hudson · four flues in a row</figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
