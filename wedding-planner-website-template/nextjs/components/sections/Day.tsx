/** day: a wedding day hour by hour beside a sticky frame of eight photos that change with the hour (animation: scene:day) */
export default function Day() {
  return (
    <section id="day" className="day" data-8b-section="day">
      <div className="day__head l-grid">
        <h2 className="m-text-4" data-8b-motion="rise" data-8b-split="lines">From first light to the last song</h2>
        <p className="m-text">An aubade is a song for lovers at dawn. Our wedding days start there: we are on site before sunrise, leave after the last guest, and in between the day is written down to the minute.</p>
      </div>
      <div className="day__body l-grid">
        <div className="day__frame">
          <img src="https://images.unsplash.com/photo-1768777272462-20dc1e62bb9b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fHdlZGRpbmclMjByZWNlcHRpb24lMjBuaWdodCUyMGRhbmNpbmd8ZW58MXwwfHx8MTc5MTQwNzg1MXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1080&amp;q=60" alt="The couple's last dance between two lines of guests holding sparklers" width="6016" height="4016" loading="lazy" />
          {" "}
          <img src="https://images.unsplash.com/photo-1680884150120-c944d0143401?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Z29sZGVuJTIwaG91ciUyMGNvdXBsZSUyMGZpZWxkfGVufDF8MXx8fDE3OTE0MDc4NTN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=700&amp;q=60" alt="Bride and groom dancing in a field against the setting sun" width="2779" height="4160" loading="lazy" />
          {" "}
          <img src="https://images.unsplash.com/photo-1734705797907-a2ad9e6c71a2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Z3JlZW5ob3VzZSUyMHdlZGRpbmclMjBkaW5uZXJ8ZW58MXwwfHx8MTc5MTQwODA0NXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1080&amp;q=60" alt="A long dinner table laid with candles and flowers inside a glasshouse" width="5908" height="3944" loading="lazy" />
          {" "}
          <img src="https://images.unsplash.com/photo-1790175075280-a468a981bde5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8d2VkZGluZyUyMGd1ZXN0cyUyMGdhcmRlbiUyMGRyaW5rc3xlbnwxfDB8fHwxNzkxNDA4MDc5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1080&amp;q=60" alt="Two guests in formal clothes raising glasses on a terrace beside a rose bush" width="6240" height="4160" loading="lazy" />
          {" "}
          <img src="https://images.unsplash.com/photo-1758810411905-04fb6f9396e1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Z2FyZGVuJTIwd2VkZGluZyUyMGNlcmVtb255fGVufDF8MHx8fDE3OTE0MDc4MjJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1080&amp;q=60" alt="A garden ceremony with guests seated on both sides of the couple under the trees" width="7008" height="4672" loading="lazy" />
          {" "}
          <img src="https://images.unsplash.com/photo-1630943909367-9c8fe4d08660?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGJyaWRlJTIwZ2V0dGluZyUyMHJlYWR5JTIwd2luZG93fGVufDF8MXx8fDE3OTE0MDgwNDZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=700&amp;q=60" alt="Black and white photograph of a bride by a tall window while a friend arranges her veil" width="3493" height="5240" loading="lazy" />
          {" "}
          <img src="https://images.unsplash.com/photo-1782038522784-ff40103903e2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGZsb3Jpc3QlMjBhcnJhbmdpbmclMjBmbG93ZXJzfGVufDF8MHx8fDE3OTEzNjU1MDF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1080&amp;q=60" alt="A florist's hands arranging pale peonies in soft morning light" width="6000" height="4000" loading="lazy" />
          {" "}
          <img src="https://images.unsplash.com/photo-1565184574946-e0f3dc05d30a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8bWlzdHklMjBnYXJkZW4lMjBzdW5yaXNlfGVufDF8MXx8fDE3OTE0MDc4NTJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=620&amp;q=60" alt="A garden in morning fog with the sun a pale disc above the trees" width="2624" height="3450" loading="lazy" />
        </div>
        <ol className="day__rows" data-8b-items=":scope > .hour" data-8b-fixed="8">
          <li className="hour">
            <p className="hour__time m-text-3">05:40</p>
            <div className="hour__text">
              <h3 className="m-text-5">First light</h3>
              <p className="m-text-2">We arrive with the growers' buckets and the coffee. The garden is still grey and nobody is awake but the birds.</p>
            </div>
          </li>
          <li className="hour">
            <p className="hour__time m-text-3">08:00</p>
            <div className="hour__text">
              <h3 className="m-text-5">Flowers in</h3>
              <p className="m-text-2">Arches, tables and the bouquet are built on site from what was cut yesterday evening.</p>
            </div>
          </li>
          <li className="hour">
            <p className="hour__time m-text-3">11:30</p>
            <div className="hour__text">
              <h3 className="m-text-5">Getting ready</h3>
              <p className="m-text-2">Hair, make-up and a quiet hour. One of us is with you, the other is with everyone else.</p>
            </div>
          </li>
          <li className="hour">
            <p className="hour__time m-text-3">14:00</p>
            <div className="hour__text">
              <h3 className="m-text-5">The ceremony</h3>
              <p className="m-text-2">Chairs dried of dew, the order of service on every seat, the rain plan folded in a pocket.</p>
            </div>
          </li>
          <li className="hour">
            <p className="hour__time m-text-3">15:00</p>
            <div className="hour__text">
              <h3 className="m-text-5">On the terrace</h3>
              <p className="m-text-2">Drinks under the trees, the photographer's list ticked off, grandparents in the shade.</p>
            </div>
          </li>
          <li className="hour">
            <p className="hour__time m-text-3">18:30</p>
            <div className="hour__text">
              <h3 className="m-text-5">Dinner under glass</h3>
              <p className="m-text-2">Candles lit before anyone sits down, speeches between courses, timed with the kitchen.</p>
            </div>
          </li>
          <li className="hour">
            <p className="hour__time m-text-3">20:40</p>
            <div className="hour__text">
              <h3 className="m-text-5">Golden hour</h3>
              <p className="m-text-2">Ten minutes in the field for the photographs that end up on the wall.</p>
            </div>
          </li>
          <li className="hour">
            <p className="hour__time m-text-3">22:30</p>
            <div className="hour__text">
              <h3 className="m-text-5">The last song</h3>
              <p className="m-text-2">Sparklers, taxis at the gate, and the two of us packing the candles away after midnight.</p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
