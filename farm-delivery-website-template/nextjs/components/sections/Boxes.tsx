import BoxBuilder from '@/components/ui/BoxBuilder';

/** boxes: a box builder: size, frequency and extras with a live price */
export default function Boxes() {
  return (
    <section id="boxes" data-8b-section="boxes" aria-labelledby="boxes-title">
      <div className="bo-head">
        <h2 className="m-text-3" id="boxes-title" data-8b-motion="rows" data-8b-split="lines" data-8b-enter="86%">Choose a box. Change it any week.</h2>
        <p className="m-text-5 bo-lead">Prices include delivery and the crate. Your delivery day depends on your postcode.</p>
      </div>
      <BoxBuilder />
    </section>
  );
}
