import ShopShelves from '@/components/ui/ShopShelves';

/** shop: four shelf rows, one open at a time, each with a photo, a list of three things and a link (animation: scene:shop) */
export default function Shop() {
  return (
    <section id="shop" className="l-folder" data-8b-section="shop" data-tab="3">
      <span className="l-folder__tab l-tab m-tab" aria-hidden="true">Shop</span>
      {" "}
      <h2 className="base-sr">The shop: four shelves chosen by our pharmacists</h2>
      <ShopShelves />
    </section>
  );
}
