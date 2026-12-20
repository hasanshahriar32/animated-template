/** origins: six farm bars as a list of names on the left and a sticky deck of six photo cards on the right (demo: Tumaco, Sambirano, Piura, Kilombero, Tabasco, Toledo) (animation: scene:origins) */
export default function Origins() {
  return (
    <section id="origins" data-8b-section="origins">
      <div className="or__top">
        <h2 className="m-text-2">Six farms, six bars</h2>
        <p className="or__intro m-text-5">Every bar carries one farm's name and nothing else. We visit each farm, pay for the beans before harvest and roast each origin to its own profile.</p>
      </div>
      <div className="or__body">
        <ol className="or__list" data-8b-items="">
          <li className="or__item">
            <h3 className="or__name m-text-2">Tumaco</h3>
            <p className="or__place m-text-6">Nariño, Colombia · 70%</p>
            <p className="or__notes m-text-5">Red fruit, tobacco leaf and a long dry finish. Grown by eleven families on the river delta, who ferment in cedar boxes.</p>
            {" "}
            <span className="mark origins-mark-1" data-8b-motion="mark" data-8b-enter="62% toggle" style={{ top: "0%" }} aria-hidden="true" hidden />
            <span className="mark origins-mark-2" data-8b-motion="mark" data-8b-enter="62% toggle" style={{ top: "100%" }} aria-hidden="true" hidden />
          </li>
          <li className="or__item">
            <h3 className="or__name m-text-2">Sambirano</h3>
            <p className="or__place m-text-6">Madagascar · 72%</p>
            <p className="or__notes m-text-5">Raspberry and lime, bright as a sour sweet. The valley's red soil does most of the work, so we roast it lightest of all.</p>
            {" "}
            <span className="mark origins-mark-3" data-8b-motion="mark" data-8b-enter="62% toggle" style={{ top: "0%" }} aria-hidden="true" hidden />
            <span className="mark origins-mark-4" data-8b-motion="mark" data-8b-enter="62% toggle" style={{ top: "100%" }} aria-hidden="true" hidden />
          </li>
          <li className="or__item">
            <h3 className="or__name m-text-2">Piura</h3>
            <p className="or__place m-text-6">Peru · 68%</p>
            <p className="or__notes m-text-5">White-bean cacao: honey, melon and almost no bitterness, which is why it gets the least sugar of the six.</p>
            {" "}
            <span className="mark origins-mark-5" data-8b-motion="mark" data-8b-enter="62% toggle" style={{ top: "0%" }} aria-hidden="true" hidden />
            <span className="mark origins-mark-6" data-8b-motion="mark" data-8b-enter="62% toggle" style={{ top: "100%" }} aria-hidden="true" hidden />
          </li>
          <li className="or__item">
            <h3 className="or__name m-text-2">Kilombero</h3>
            <p className="or__place m-text-6">Tanzania · 74%</p>
            <p className="or__notes m-text-5">Brown sugar, plum and a trace of smoke from the drying racks. The bar we eat most at the bench.</p>
            {" "}
            <span className="mark origins-mark-7" data-8b-motion="mark" data-8b-enter="62% toggle" style={{ top: "0%" }} aria-hidden="true" hidden />
            <span className="mark origins-mark-8" data-8b-motion="mark" data-8b-enter="62% toggle" style={{ top: "100%" }} aria-hidden="true" hidden />
          </li>
          <li className="or__item">
            <h3 className="or__name m-text-2">Tabasco</h3>
            <p className="or__place m-text-6">Mexico · 65%</p>
            <p className="or__notes m-text-5">Almond and cinnamon, stone-ground and left a little grainy, the way it is drunk where it grows.</p>
            {" "}
            <span className="mark origins-mark-9" data-8b-motion="mark" data-8b-enter="62% toggle" style={{ top: "0%" }} aria-hidden="true" hidden />
            <span className="mark origins-mark-10" data-8b-motion="mark" data-8b-enter="62% toggle" style={{ top: "100%" }} aria-hidden="true" hidden />
          </li>
          <li className="or__item">
            <h3 className="or__name m-text-2">Toledo</h3>
            <p className="or__place m-text-6">Belize · 70%</p>
            <p className="or__notes m-text-5">Banana, molasses and a soft finish, bought through a co-operative of Maya growers since our first year.</p>
            {" "}
            <span className="mark origins-mark-11" data-8b-motion="mark" data-8b-enter="62% toggle" style={{ top: "0%" }} aria-hidden="true" hidden />
            <span className="mark origins-mark-12" data-8b-motion="mark" data-8b-enter="62% toggle" style={{ top: "100%" }} aria-hidden="true" hidden />
          </li>
        </ol>
        <div className="or__stage">
          <div className="or__deck" data-8b-items="" data-8b-fixed="6">
            <figure className="or__card">
              <img src="https://images.unsplash.com/photo-1743252878695-367d69dc87a8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Y2FjYW98ZW58MXwwfHx8MTc5MTQ2MjgxNnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=720&amp;q=60" width="6000" height="4000" alt="Red cacao pods hanging from a branch" loading="lazy" />
            </figure>
            <figure className="or__card">
              <img src="https://images.unsplash.com/photo-1583366505390-6770035a9dd0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8Y2FjYW98ZW58MXwwfHx8MTc5MTQ2MjgxNnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=710&amp;q=60" width="6000" height="4000" alt="Ripe cacao pods on a dark wooden board" loading="lazy" />
            </figure>
            <figure className="or__card">
              <img src="https://images.unsplash.com/photo-1545567725-ab9b17093edc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Y2FjYW98ZW58MXwwfHx8MTc5MTQ2MjgxNnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=660&amp;q=60" width="5616" height="3744" alt="An opened cacao pod showing its white pulp" loading="lazy" />
            </figure>
            <figure className="or__card">
              <img src="https://images.unsplash.com/photo-1730766450751-070098b86214?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Y2FjYW98ZW58MXwwfHx8MTc5MTQ2MjgxNnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=760&amp;q=60" width="3984" height="2656" alt="Orange and yellow cacao pods heaped together" loading="lazy" />
            </figure>
            <figure className="or__card">
              <img src="https://images.unsplash.com/photo-1543840312-56c8bf2c350d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Y2FjYW98ZW58MXwwfHx8MTc5MTQ2MjgxNnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=800&amp;q=60" width="5677" height="3677" alt="A crate of red, green and yellow cacao pods" loading="lazy" />
            </figure>
            <figure className="or__card">
              <img src="https://images.unsplash.com/photo-1667900598245-6620cea1c04c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Y2FjYW98ZW58MXwwfHx8MTc5MTQ2MjgxNnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=590&amp;q=60" width="4032" height="3024" alt="A yellow cacao pod on the tree" loading="lazy" />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
