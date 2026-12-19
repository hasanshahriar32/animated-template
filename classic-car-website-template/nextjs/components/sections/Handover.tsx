/** handover: wide road photo, heading about a road test and a customer quote with a second photo */
export default function Handover() {
  return (
    <section id="handover" data-8b-section="handover" data-ground="dark">
      <figure className="ho__road" data-8b-motion="strip">
        <img src="https://images.unsplash.com/photo-1758620324433-c0fbc4ac3d47?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Y2xhc3NpYyUyMGNhciUyMGNvdW50cnklMjByb2FkfGVufDF8MHx8fDE3OTE1NTY4MjZ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1170&q=60" alt="A restored convertible driving fast along a wooded lane" width="8256" height="5504" loading="lazy" />
      </figure>
      <div className="ho__grid">
        <div className="ho__body">
          <h2 className="ho__title m-text-3" data-8b-motion="ink">Five hundred miles before the keys</h2>
          <p className="ho__lede m-text-5" data-8b-motion="rise">Every car does at least five hundred miles of shakedown on Shropshire lanes: cold starts, wet roads, the A49 at night. Whatever rattles is fixed before you sit in it.</p>
        </div>
        <blockquote className="ho__letter" data-8b-motion="rise">
          <p className="ho__quote m-text-4">“It drives like a car that was never tired. I didn't know an E-Type could feel this tight.”</p>
          {" "}
          <cite className="ho__cite m-text-2">Richard Moss, Series 1 roadster, collected in May</cite>
          {" "}
          <figure className="ho__ph2">
            <img src="https://images.unsplash.com/photo-1758794582078-afdcb96b7a4b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8Y2xhc3NpYyUyMGNhciUyMGNvdW50cnklMjByb2FkfGVufDF8MHx8fDE3OTE1NTY4MjZ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=230&q=60" alt="Two classic cars on a winding road through green hills" width="3130" height="2075" loading="lazy" />
          </figure>
        </blockquote>
      </div>
    </section>
  );
}
