import type { ReactElement } from 'react';
import type { View } from '../../types/ui.js';

interface FooterProps {
  onNavigate: (view: View) => void;
}

export default function Footer({ onNavigate }: FooterProps): ReactElement {
  return (
    <footer className="site-footer">
      <div className="footer-top"><div className="footer-brand"><span className="brand-mark">CS</span><div><strong>CUBA<span>SHOES</span></strong><p>CALZADO CON CARÁCTER.</p></div></div><p className="footer-manifesto">NO ES SOLO LO QUE LLEVAS.<br /><em>ES CÓMO LO CAMINAS.</em></p><button className="footer-up" onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }}>↑</button></div>
      <div className="footer-bottom"><span>© 2026 CUBASHOES. TODOS LOS DERECHOS RESERVADOS.</span><button onClick={() => { onNavigate('store'); }}>TIENDA</button><span>DISEÑADO PARA CAMINAR DIFERENTE.</span></div>
    </footer>
  );
}
