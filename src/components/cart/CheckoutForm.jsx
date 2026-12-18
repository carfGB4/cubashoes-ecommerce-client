import { money } from '../../utils/format.js';

export default function CheckoutForm({ shipping, onShippingChange, subtotal, sending, error, canSubmit, onSubmit, onBack }) {
  const bind = (field) => ({
    value: shipping[field],
    onChange: (event) => onShippingChange({ ...shipping, [field]: event.target.value }),
  });

  return (
    <form className="checkout-form" onSubmit={onSubmit}>
      <button type="button" className="back-link" onClick={onBack}>← VOLVER A LA BOLSA</button>
      <p className="eyebrow">DATOS DE ENTREGA</p>
      <label>Nombre completo<input required {...bind('name')} placeholder="Tu nombre" /></label>
      <label>Teléfono<input required {...bind('phone')} placeholder="+53 ..." /></label>
      <label>Dirección de entrega<textarea required rows="3" {...bind('address')} placeholder="Calle, número, municipio, provincia" /></label>
      <label>Notas (opcional)<textarea rows="2" {...bind('notes')} placeholder="Referencia, horario preferido..." /></label>
      <div className="checkout-total"><span>TOTAL DEL PEDIDO</span><strong>{money(subtotal)}</strong></div>
      {error && <div className="inline-error">{error}</div>}
      <button className="button-primary checkout-submit" disabled={sending || !canSubmit}>{sending ? 'ENVIANDO...' : 'CONFIRMAR PEDIDO ↗'}</button>
      <p className="checkout-disclaimer">El pedido queda pendiente de confirmación. El pago se coordina directamente con el equipo de CubaShoes.</p>
    </form>
  );
}
