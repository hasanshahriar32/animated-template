/** opening: three panels side by side: the headline with a button, a batch ticket and a photo of a batch leaving the drum (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" className="opening">
      <div className="opening__second">
        <div className="opening__col">
          <span className="opening__fill" aria-hidden="true" />
          {" "}
          <div className="opening__say">
            <h1>
              <span className="m-text-4">Roasted on Thursday,</span>
              <span className="m-text-2">on your shelf</span>
              <span className="m-text-4">by Friday morning</span>
            </h1>
            <div className="opening__say-foot">
              <p className="m-text">Every bag leaves the drum with a ticket: the batch, the farm and the minute we dropped it into the cooling tray. Nothing stays on our shelf longer than three weeks — after that it becomes the counter's batch brew.</p>
              {" "}
              <a className="m-btn-2" href="#beans">
                <span className="m-btn-2__label">This week's beans</span>
              </a>
            </div>
          </div>
        </div>
        <div className="opening__col opening__ticket">
          <span className="opening__fill" aria-hidden="true" />
          {" "}
          <div>
            <h3 className="m-text-5">Batch ticket 214</h3>
            <dl>
              <div>
                <dt className="m-text-4">Farm</dt>
                <dd className="m-text-6">Gatare washing station, Rwanda</dd>
              </div>
              <div>
                <dt className="m-text-4">Process</dt>
                <dd className="m-text-6">Washed, dried on raised beds</dd>
              </div>
              <div>
                <dt className="m-text-4">In the drum</dt>
                <dd className="m-text-6">12 kg, 11 min 40 s</dd>
              </div>
              <div>
                <dt className="m-text-4">Dropped</dt>
                <dd className="m-text-6">Thursday, 7:52 am</dd>
              </div>
              <div>
                <dt className="m-text-4">In the cup</dt>
                <dd className="m-text-6">Blackcurrant, cocoa nib, brown sugar</dd>
              </div>
            </dl>
          </div>
        </div>
        <div className="opening__col opening__drop">
          <span className="opening__fill" aria-hidden="true" />
          {" "}
          <img fetchPriority="high" srcSet="https://images.unsplash.com/photo-1621267714769-1ad1508a6bd6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8Y29mZmVlJTIwcm9hc3RpbmclMjBkcnVtfGVufDF8MHx8fDE3OTE1Njc3NTV8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=500&q=60 500w, https://images.unsplash.com/photo-1621267714769-1ad1508a6bd6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8Y29mZmVlJTIwcm9hc3RpbmclMjBkcnVtfGVufDF8MHx8fDE3OTE1Njc3NTV8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=830&q=60 830w" sizes="(max-width: 767px) 166px, 65vw" src="https://images.unsplash.com/photo-1621267714769-1ad1508a6bd6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8Y29mZmVlJTIwcm9hc3RpbmclMjBkcnVtfGVufDF8MHx8fDE3OTE1Njc3NTV8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=830&q=60" alt="Freshly roasted beans pouring from the drum into the cooling tray" width="1600" height="1067" loading="lazy" />
          {" "}
          <p className="m-text-4">Batch 214 leaving the drum. The tray stirs it cool in four minutes.</p>
        </div>
      </div>
    </section>
  );
}
