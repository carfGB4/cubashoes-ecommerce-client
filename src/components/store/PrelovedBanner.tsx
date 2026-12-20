import type { ReactElement } from 'react';

interface PrelovedBannerProps {
  onDiscover: () => void;
}

export default function PrelovedBanner({ onDiscover }: PrelovedBannerProps): ReactElement {
  return (
    <section className="preloved-banner">
      <div className="preloved-mark">RE<br />:USE</div>
      <div>
        <p className="eyebrow">MÁS QUE UN PAR NUEVO</p>
        <h2>EL ESTILO NO<br />TIENE <em>FECHA</em></h2>
        <p>Modelos pre-loved, revisados y listos para seguir sumando historias. Menos desperdicio, más personalidad.</p>
        <button className="button-light" onClick={onDiscover}>DESCUBRIR PRE-LOVED ↗</button>
      </div>
      <div className="preloved-orbit"><div className="orbit-ring" /><span>SECOND LIFE<br />FIRST CLASS<br /><b>✳</b></span></div>
    </section>
  );
}
