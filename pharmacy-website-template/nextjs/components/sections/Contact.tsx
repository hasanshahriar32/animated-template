import OrderForm from '@/components/ui/OrderForm';

/** contact: address, hours, phone, email and a shop-door photo beside the repeat order form */
export default function Contact() {
  return (
    <section id="contact" className="l-folder" data-8b-section="contact" data-tab="5">
      <div className="contact__info">
        <h2 className="m-text-2 contact__address">1 Example Street, Leeds LS0 0AA</h2>
        <p className="m-text">Two doors up from the bakery, opposite the stop for the 56 bus. Step-free from the street, with two short-stay bays at the back.</p>
        <table className="contact__hours">
          <caption className="m-text-6">Opening hours</caption>
          {" "}
          <tbody>
            <tr>
              <th scope="row" className="m-text-5">Monday to Friday</th>
              <td className="m-text-5">8:30–19:00</td>
            </tr>
            <tr>
              <th scope="row" className="m-text-5">Saturday, clinic room open</th>
              <td className="m-text-5">9:00–17:00</td>
            </tr>
            <tr>
              <th scope="row" className="m-text-5">Sunday, dispensary only</th>
              <td className="m-text-5">10:00–13:00</td>
            </tr>
          </tbody>
        </table>
        <p className="contact__reach">
          <a data-8b-placeholder="phone" className="m-text-4 contact__phone" href="tel:+441130000000">0113 000 0000</a>
          <a data-8b-placeholder="email" className="m-link" href="mailto:counter@hale.example">counter@hale.example</a>
        </p>
        <figure className="m-photo contact__photo" data-8b-motion="tabopen">
          <img src="https://images.unsplash.com/photo-1763168829003-33755769b975?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHNtYWxsJTIwc2hvcCUyMGZyb250JTIwZG9vcnxlbnwxfDF8fHwxNzkxNDA1MTc0fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=470&amp;q=60" alt="A white sign reading Open hangs inside a glass shop door" width="1600" height="2000" loading="lazy" />
        </figure>
      </div>
      <OrderForm />
    </section>
  );
}
