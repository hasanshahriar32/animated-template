/** week: seven days listed in hairline rows with what happens and where */
export default function Week() {
  return (
    <section id="week" data-8b-section="week">
      <div className="week__head l-wrap l-head">
        <h2 className="m-text-3">Seven days on the quay</h2>
        <p className="m-text">Doors open an hour before each show. Showrooms run daily from noon to six; the night market lights up at dusk on the quay outside Silo Hall.</p>
      </div>
      <ol className="week__days l-wrap" data-8b-items="" data-8b-fixed="7">
        <li className="day" data-8b-motion="walk" data-8b-enter="90%">
          <p className="day__date m-text-6">Mon 8</p>
          <p className="day__what m-text">Opening night. Halyard shows at Silo Hall, then the night market opens on the quay.</p>
          <p className="day__where m-text-4">Silo Hall · 20:00</p>
        </li>
        <li className="day" data-8b-motion="walk" data-8b-enter="90%">
          <p className="day__date m-text-6">Tue 9</p>
          <p className="day__what m-text">A morning talk on dead-stock fabric with the city's textile bank; Noor Vos in the evening.</p>
          <p className="day__where m-text-4">The Ropewalk · 19:30</p>
        </li>
        <li className="day" data-8b-motion="walk" data-8b-enter="90%">
          <p className="day__date m-text-6">Wed 10</p>
          <p className="day__what m-text">Showrooms stay open late. Studio Eb shows in the cold store at nine.</p>
          <p className="day__where m-text-4">Pier 4 Cold Store · 21:00</p>
        </li>
        <li className="day" data-8b-motion="walk" data-8b-enter="90%">
          <p className="day__date m-text-6">Thu 11</p>
          <p className="day__what m-text">Fittings day: bring one garment and a tailor alters it while you watch. Oudehaven at night.</p>
          <p className="day__where m-text-4">Under the Bridge · 20:30</p>
        </li>
        <li className="day" data-8b-motion="walk" data-8b-enter="90%">
          <p className="day__date m-text-6">Fri 12</p>
          <p className="day__what m-text">Graduate Friday: four first collections back to back, then portfolio reviews.</p>
          <p className="day__where m-text-4">The Ropewalk · 17:00</p>
        </li>
        <li className="day" data-8b-motion="walk" data-8b-enter="90%">
          <p className="day__date m-text-6">Sat 13</p>
          <p className="day__what m-text">Lyra Mensah closes the runway, outside and free for everyone.</p>
          <p className="day__where m-text-4">Crane Quay · 18:00</p>
        </li>
        <li className="day" data-8b-motion="walk" data-8b-enter="90%">
          <p className="day__date m-text-6">Sun 14</p>
          <p className="day__what m-text">Sample sale: the week's designers sell their runway pieces on the quay.</p>
          <p className="day__where m-text-4">Silo Hall quay · 11:00</p>
        </li>
      </ol>
    </section>
  );
}
