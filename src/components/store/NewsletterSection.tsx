import type { ReactElement } from 'react';
import { Show, SignUpButton } from '@clerk/react';

interface NewsletterSectionProps {
  onViewOrders: () => void;
}

export default function NewsletterSection({ onViewOrders }: NewsletterSectionProps): ReactElement {
  return (
    <section className="newsletter-section">
      <div><p className="eyebrow">MANTÉN EL PASO</p><h2>EL PRÓXIMO DROP<br />TE <em>ESPERA.</em></h2></div>
      <div className="newsletter-copy">
        <p>Novedades, lanzamientos y pares que merecen estar en tu radar. Sin ruido; solo lo bueno.</p>
        <Show when="signed-out"><SignUpButton mode="modal"><button className="button-primary">CREAR MI CUENTA <span>↗</span></button></SignUpButton></Show>
        <Show when="signed-in"><button className="button-primary" onClick={onViewOrders}>VER MIS PEDIDOS <span>↗</span></button></Show>
      </div>
    </section>
  );
}
