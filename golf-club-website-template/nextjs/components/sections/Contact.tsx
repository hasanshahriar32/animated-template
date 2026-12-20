/** contact: a wide shore photo that assembles from sliding bands, with four columns: address, office, pro shop, getting here (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact">
      <div className="ct-head wrap">
        <h2 className="ct-title m-text-4">Find us on the dunes</h2>
      </div>
      <figure className="ct-photo" data-8b-copies="7 children">
        <img src="https://images.unsplash.com/photo-1628438273189-42ccd12dd16b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8ZHVuZXMlMjBjb2FzdGxpbmUlMjBhZXJpYWx8ZW58MXwwfHx8MTc5MTU3MTE3Mnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1230&q=60" width="1600" height="898" alt="The shore from above: lines of surf running onto a long sand beach" loading="lazy" />
      </figure>
      <div className="ct-cols grid12 wrap" data-8b-items="">
        <div>
          <h3 className="ct-cap m-text-2">Address</h3>
          <address className="m-text-2">Sandlow Golf Club<br />1 Example Road, Sandlow Bay<br />Northumberland NE66 0AA</address>
        </div>
        <div>
          <h3 className="ct-cap m-text-2">Office</h3>
          <p className="m-text-2"><a data-8b-placeholder="phone" className="m-link" href="tel:+441632000000">01632 000 000</a><br /><a data-8b-placeholder="email" className="m-link" href="mailto:office@sandlow.example">office@sandlow.example</a><br />Monday to Saturday, 8:00 – 17:00</p>
        </div>
        <div>
          <h3 className="ct-cap m-text-2">Pro shop</h3>
          <p className="m-text-2"><a data-8b-placeholder="phone" className="m-link" href="tel:+441632000001">01632 000 001</a><br />Tee times, lessons and hire, every day from 7:00</p>
        </div>
        <div>
          <h3 className="ct-cap m-text-2">Getting here</h3>
          <p className="m-text-2">By train to Sandlow Halt, then twelve minutes on foot along the shore path. By road, leave the A1 at the Bay turning and follow the brown signs.</p>
        </div>
      </div>
    </section>
  );
}
