/** covers: tracklist of six sheet-music arrangements beside a large sticky disc that swaps cover images (demo: a covers shop) (animation: scene:covers-iris) */
export default function Covers() {
  return (
    <section id="covers" data-8b-section="covers" aria-labelledby="covers-title">
      <div className="wrap covers__grid">
        <div className="covers__disc-col">
          <div className="covers__disc-wrap" aria-hidden="true">
            <div className="covers__disc">
              <img className="covers__layer" src="https://images.unsplash.com/photo-1660491291419-f58cab3fc975?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8YnJpZ2h0JTIwb3JhbmdlJTIwYmx1ciUyMGFic3RyYWN0fGVufDF8Mnx8fDE3OTEyNzI0OTZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=520&amp;q=60" alt="" width="520" height="520" loading="lazy" />
              {" "}
              <img className="covers__layer" src="https://images.unsplash.com/photo-1573247374056-ba7c8c5ca4fa?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8dmlueWwlMjByZWNvcmQlMjBjbG9zZXVwfGVufDF8Mnx8fDE3OTEyMzIyNzh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=520&amp;q=60" alt="" width="520" height="520" loading="lazy" />
              {" "}
              <img className="covers__layer" src="https://images.unsplash.com/photo-1687618050096-e982131c682e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8b3JhbmdlJTIwYWJzdHJhY3QlMjBsaWdodHxlbnwxfDJ8fHwxNzkxMjMyMjc5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=520&amp;q=60" alt="" width="520" height="520" loading="lazy" />
              {" "}
              <img className="covers__layer" src="https://images.unsplash.com/photo-1571265340526-3596c5245ec8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTZ8fGJhbmQlMjBwbGF5aW5nJTIwc21hbGwlMjBzdGFnZSUyMHdhcm0lMjBsaWdodHMlMjBhdWRpZW5jZXxlbnwxfDB8fHwxNzkxMjcyMzAxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=770&amp;q=60" alt="" width="520" height="347" loading="lazy" />
              {" "}
              <img className="covers__layer" src="https://images.unsplash.com/photo-1573247373996-cea1f3e6adf6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8dmlueWwlMjByZWNvcmQlMjBjbG9zZXVwfGVufDF8Mnx8fDE3OTEyMzIyNzh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=520&amp;q=60" alt="" width="520" height="520" loading="lazy" />
              {" "}
              <img className="covers__layer" src="https://images.unsplash.com/photo-1707324148764-99647364afa3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8b3JhbmdlJTIwYWJzdHJhY3QlMjBsaWdodHxlbnwxfDJ8fHwxNzkxMjMyMjc5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=520&amp;q=60" alt="" width="520" height="520" loading="lazy" />
              {" "}
              <span className="covers__hole" />
            </div>
          </div>
        </div>
        <div className="covers__list-col">
          <h2 id="covers-title" className="m-text-5" data-8b-motion="rise" data-8b-split="lines">Covers shop: songs you love, at your level</h2>
          <p className="m-text">Each arrangement comes with sheet music or tab, a backing track and a short walkthrough by the mentor who wrote it, in three levels.</p>
          <ol className="tracks" data-8b-items=":scope > .track" data-8b-fixed="6">
            <li className="track">
              <img src="https://images.unsplash.com/photo-1660491291419-f58cab3fc975?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8YnJpZ2h0JTIwb3JhbmdlJTIwYmx1ciUyMGFic3RyYWN0fGVufDF8Mnx8fDE3OTEyNzI0OTZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=520&amp;q=60" alt="" width="56" height="56" loading="lazy" />
              {" "}
              <div>
                <h3>Slow Sunday Morning</h3>
                <p className="m-text-4">Piano · beginner · sheet + backing track</p>
              </div>
              {" "}
              <span className="track__price">$4</span>
              {" "}
              <a className="m-btn-3" href="#contact" aria-label="Add Slow Sunday Morning">Add</a>
            </li>
            <li className="track">
              <img src="https://images.unsplash.com/photo-1573247374056-ba7c8c5ca4fa?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8dmlueWwlMjByZWNvcmQlMjBjbG9zZXVwfGVufDF8Mnx8fDE3OTEyMzIyNzh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=520&amp;q=60" alt="" width="56" height="56" loading="lazy" />
              {" "}
              <div>
                <h3>Neon Rain</h3>
                <p className="m-text-4">Electric guitar · intermediate · tab + backing track</p>
              </div>
              {" "}
              <span className="track__price">$5</span>
              {" "}
              <a className="m-btn-3" href="#contact" aria-label="Add Neon Rain">Add</a>
            </li>
            <li className="track">
              <img src="https://images.unsplash.com/photo-1687618050096-e982131c682e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8b3JhbmdlJTIwYWJzdHJhY3QlMjBsaWdodHxlbnwxfDJ8fHwxNzkxMjMyMjc5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=520&amp;q=60" alt="" width="56" height="56" loading="lazy" />
              {" "}
              <div>
                <h3>Paper Lanterns</h3>
                <p className="m-text-4">Voice · beginner · lead sheet + two keys</p>
              </div>
              {" "}
              <span className="track__price">$4</span>
              {" "}
              <a className="m-btn-3" href="#contact" aria-label="Add Paper Lanterns">Add</a>
            </li>
            <li className="track">
              <img src="https://images.unsplash.com/photo-1571265340526-3596c5245ec8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTZ8fGJhbmQlMjBwbGF5aW5nJTIwc21hbGwlMjBzdGFnZSUyMHdhcm0lMjBsaWdodHMlMjBhdWRpZW5jZXxlbnwxfDB8fHwxNzkxMjcyMzAxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=770&amp;q=60" alt="" width="56" height="37" loading="lazy" />
              {" "}
              <div>
                <h3>Backbeat Theory</h3>
                <p className="m-text-4">Drums · intermediate · chart + click track</p>
              </div>
              {" "}
              <span className="track__price">$5</span>
              {" "}
              <a className="m-btn-3" href="#contact" aria-label="Add Backbeat Theory">Add</a>
            </li>
            <li className="track">
              <img src="https://images.unsplash.com/photo-1573247373996-cea1f3e6adf6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8dmlueWwlMjByZWNvcmQlMjBjbG9zZXVwfGVufDF8Mnx8fDE3OTEyMzIyNzh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=520&amp;q=60" alt="" width="56" height="56" loading="lazy" />
              {" "}
              <div>
                <h3>Last Train Home</h3>
                <p className="m-text-4">Piano and voice duet · intermediate · score</p>
              </div>
              {" "}
              <span className="track__price">$6</span>
              {" "}
              <a className="m-btn-3" href="#contact" aria-label="Add Last Train Home">Add</a>
            </li>
            <li className="track">
              <img src="https://images.unsplash.com/photo-1707324148764-99647364afa3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8b3JhbmdlJTIwYWJzdHJhY3QlMjBsaWdodHxlbnwxfDJ8fHwxNzkxMjMyMjc5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=520&amp;q=60" alt="" width="56" height="56" loading="lazy" />
              {" "}
              <div>
                <h3>Orange Hour</h3>
                <p className="m-text-4">Production · advanced · stems + project file</p>
              </div>
              {" "}
              <span className="track__price">$9</span>
              {" "}
              <a className="m-btn-3" href="#contact" aria-label="Add Orange Hour">Add</a>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
