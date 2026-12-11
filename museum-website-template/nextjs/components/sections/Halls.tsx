import type { CSSProperties } from 'react';

/** halls: six halls sliding past sideways, each with its name, a plate, floor and a line (animation: scene:halls) */
export default function Halls() {
  return (
    <section id="halls" data-8b-section="halls">
      <div className="hl-stage">
        <div className="hl-track" data-8b-items=":scope > .hl-hall">
          <header className="hl-intro">
            <h2 className="m-text-4">Six halls, one family tree.</h2>
            <p className="m-text-5">Each hall follows one branch of life. Walk them in any order: the doors between them are always open.</p>
            <p className="m-text">Every plate on these walls was drawn from a specimen in our drawers, and the specimen is usually in the case beside it.</p>
          </header>
          <article className="hl-hall">
            <h3 className="hl-name m-text-3" style={{ '--len': "6" } as CSSProperties}>Flight<span className="m-stroke" aria-hidden="true" /></h3>
            <figure className="hl-plate m-plate">
              <img src="https://images.unsplash.com/photo-1760035989342-df1f860b8492?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTl8fGJpcmQlMjBlbmdyYXZpbmclMjBpbGx1c3RyYXRpb258ZW58MXwwfHx8MTc5MTQ1NTM5M3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=470&amp;q=60" alt="Hand-coloured plate of an Eskimo curlew standing on a shore" width="1600" height="1147" loading="lazy" />
            </figure>
            <p className="hl-meta m-text-2">Hall 1 · Ground floor, east wing</p>
            <p className="m-text">Nine thousand birds, from a hummingbird the size of a thumbnail to the albatross that hangs over the stairs.</p>
          </article>
          <article className="hl-hall">
            <h3 className="hl-name m-text-3" style={{ '--len': "7" } as CSSProperties}>Insects<span className="m-stroke" aria-hidden="true" /></h3>
            <figure className="hl-plate m-plate">
              <img src="https://images.unsplash.com/photo-1753292504368-5e8a11730594?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8YnV0dGVyZmx5JTIwdmludGFnZSUyMGlsbHVzdHJhdGlvbnxlbnwxfDB8fHwxNzkxNDU1NDg3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=470&amp;q=60" alt="Engraving of a birdwing butterfly with its wings open" width="1600" height="1034" loading="lazy" />
            </figure>
            <p className="hl-meta m-text-2">Hall 2 · Ground floor, west wing</p>
            <p className="m-text">Beetles, moths and the bees that keep the county fed: 2.1 million insects, the largest part of the collection.</p>
          </article>
          <article className="hl-hall">
            <h3 className="hl-name m-text-3" style={{ '--len': "9" } as CSSProperties}>Deep time<span className="m-stroke" aria-hidden="true" /></h3>
            <figure className="hl-plate m-plate">
              <img src="https://images.unsplash.com/photo-1738529078452-781dc4357580?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Zm9zc2lsJTIwaWxsdXN0cmF0aW9ufGVufDF8MHx8fDE3OTE0NTU0OTV8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=470&amp;q=60" alt="Plate of four fossil ammonites, two whole and two broken" width="1600" height="1086" loading="lazy" />
            </figure>
            <p className="hl-meta m-text-2">Hall 3 · Lower ground floor</p>
            <p className="m-text">Ammonites from the cliffs at Kingsbridge Bay, a mammoth tooth from the river gravels and four hundred million years in one walk.</p>
          </article>
          <article className="hl-hall">
            <h3 className="hl-name m-text-3" style={{ '--len': "9" } as CSSProperties}>Tide line<span className="m-stroke" aria-hidden="true" /></h3>
            <figure className="hl-plate m-plate">
              <img src="https://images.unsplash.com/photo-1721853200425-135c9c705404?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8c2hlbGwlMjBpbGx1c3RyYXRpb24lMjB2aW50YWdlfGVufDF8MHx8fDE3OTE0NTU1MjJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=470&amp;q=60" alt="Engraving of a large conch shell" width="1600" height="1205" loading="lazy" />
            </figure>
            <p className="hl-meta m-text-2">Hall 4 · First floor, east wing</p>
            <p className="m-text">Shells, corals and the animals of the rock pools, with a living tank of the shore at the far end of the hall.</p>
          </article>
          <article className="hl-hall">
            <h3 className="hl-name m-text-3" style={{ '--len': "6" } as CSSProperties}>Plants<span className="m-stroke" aria-hidden="true" /></h3>
            <figure className="hl-plate m-plate">
              <img src="https://images.unsplash.com/photo-1750265451971-25a57efe0f86?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Ym90YW5pY2FsJTIwaWxsdXN0cmF0aW9uJTIwdmludGFnZXxlbnwxfDB8fHwxNzkxNDU1NTEzfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=470&amp;q=60" alt="Painted study of five anemone flowers in red, pink and white" width="1600" height="1067" loading="lazy" />
            </figure>
            <p className="hl-meta m-text-2">Hall 5 · First floor, west wing</p>
            <p className="m-text">A herbarium of three hundred thousand pressed sheets, and the seed bank that keeps the county’s wild flowers alive.</p>
          </article>
          <article className="hl-hall">
            <h3 className="hl-name m-text-3" style={{ '--len': "7" } as CSSProperties}>Mammals<span className="m-stroke" aria-hidden="true" /></h3>
            <figure className="hl-plate m-plate">
              <img src="https://images.unsplash.com/photo-1754416189361-ef2f9b70dd4b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8bWFtbWFsJTIwaWxsdXN0cmF0aW9uJTIwdmludGFnZXxlbnwxfDB8fHwxNzkxNDU1NTU0fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=470&amp;q=60" alt="Engraving of a slow loris crouching on the ground" width="1600" height="1067" loading="lazy" />
            </figure>
            <p className="hl-meta m-text-2">Hall 6 · Second floor</p>
            <p className="m-text">From the slow loris to the whale jaw above the landing: the animals we are most closely related to.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
