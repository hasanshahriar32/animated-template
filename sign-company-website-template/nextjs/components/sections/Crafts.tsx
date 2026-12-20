/** crafts: four crafts as a list of names that fill with paint, beside a held frame of four photos (animation: scene:crafts) */
export default function Crafts() {
  return (
    <section id="crafts" data-8b-section="crafts">
      <div className="cr-head">
        <h2 className="m-text-3" data-8b-motion="shade">What we do with a brush</h2>
        <p className="cr-lead m-text-5">Every job is drawn out, set out with a chalk line and painted by hand, in the studio or up a ladder on your street.</p>
      </div>
      <div className="cr-body">
        <div className="cr-frame" data-8b-items="">
          <figure className="cr-photo m-photo">
            <img src="https://images.unsplash.com/photo-1617814501989-115aeaca5a91?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTl8fHNpZ24lMjB3cml0aW5nJTIwYnJ1c2h8ZW58MXwwfHx8MTc5MTU1Njk2OXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=510&amp;q=60" alt="A long sable lettering brush with a pale tip against a black ground" width="1600" height="1067" loading="lazy" />
          </figure>
          <figure className="cr-photo m-photo">
            <img src="https://images.unsplash.com/photo-1511495366194-31561af5b3d7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8c2lnbiUyMHBhaW50ZXJ8ZW58MXwwfHx8MTc5MTU1Njk2Nnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=510&amp;q=60" alt="Red script lettering with a gold shade painted on a shop window" width="1600" height="1067" loading="lazy" />
          </figure>
          <figure className="cr-photo m-photo">
            <img src="https://images.unsplash.com/photo-1594583261685-d278ea8bb9a5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHBvaW50ZWQlMjBwZW4lMjBjYWxsaWdyYXBoeXxlbnwxfDB8fHwxNzkxNTU3MDU4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=440&amp;q=60" alt="Black and red blackletter calligraphy on white paper beside red flowers" width="1600" height="1246" loading="lazy" />
          </figure>
          <figure className="cr-photo m-photo">
            <img src="https://images.unsplash.com/photo-1567545859414-976d89b2dfaf?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8c2lnbiUyMHBhaW50ZXJ8ZW58MXwwfHx8MTc5MTU1Njk2Nnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=510&amp;q=60" alt="An old painted advertisement for paints on the side of a brick building" width="1600" height="1067" loading="lazy" />
          </figure>
        </div>
        <ol className="cr-list" data-8b-items="">
          <li className="cr-item">
            <h3 className="cr-name m-text-6">Signwriting</h3>
            <p className="m-text">Fascias, hanging boards, A-boards and vans in sign enamel, painted freehand on site or in the studio.</p>
          </li>
          <li className="cr-item">
            <h3 className="cr-name m-text-6">Glass gilding</h3>
            <p className="m-text">Gold leaf laid on the back of the window, burnished, outlined and backed up to see out the decades.</p>
          </li>
          <li className="cr-item">
            <h3 className="cr-name m-text-6">Calligraphy</h3>
            <p className="m-text">Envelopes, place cards, certificates and vows in pointed pen, broad nib or blackletter.</p>
          </li>
          <li className="cr-item">
            <h3 className="cr-name m-text-6">Restoration</h3>
            <p className="m-text">Faded wall signs and old fascias recorded, colour-matched and brought back without losing their age.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
