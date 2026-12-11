/** process: six steps in a horizontal row (wedge, throw, trim, bisque, glaze, fire) with a rule that fills (animation: scene:process) */
export default function Process() {
  return (
    <section id="process" data-8b-section="process" aria-labelledby="process-title">
      <div className="pr-pin">
        <div className="pr-head cols">
          <h2 className="pr-title m-text-2" id="process-title">Mud to table in six steps</h2>
          <p className="pr-lead m-text">Every Fettle piece goes through the same six steps and two firings. It takes about three weeks, and none of it can be hurried.</p>
        </div>
        <ol className="pr-track" data-8b-items=":scope > .pr-step">
          <li className="pr-step">
            <div className="pr-step__photo">
              <img src="https://images.unsplash.com/photo-1609881583306-39c8b7eea68b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHdlZGdpbmclMjBjbGF5fGVufDF8MHx8fDE3OTE0MTQ0NTh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=650&q=60" alt="Hands pressing a block of clay on a workbench" width="1600" height="1067" loading="lazy" />
            </div>
            <p className="m-text-4">Step 1</p>
            <h3 className="m-text-6">Wedge</h3>
            <p className="m-text-5">Each block is kneaded on a canvas bench to push out trapped air, so nothing cracks or bursts in the kiln.</p>
          </li>
          <li className="pr-step">
            <div className="pr-step__photo">
              <img src="https://images.unsplash.com/photo-1771523350747-638a89667c8f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8aGFuZHMlMjBwb3R0ZXJ5JTIwd2hlZWx8ZW58MXwxfHx8MTc5MTQxNDQ1MXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=580&q=60" alt="Clay-covered hands raising a pot on the wheel" width="1600" height="2400" loading="lazy" />
            </div>
            <p className="m-text-4">Step 2</p>
            <h3 className="m-text-6">Throw</h3>
            <p className="m-text-5">The clay is centred on the wheel, opened and pulled up into a cylinder, then shaped into a bowl, cup or plate.</p>
          </li>
          <li className="pr-step">
            <div className="pr-step__photo">
              <img src="https://images.unsplash.com/photo-1609881582441-7c9385db15c3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTV8fHBvdHRlcnklMjBjbGFzc3xlbnwxfDB8fHwxNzkxNDE0NDc5fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=650&q=60" alt="A potter trimming the foot of a terracotta piece on the wheel" width="1600" height="1067" loading="lazy" />
            </div>
            <p className="m-text-4">Step 3</p>
            <h3 className="m-text-6">Trim</h3>
            <p className="m-text-5">Leather-hard pieces go back on the wheel upside down to cut a clean foot ring and lose extra weight.</p>
          </li>
          <li className="pr-step">
            <div className="pr-step__photo">
              <img src="https://images.unsplash.com/photo-1740478949628-ff562c3c3923?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Z2xhemluZyUyMGNlcmFtaWNzfGVufDF8MHx8fDE3OTE0MTQ0NjF8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=680&q=60" alt="A pile of pale unglazed dishes after the first firing" width="1600" height="1028" loading="lazy" />
            </div>
            <p className="m-text-4">Step 4</p>
            <h3 className="m-text-6">Bisque</h3>
            <p className="m-text-5">A first, slow firing to 1000°C turns dry clay into porous bisque that can soak up glaze.</p>
          </li>
          <li className="pr-step">
            <div className="pr-step__photo">
              <img src="https://images.unsplash.com/photo-1599958336382-c6a7c598925c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Z2xhemluZyUyMGNlcmFtaWNzfGVufDF8MHx8fDE3OTE0MTQ0NjF8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=640&q=60" alt="A potter brushing glaze onto a white mug" width="1600" height="1092" loading="lazy" />
            </div>
            <p className="m-text-4">Step 5</p>
            <h3 className="m-text-6">Glaze</h3>
            <p className="m-text-5">Pieces are dipped by hand in one of our house glazes; each foot is waxed so it never sticks to the kiln shelf.</p>
          </li>
          <li className="pr-step">
            <div className="pr-step__photo">
              <img src="https://images.unsplash.com/photo-1510616443155-dbf131a55805?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8a2lsbnxlbnwxfDB8fHwxNzkxNDE0NTQzfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=650&q=60" alt="Red flames filling the dark inside of a kiln" width="1600" height="1067" loading="lazy" />
            </div>
            <p className="m-text-4">Step 6</p>
            <h3 className="m-text-6">Fire</h3>
            <p className="m-text-5">The glaze firing runs overnight to 1240°C. We open the kiln the next afternoon, never sooner.</p>
          </li>
        </ol>
        <div className="pr-rule" aria-hidden="true">
          <span />
        </div>
      </div>
    </section>
  );
}
