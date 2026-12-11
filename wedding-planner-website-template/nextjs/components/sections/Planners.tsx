/** planners: two portraits and short bios of the planners */
export default function Planners() {
  return (
    <section id="planners" className="planners" data-8b-section="planners">
      <div className="planners__grid l-grid">
        <figure className="planner__photo planner__photo--nell" data-8b-motion="steps">
          <img src="https://images.unsplash.com/photo-1683722174093-68cdfaa9566c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8d2VkZGluZyUyMHBsYW5uZXIlMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8MXx8fDE3OTE0MDc4NTR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=270&amp;q=60" alt="Nell Ashby smiling as she writes notes at a table" width="3840" height="5760" loading="lazy" />
        </figure>
        <div className="planners__intro">
          <h2 className="m-text-4" data-8b-motion="rise" data-8b-split="lines">Two planners, both on the day</h2>
          <p className="m-text">Aubade is Nell Ashby and Theo Marsh. We take eighteen weddings a year so that both of us can be at every one of them: one with you, the other with everyone else.</p>
        </div>
        <figure className="planner__photo planner__photo--theo" data-8b-motion="steps">
          <img src="https://images.unsplash.com/photo-1785753272933-eea51cd66517?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8bWFuJTIwcG9ydHJhaXQlMjBnYXJkZW4lMjBzaGlydHxlbnwxfDF8fHwxNzkxNDA4MDc3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" alt="Theo Marsh smiling among green foliage" width="4000" height="6000" loading="lazy" />
        </figure>
        <div className="planners__bios">
          <div>
            <h3 className="m-text-5">Nell Ashby</h3>
            <p className="m-text-2">Founder. Ten years running weddings at a Somerset garden estate before Aubade. Answers email at six in the morning and knows every grower by first name.</p>
          </div>
          <div>
            <h3 className="m-text-5">Theo Marsh</h3>
            <p className="m-text-2">Planner. A former stage manager who writes run sheets your aunt can read, and carries the spare umbrellas.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
