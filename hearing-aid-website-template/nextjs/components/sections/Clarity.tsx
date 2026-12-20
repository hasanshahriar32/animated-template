/** clarity: full-screen photo of a busy restaurant held on screen while a sharp rounded window widens over a blurred copy (animation: scene:clarity) */
export default function Clarity() {
  return (
    <section id="clarity" data-8b-section="clarity">
      <div className="cl__stage">
        <img className="cl__photo" data-8b-copies="1" src="https://images.unsplash.com/photo-1695606453510-dc0cf8377836?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGJ1c3klMjByZXN0YXVyYW50JTIwaW50ZXJpb3IlMjBwZW9wbGV8ZW58MXwwfHx8MTc5MTQ2NzI0Mnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="A packed restaurant on a Saturday night, every table talking at once" width="1600" height="1067" loading="lazy" />
        {" "}
        <div className="cl__copy">
          <h2 className="m-text-3 cl__title">A busy room is the hardest place to hear.</h2>
          <p className="m-text-4 cl__text">Noise is where hearing loss shows first, so we test for it: speech against the din of a real restaurant. Modern aids then turn towards the voice in front of you and soften the rest of the room.</p>
        </div>
      </div>
    </section>
  );
}
