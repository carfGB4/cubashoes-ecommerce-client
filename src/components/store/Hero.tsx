import type { ReactElement } from 'react';

interface HeroProps {
  total: number;
  onExplore: () => void;
}

export default function Hero({ total, onExplore }: HeroProps): ReactElement {
  return (
    <section className="hero-section">
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-dot" /> DROP 01 / SELECCIÓN DE TEMPORADA</div>
        <h1>CAMINA<br />A TU <em>MANERA.</em></h1>
        <p className="hero-description">Pares con historia, actitud y personalidad. Descubre sneakers que dicen algo de ti antes de que hables.</p>
        <div className="hero-actions">
          <button className="button-primary" onClick={onExplore}>EXPLORAR CATÁLOGO <span>↘</span></button>
          <span className="hero-note">CURATED PAIRS · EVERYDAY ENERGY</span>
        </div>
        <div className="hero-stats">
          <div><strong>{total.toString().padStart(2, '0')}<sup>+</sup></strong><span>MODELOS EN CATÁLOGO</span></div>
          <div><strong>01<span className="stat-star">✳</span></strong><span>ESTILO SIN REGLAS</span></div>
          <div><strong>100<span>%</span></strong><span>ACTITUD PROPIA</span></div>
        </div>
      </div>
      <div className="hero-visual">
        <div className="hero-vertical-label">CUBA / SHOES / STREET CULTURE / 2026</div>
        <div className="hero-image-wrap">
          <img src="https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1500&q=90" alt="Sneaker de silueta urbana" />
          <div className="hero-image-overlay" />
          <div className="hero-sticker"><span>FRESH</span><strong>FROM<br />THE<br />STREET</strong><i>✳</i></div>
          <div className="hero-image-caption"><span>FIG. 001</span><span>THE DAILY ROTATION</span></div>
        </div>
        <div className="hero-scribble">find<br />your<br /><b>stride ↗</b></div>
      </div>
      <div className="hero-bottom-line"><span>01 — 06</span><span>MADE TO MOVE / BUILT TO EXPRESS</span><span>SCROLL TO DISCOVER ↓</span></div>
    </section>
  );
}
