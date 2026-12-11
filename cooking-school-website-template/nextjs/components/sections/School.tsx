/** school: the school's history in a large paragraph, with a photo and a note about the archive */
export default function School() {
  return (
    <section id="school" data-8b-section="school">
      <div className="school__lead hang wrap">
        <h2 className="hang__label m-label">Since 1924</h2>
        <p className="hang__text m-text-2" data-8b-motion="rise" data-8b-enter="90%">Agnes Grist opened a school of plain cookery on Exchange Street in the spring of 1924, teaching the young cooks of Dundee to make a loaf, a stock and a pudding without waste. A hundred years on, the house is the same and so is the idea: small classes, real kitchens and teachers who still cook for a living.</p>
      </div>
      <div className="school__aside wrap">
        <figure className="school__photo" data-8b-motion="rise" data-8b-enter="90%">
          <img className="school__img" src="https://images.unsplash.com/photo-1708461859599-48b7c35996ed?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Y29va2luZyUyMHNjaG9vbCUyMHN0dWRlbnRzfGVufDF8MHx8fDE3OTE1NTI5MjF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" width="900" height="670" alt="A class of young women in aprons and caps around a kitchen table, early twentieth century" loading="lazy" />
        </figure>
        <div className="school__note">
          <p className="m-label">The recipe archive</p>
          <p className="m-text-3">Agnes's handwritten notebooks, class lists and menus are kept upstairs, from the first term onwards. We still teach from them, and anyone who books a class may ask to see them.</p>
          <div className="school__links">
            <a className="m-btn-2" href="#house">
              <span className="m-btn-2__label">The house</span>
            </a>
            {" "}
            <a className="m-btn-2" href="#notebook">
              <span className="m-btn-2__label">The notebook</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
