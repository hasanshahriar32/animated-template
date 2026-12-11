import type { CSSProperties } from 'react';

/** footer: footer: four columns (Explore, Own one, Visit, Talk), a huge wordmark and the legal lines with the Design: 8B credit */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="ft-cols">
        <div className="ft-col" data-8b-motion="dock">
          <p className="m-text-4">Explore</p>
          {" "}
          <a className="m-link m-text" href="#lineup">Models</a>
          {" "}
          <a className="m-link m-text" href="#paint">Paint</a>
          {" "}
          <a className="m-link m-text" href="#battery">Battery</a>
          {" "}
          <a className="m-link m-text" href="#details">Details</a>
        </div>
        <div className="ft-col" data-8b-motion="dock">
          <p className="m-text-4">Own one</p>
          {" "}
          <a className="m-link m-text" href="#ownership">Buy or subscribe</a>
          {" "}
          <a className="m-link m-text" href="#service">Servicing</a>
          {" "}
          <a className="m-link m-text" href="#faq">Questions</a>
          {" "}
          <a className="m-link m-text" href="#contact">Test ride</a>
        </div>
        <div className="ft-col" data-8b-motion="dock">
          <p className="m-text-4">Visit</p>
          <p className="m-text">1 Example Street<br />London E8 0AA</p>
          <p className="m-text">Tuesday to Sunday<br />10:00 to 19:00</p>
        </div>
        <div className="ft-col" data-8b-motion="dock">
          <p className="m-text-4">Talk</p>
          {" "}
          <a data-8b-placeholder="phone" className="m-link m-text" href="tel:+442000000000">020 0000 0000</a>
          {" "}
          <a data-8b-placeholder="email" className="m-link m-text" href="mailto:ride@hush.example">ride@hush.example</a>
          {" "}
          <a className="m-link m-text" href="#contact">Book a ride</a>
        </div>
      </div>
      <p className="ft-word" aria-hidden="true" style={{ '--len': "5" } as CSSProperties}>Hush<span>.</span></p>
      <div className="ft-legal m-text-6">
        <p>Hush Electric Ltd, registered in England and Wales. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        <p>Prices include VAT. Range figures are measured in town riding.</p>
      </div>
    </footer>
  );
}
