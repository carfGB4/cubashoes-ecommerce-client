import type { ReactElement } from 'react';

export default function AnnouncementBar(): ReactElement {
  return (
    <div className="announcement-bar">
      <span>CALLE, CULTURA Y BUEN CALZADO</span>
      <span className="announcement-center">NUEVOS PARES. NUEVAS HISTORIAS.</span>
      <span className="announcement-right">CUBA SHOES / 001</span>
    </div>
  );
}
