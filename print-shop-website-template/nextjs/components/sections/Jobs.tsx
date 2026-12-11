import type { CSSProperties } from 'react';

/** jobs: six recent jobs listed like dockets, each with a thumbnail, spec, time and a status stamp */
export default function Jobs() {
  return (
    <section id="jobs" data-8b-section="jobs" aria-labelledby="jobs-title">
      <div className="jb-head">
        <h2 className="m-text-3" id="jobs-title">
          <span className="jb-sel" data-8b-motion="select">Off the press this week.</span>
        </h2>
        <p className="m-text-5">A few of the jobs that went over the counter, as they were written on the docket.</p>
      </div>
      <ol className="jb-list" data-8b-items=":scope > li">
        <li className="jb-row">
          <figure className="jb-thumb" data-8b-motion="crop">
            <img src="https://images.unsplash.com/photo-1558707538-c56435bdcdf3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHByaW50ZWQlMjBwb3N0ZXJzfGVufDF8MHx8fDE3OTE1Njc3MjV8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=220&amp;q=60" alt="Black and white exhibition posters with bold patterns on a wall" width="600" height="400" loading="lazy" />
          </figure>
          <h3 className="jb-job m-text-6">Exhibition posters</h3>
          <p className="jb-spec m-text">40 × A2 on 170 gsm silk</p>
          <p className="jb-when m-text-4">Thursday, 3 pm</p>
          {" "}
          <span className="m-badge jb-badge jb-badge--1" data-8b-motion="stamp" style={{ '--stamp-delay': "0s" } as CSSProperties}>
            <span className="m-badge__label">Collected</span>
          </span>
        </li>
        <li className="jb-row">
          <figure className="jb-thumb" data-8b-motion="crop">
            <img src="https://images.unsplash.com/photo-1669720974831-47816c252ff1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fHN0aWNrZXJzfGVufDF8MHx8fDE3OTE1Njc2NjB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=260&amp;q=60" alt="A sheet of holographic die-cut stickers on a table" width="600" height="337" loading="lazy" />
          </figure>
          <h3 className="jb-job m-text-6">Holographic sticker sheets</h3>
          <p className="jb-spec m-text">300 × A6, kiss-cut</p>
          <p className="jb-when m-text-4">Friday, 11 am</p>
          {" "}
          <span className="m-badge jb-badge jb-badge--2" data-8b-motion="stamp" style={{ '--stamp-delay': "0.07s" } as CSSProperties}>
            <span className="m-badge__label">Posted</span>
          </span>
        </li>
        <li className="jb-row">
          <figure className="jb-thumb" data-8b-motion="crop">
            <img src="https://images.unsplash.com/photo-1744057847940-85b1a5c09229?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Y29sb3JmdWwlMjBwb3N0ZXIlMjBkZXNpZ258ZW58MXwxfHx8MTc5MTU2NzcyNXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=220&amp;q=60" alt="A festival poster with a red patterned rooster on yellow" width="600" height="932" loading="lazy" />
          </figure>
          <h3 className="jb-job m-text-6">Festival poster run</h3>
          <p className="jb-spec m-text">250 × A3 on 170 gsm matt</p>
          <p className="jb-when m-text-4">Monday, noon</p>
          {" "}
          <span className="m-badge jb-badge jb-badge--3" data-8b-motion="stamp" style={{ '--stamp-delay': "0.14s" } as CSSProperties}>
            <span className="m-badge__label">On the shelf</span>
          </span>
        </li>
        <li className="jb-row">
          <figure className="jb-thumb" data-8b-motion="crop">
            <img src="https://images.unsplash.com/photo-1618410321132-9f4cebb2f7f5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8cHJpbnRlZCUyMHBvc3RlcnN8ZW58MXwwfHx8MTc5MTU2NzcyNXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=220&amp;q=60" alt="Black and white photo prints laid out on a chequered cloth" width="600" height="450" loading="lazy" />
          </figure>
          <h3 className="jb-job m-text-6">Photo zine, 32 pages</h3>
          <p className="jb-spec m-text">60 copies, stapled</p>
          <p className="jb-when m-text-4">Tuesday, 5 pm</p>
          {" "}
          <span className="m-badge jb-badge jb-badge--1" data-8b-motion="stamp" style={{ '--stamp-delay': "0.21s" } as CSSProperties}>
            <span className="m-badge__label">Collected</span>
          </span>
        </li>
        <li className="jb-row">
          <figure className="jb-thumb" data-8b-motion="crop">
            <img src="https://images.unsplash.com/photo-1595142545813-06fee27f3dcb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8cG9zdGVyJTIwcHJpbnRpbmd8ZW58MXwxfHx8MTc5MTU2NzY2MXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=220&amp;q=60" alt="A pink and white typographic workshop poster" width="600" height="818" loading="lazy" />
          </figure>
          <h3 className="jb-job m-text-6">Workshop posters</h3>
          <p className="jb-spec m-text">30 × A1 on recycled 120 gsm</p>
          <p className="jb-when m-text-4">Wednesday, 10 am</p>
          {" "}
          <span className="m-badge jb-badge jb-badge--2" data-8b-motion="stamp" style={{ '--stamp-delay': "0.28s" } as CSSProperties}>
            <span className="m-badge__label">Posted</span>
          </span>
        </li>
        <li className="jb-row">
          <figure className="jb-thumb" data-8b-motion="crop">
            <img src="https://images.unsplash.com/photo-1756234814579-d0474aeae2cf?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8cHJpbnRlZCUyMHBvc3RlcnN8ZW58MXwwfHx8MTc5MTU2NzcyNXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=220&amp;q=60" alt="Close-up of newspaper-style menus with large headlines" width="600" height="400" loading="lazy" />
          </figure>
          <h3 className="jb-job m-text-6">Newspaper-style menus</h3>
          <p className="jb-spec m-text">500 × A3 on 100 gsm bond</p>
          <p className="jb-when m-text-4">Wednesday, 4 pm</p>
          {" "}
          <span className="m-badge jb-badge jb-badge--3" data-8b-motion="stamp" style={{ '--stamp-delay': "0.35s" } as CSSProperties}>
            <span className="m-badge__label">On the shelf</span>
          </span>
        </li>
      </ol>
    </section>
  );
}
