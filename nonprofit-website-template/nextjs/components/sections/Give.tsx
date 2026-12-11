import GiveForm from '@/components/ui/GiveForm';

/** give: "Can't spare an hour? Spare a fiver.": yellow ground, amount picker with monthly checkbox, and three gift cards that deal out (animation: scene:give-deal) */
export default function Give() {
  return (
    <section id="give" data-8b-section="give">
      <div className="wrap give__grid">
        <div className="give__text">
          <h2 className="m-text-2">Can't spare an hour? Spare a fiver.</h2>
          <p className="m-text-7">Spare Hour runs on £180,000 a year, about £4 for every hour our volunteers give. Your gift keeps groups stocked and the matching free.</p>
          <GiveForm />
        </div>
        <ul className="give__cards" data-8b-items=":scope > li" data-8b-fixed="3">
          <li className="m-tab-3 gift">
            <div className="gift__photo">
              <img loading="lazy" src="https://images.unsplash.com/photo-1747223695359-5be8f6a0ef56?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8YmlzY3VpdHMlMjBhbmQlMjB0ZWElMjBtdWdzfGVufDF8MXx8fDE3OTE0NTU0NzN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=260&amp;q=60" width="4032" height="6048" alt="Biscuits in a jar beside stacked cups with hearts" />
              <span className="m-badge">£5</span>
            </div>
            <p className="m-text-3 gift__text">Tea and biscuits for a whole tea table afternoon</p>
          </li>
          <li className="m-tab-3 gift">
            <div className="gift__photo">
              <img loading="lazy" src="https://images.unsplash.com/photo-1588501858476-d09afb6f0c73?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8d29yayUyMGdsb3ZlcyUyMGxpdHRlciUyMHBpY2tlcnxlbnwxfDF8fHwxNzkxNDU1NDQxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=240&amp;q=60" width="4000" height="6000" alt="A pair of work gloves on a wooden table" />
              <span className="m-badge">£10</span>
            </div>
            <p className="m-text-3 gift__text">Gloves and a litter picker for a new river volunteer</p>
          </li>
          <li className="m-tab-3 gift">
            <div className="gift__photo">
              <img loading="lazy" src="https://images.unsplash.com/photo-1588421357764-4f684e0a1426?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fHN0YWNrJTIwb2YlMjBjaGlsZHJlbiUyMGJvb2tzfGVufDF8MXx8fDE3OTE0NTU0Mzl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=260&amp;q=60" width="3456" height="5184" alt="A stack of colourful children's books" />
              <span className="m-badge">£25</span>
            </div>
            <p className="m-text-3 gift__text">A shelf of new books for an after-school reading club</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
