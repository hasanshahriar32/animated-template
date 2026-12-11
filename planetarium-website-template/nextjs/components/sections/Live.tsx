/** live: a large quote in scattered words over a presenter photo, with a line about the astronomers (animation: scene:live) */
export default function Live() {
  return (
    <section id="live" data-8b-section="live" aria-labelledby="live-title">
      <div className="lv__photo" aria-hidden="true">
        <img src="https://images.unsplash.com/photo-1710527029003-77a3b42dd72b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8d29tYW4lMjBwb3J0cmFpdCUyMHdhcm0lMjBsaWdodCUyMGRhcmslMjBiYWNrZ3JvdW5kJTIwdGFsa2luZ3xlbnwxfDB8fHwxNzkxNDU0MzQ5fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" alt="" width="1600" height="1060" loading="lazy" />
      </div>
      <h2 className="lv__words m-text-3" id="live-title"><span className="w lv__w1">“Nothing here</span> <span className="w lv__w2">is recorded.</span> <span className="w lv__w3">Ask</span> <span className="w lv__w4">the sky</span> <span className="w lv__w5">anything.”</span></h2>
      <p className="lv__by m-text-5">Dr Ines Okafor, head of the dome</p>
      <p className="lv__text m-text-7">Every show is steered by hand by one of our six astronomers, who reads the room, slows down when the Moon gets a gasp and takes questions in the dark at the end.</p>
      <p className="lv__roster m-text">At the console this month: Ines Okafor, Tomás Reyes, Hana Mori, Callum Reid, Priya Nair and Sofia Lindqvist. Each of them has a favourite stop, and you will hear which.</p>
    </section>
  );
}
