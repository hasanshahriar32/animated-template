/** crew: four crew members as portraits on stepped heights, with a name and a one-line background */
export default function Crew() {
  return (
    <section id="crew" className="cw" data-8b-section="crew">
      <div className="cw__head">
        <h2 className="m-text-3" data-8b-motion="rise">The people who turn up</h2>
        <p className="m-text-2">Every crew member works for us, trains on our own trucks and lives within half an hour of the roads they cover.</p>
      </div>
      <ul className="cw__list" data-8b-items="">
        <li className="cw__person">
          <figure className="cw__photo" data-8b-motion="reel">
            <img src="https://images.unsplash.com/photo-1640706277402-666588349146?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8YXV0byUyMG1lY2hhbmljJTIwc21pbGluZ3xlbnwxfDF8fHwxNzkxNTcwOTUyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=340&amp;q=60" width="1600" height="1879" alt="A young man in a black T-shirt leaning on the open door of an orange car" loading="lazy" />
          </figure>
          <h3 className="cw__name m-text-6">Tom Haigh</h3>
          <p className="cw__meta m-text-5">Leeds nights, six years on the road</p>
        </li>
        <li className="cw__person">
          <figure className="cw__photo" data-8b-motion="reel">
            <img src="https://images.unsplash.com/photo-1586447751596-6c2050a0d335?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8YXV0byUyMG1lY2hhbmljJTIwc21pbGluZ3xlbnwxfDF8fHwxNzkxNTcwOTUyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=300&amp;q=60" width="1600" height="2388" alt="A smiling man in a grey work shirt standing in a workshop" loading="lazy" />
          </figure>
          <h3 className="cw__name m-text-6">Gary Booth</h3>
          <p className="cw__meta m-text-5">Wakefield, twenty-one years</p>
        </li>
        <li className="cw__person">
          <figure className="cw__photo" data-8b-motion="reel">
            <img src="https://images.unsplash.com/photo-1731960745314-e12045ee74a5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8YXV0byUyMG1lY2hhbmljJTIwc21pbGluZ3xlbnwxfDF8fHwxNzkxNTcwOTUyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=300&amp;q=60" width="1600" height="2267" alt="A man in a green shirt and a black hat smiling in his workshop" loading="lazy" />
          </figure>
          <h3 className="cw__name m-text-6">Minh Tran</h3>
          <p className="cw__meta m-text-5">Bradford, fifteen years</p>
        </li>
        <li className="cw__person">
          <figure className="cw__photo" data-8b-motion="reel">
            <img src="https://images.unsplash.com/photo-1717229773894-8e7c04aac950?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8YXV0byUyMG1lY2hhbmljJTIwc21pbGluZ3xlbnwxfDF8fHwxNzkxNTcwOTUyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=300&amp;q=60" width="1600" height="2400" alt="A young man in a green polo shirt with a lanyard, smiling" loading="lazy" />
          </figure>
          <h3 className="cw__name m-text-6">Adi Pratama</h3>
          <p className="cw__meta m-text-5">Huddersfield, four years</p>
        </li>
      </ul>
    </section>
  );
}
