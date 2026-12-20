import type { CSSProperties } from 'react';

/** table: a two-word giant heading and one sentence with five small photos set into it, then a short note */
export default function Table() {
  return (
    <section id="table" className="g-dark l-chevrons" data-8b-section="table">
      <h2 className="m-text-2 tb-title">
        <span className="tb-line" style={{ '--len': "8" } as CSSProperties} data-8b-motion="drift" data-drift="-1">One long</span>
        <span className="tb-line" style={{ '--len': "5" } as CSSProperties} data-8b-motion="drift" data-drift="1">table</span>
      </h2>
      <div className="tb-body l-wrap">
        <p className="m-text-3 tb-sentence" data-8b-motion="fill" data-8b-split="words">Strangers <img className="tb-pic" data-8b-motion="slap" src="https://images.unsplash.com/photo-1769440978639-522c9cde23db?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8ZnJpZW5kcyUyMGVhdGluZyUyMHN0cmVldCUyMGZvb2QlMjBuaWdodHxlbnwxfDB8fHwxNzkxNDY2NzkxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=110&q=60" width="1600" height="1067" loading="lazy" alt="" style={{ '--slap-rotate-from': "12deg", '--slap-rotate-to': "-4deg", '--slap-delay': "0s" } as CSSProperties} /> share the benches, <img className="tb-pic" data-8b-motion="slap" src="https://images.unsplash.com/photo-1763994682229-39f831c9bfad?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8ZnJpZW5kcyUyMGVhdGluZyUyMHN0cmVldCUyMGZvb2QlMjBuaWdodHxlbnwxfDB8fHwxNzkxNDY2NzkxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=110&q=60" width="1600" height="1067" loading="lazy" alt="" style={{ '--slap-rotate-from': "21deg", '--slap-rotate-to': "5deg", '--slap-delay': "0.08s" } as CSSProperties} /> trade a bite of bao for a taco, <img className="tb-pic" data-8b-motion="slap" src="https://images.unsplash.com/photo-1643244233931-5c7b13671b71?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8aGFuZCUyMGhvbGRpbmclMjB0YWNvfGVufDF8MHx8fDE3OTE0NjY3OTN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=110&q=60" width="1600" height="1067" loading="lazy" alt="" style={{ '--slap-rotate-from': "12deg", '--slap-rotate-to': "-4deg", '--slap-delay': "0.16s" } as CSSProperties} /> argue about the best churro <img className="tb-pic" data-8b-motion="slap" src="https://images.unsplash.com/photo-1638689253215-0e730f5b9e1e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8aGFuZCUyMGhvbGRpbmclMjB0YWNvfGVufDF8MHx8fDE3OTE0NjY3OTN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=110&q=60" width="1600" height="1067" loading="lazy" alt="" style={{ '--slap-rotate-from': "21deg", '--slap-rotate-to': "5deg", '--slap-delay': "0.24s" } as CSSProperties} /> and leave <img className="tb-pic" data-8b-motion="slap" src="https://images.unsplash.com/photo-1785336526581-1f45670c6dbb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8ZHJpbmtzJTIwZnJpZW5kcyUyMG91dGRvb3IlMjBuaWdodCUyMHN0cmluZyUyMGxpZ2h0c3xlbnwxfDB8fHwxNzkxNDY2Nzk4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=110&q=60" width="1600" height="1067" loading="lazy" alt="" style={{ '--slap-rotate-from': "12deg", '--slap-rotate-to': "-4deg", '--slap-delay': "0s" } as CSSProperties} /> knowing each other's names.</p>
        <p className="m-text tb-note">Two hundred seats under festoon lights, wiped down between sittings. Nobody owns a bench here: if there is a gap, squeeze in.</p>
        <div className="l-burst tb-burst" aria-hidden="true" />
      </div>
    </section>
  );
}
