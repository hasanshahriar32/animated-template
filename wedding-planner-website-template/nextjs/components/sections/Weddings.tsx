/** weddings: four weddings as a mosaic of colour cards and photos (animation: scene:weddings) */
export default function Weddings() {
  return (
    <section id="weddings" className="weddings" data-8b-section="weddings">
      <div className="weddings__head l-grid">
        <h2 className="m-text-4" data-8b-motion="rise" data-8b-split="lines">Weddings we have planned</h2>
        <p className="m-text">A few of last year's eighteen. Every one had a different garden, a different flower and, twice, a different plan for the rain.</p>
      </div>
      <div className="mosaic l-grid" data-8b-items=":scope > .wedding" data-8b-fixed="4">
        <article className="wedding wedding--a">
          <div className="wedding__card">
            <h3 className="m-text-6">Hattie &amp; Sol</h3>
            <p className="m-text-5">Walled garden, Frome · June</p>
            <p className="m-text-2">Sweet peas grown for them since March, and dinner on the lawn under the old pear tree.</p>
          </div>
          <figure className="wedding__photo">
            <img src="https://images.unsplash.com/photo-1775126964550-122cc9c1ecaf?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8YnJpZGUlMjBhbmQlMjBncm9vbSUyMGdhcmRlbnxlbnwxfDF8fHwxNzkxNDA3ODQ5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=630&amp;q=60" alt="Bride and groom standing on a gravel path between rose beds in a walled garden" width="3635" height="4846" loading="lazy" />
          </figure>
        </article>
        <article className="wedding wedding--b">
          <div className="wedding__card">
            <h3 className="m-text-6">Priya &amp; Tom</h3>
            <p className="m-text-5">Woodland lawn, Bruton · September</p>
            <p className="m-text-2">A ceremony between the beeches, dahlias in every colour of the month and a fire pit for the speeches.</p>
          </div>
          <figure className="wedding__photo">
            <img src="https://images.unsplash.com/photo-1775126964441-118f83a7d60d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8YnJpZGUlMjBhbmQlMjBncm9vbSUyMGdhcmRlbnxlbnwxfDF8fHwxNzkxNDA3ODQ5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=630&amp;q=60" alt="Bride and groom walking hand in hand along a path through tall trees" width="3197" height="4263" loading="lazy" />
          </figure>
        </article>
        <article className="wedding wedding--c">
          <figure className="wedding__photo">
            <img src="https://images.unsplash.com/photo-1777918176415-f4d9a967efc7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8YnJpZGUlMjBhbmQlMjBncm9vbSUyMGdhcmRlbnxlbnwxfDF8fHwxNzkxNDA3ODQ5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=560&amp;q=60" alt="A couple resting on a grassy lawn, the bride holding a bouquet, seen from above" width="2000" height="3008" loading="lazy" />
          </figure>
          <div className="wedding__card">
            <h3 className="m-text-6">Ines &amp; Rowan</h3>
            <p className="m-text-5">Meadow, Wiltshire · August</p>
            <p className="m-text-2">Forty guests, one long table in the hay meadow, and everyone barefoot by nine.</p>
          </div>
        </article>
        <article className="wedding wedding--d">
          <figure className="wedding__photo">
            <img src="https://images.unsplash.com/photo-1769812344337-ec16a1b7cef8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Z2FyZGVuJTIwd2VkZGluZyUyMGNlcmVtb255fGVufDF8MHx8fDE3OTE0MDc4MjJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1250&amp;q=60" alt="An aisle lined with white flowers leading to a floral arch on a lawn" width="6048" height="4024" loading="lazy" />
          </figure>
          <div className="wedding__card">
            <h3 className="m-text-6">Mei &amp; Callum</h3>
            <p className="m-text-5">Kitchen garden, Bath · April</p>
            <p className="m-text-2">Rain all morning. At 13:20 we moved the ceremony under the arch, and nobody noticed it had ever been elsewhere.</p>
          </div>
        </article>
      </div>
    </section>
  );
}
