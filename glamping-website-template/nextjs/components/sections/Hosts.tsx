/** hosts: four hosts, one per ridge, as tall pill portraits (animation: scene:hosts) */
export default function Hosts() {
  return (
    <section id="hosts" data-8b-section="hosts" aria-labelledby="hosts-title">
      <div className="hosts__head">
        <h2 className="m-text-3" id="hosts-title" data-8b-motion="rise" data-8b-enter="86%" data-8b-split="lines">One Host<br /> Per Ridge</h2>
        <p className="m-text-6">Each ridge has one person who knows its roads, its weather and its sky. They meet you at the gate, bring supper up at six and keep their phone on all night.</p>
      </div>
      <ul className="hosts__list" data-8b-items=":scope > li">
        <li className="host">
          <div className="host__photo">
            <img src="https://images.unsplash.com/photo-1605762830970-ab1104c9b0a6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8d29tYW4lMjBoaWtlciUyMHBvcnRyYWl0JTIwc21pbGluZ3xlbnwxfDF8fHwxNzkxNDEzMzcyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=480&amp;q=60" alt="Mara smiling in a blue jacket on a granite ledge" width="1600" height="2178" loading="lazy" style={{ objectPosition: "52% 30%" }} />
          </div>
          <h3 className="m-text-4">Mara Quint</h3>
          <p className="m-text-5">Snowline · ask her about winter routes</p>
        </li>
        <li className="host">
          <div className="host__photo">
            <img src="https://images.unsplash.com/photo-1787780799165-6e8c1aed55e7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8cG9ydHJhaXQlMjBvbGRlciUyMG1hbiUyMGhhdCUyMG91dGRvb3JzfGVufDF8MXx8fDE3OTE0MTMzNzJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=490&amp;q=60" alt="Eli in a straw hat and beaded necklaces, laughing in a dry field" width="1600" height="2133" loading="lazy" style={{ objectPosition: "50% 24%" }} />
          </div>
          <h3 className="m-text-4">Eli Navarro</h3>
          <p className="m-text-5">Red Bench · ask him about the old trails</p>
        </li>
        <li className="host">
          <div className="host__photo">
            <img src="https://images.unsplash.com/photo-1788940206076-3c5c7ad4d6b7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHBvcnRyYWl0JTIwb2xkZXIlMjBtYW4lMjBoYXQlMjBvdXRkb29yc3xlbnwxfDF8fHwxNzkxNDEzMzcyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=490&amp;q=60" alt="Walt with a white beard and a bucket hat, in a checked shirt" width="1600" height="2133" loading="lazy" style={{ objectPosition: "50% 22%" }} />
          </div>
          <h3 className="m-text-4">Walt Brennan</h3>
          <p className="m-text-5">Salt Rim · ask him about the planets</p>
        </li>
        <li className="host">
          <div className="host__photo">
            <img src="https://images.unsplash.com/photo-1788088133486-d090adaa7db3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8d29tYW4lMjBoaWtlciUyMHBvcnRyYWl0JTIwc21pbGluZ3xlbnwxfDF8fHwxNzkxNDEzMzcyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=440&amp;q=60" alt="June smiling in a grey fleece with an orange collar" width="1600" height="2399" loading="lazy" style={{ objectPosition: "40% 24%" }} />
          </div>
          <h3 className="m-text-4">June Okafor</h3>
          <p className="m-text-5">Juniper Mesa · ask her about the birds</p>
        </li>
      </ul>
    </section>
  );
}
