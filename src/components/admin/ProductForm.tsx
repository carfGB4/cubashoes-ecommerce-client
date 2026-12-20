import { useEffect, useMemo, useState } from 'react';
import type { ChangeEvent, ReactElement, SubmitEvent } from 'react';
import { ADMIN_CATEGORIES, EMPTY_PRODUCT_FORM } from '../../config/constants.js';
import type { AdminProduct } from '../../types/domain.js';
import type { ProductFormState, SaveProductInput } from '../../types/forms.js';
import { imageUrl } from '../../utils/format.js';

interface ProductFormProps {
  editingProduct: AdminProduct | null;
  onSave: (input: SaveProductInput) => Promise<boolean>;
  onCancel: () => void;
}

type TextFieldKey = Exclude<keyof ProductFormState, 'featured' | 'active'>;
type FieldChangeEvent = ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>;

function formFromProduct(product: AdminProduct | null): ProductFormState {
  if (!product) return EMPTY_PRODUCT_FORM;
  return {
    name: product.name, brand: product.brand, category: product.category, condition: product.condition,
    description: product.description, price: product.price, compare_at_price: product.compare_at_price ?? '',
    stock: String(product.stock), sizes: product.sizes.join(', '), colors: product.colors.join(', '),
    image_url: product.image_url, featured: product.featured, active: product.active,
  };
}

/** Se monta con `key` distinta al cambiar de producto en edición, así su estado siempre arranca limpio. */
export default function ProductForm({ editingProduct, onSave, onCancel }: ProductFormProps): ReactElement {
  const [form, setForm] = useState<ProductFormState>(() => formFromProduct(editingProduct));
  const [file, setFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const editingId = editingProduct?.id ?? null;

  const previewUrl = useMemo(() => (file ? URL.createObjectURL(file) : null), [file]);
  useEffect(() => () => { if (previewUrl) URL.revokeObjectURL(previewUrl); }, [previewUrl]);

  const changeField = <K extends keyof ProductFormState>(key: K, value: ProductFormState[K]): void => {
    setForm((current) => ({ ...current, [key]: value }));
  };
  const field = (key: TextFieldKey): { value: string; onChange: (event: FieldChangeEvent) => void } => ({
    value: form[key],
    onChange: (event) => { changeField(key, event.target.value); },
  });

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    setSaving(true);
    const saved = await onSave({ id: editingId, form, file });
    setSaving(false);
    if (saved) { setForm(EMPTY_PRODUCT_FORM); setFile(null); }
  }

  return (
    <section className="admin-editor" id="product-editor">
      <div className="admin-section-title"><p className="eyebrow">{editingId ? 'EDITAR MODELO' : 'NUEVA INCORPORACIÓN'}</p><h2>{editingId ? 'ACTUALIZA EL PAR.' : 'AÑADE UN PAR.'}</h2></div>
      <form onSubmit={(event) => void handleSubmit(event)} className="product-form">
        <div className="form-two"><label>NOMBRE DEL MODELO<input required {...field('name')} placeholder="Ej. Air Max 90" /></label><label>MARCA<input required {...field('brand')} placeholder="Nike, Adidas..." /></label></div>
        <div className="form-three">
          <label>CATEGORÍA<select {...field('category')}>{ADMIN_CATEGORIES.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label>ESTADO<select {...field('condition')}><option value="nuevo">Nuevo</option><option value="uso">Uso / Pre-loved</option></select></label>
          <label>STOCK<input required type="number" min="0" {...field('stock')} /></label>
        </div>
        <label>DESCRIPCIÓN<textarea rows={4} {...field('description')} placeholder="Materiales, detalles, estado, historia del modelo..." /></label>
        <div className="form-three">
          <label>PRECIO · USD<input required type="number" min="0.01" step="0.01" {...field('price')} placeholder="0.00" /></label>
          <label>PRECIO ANTERIOR<input type="number" min="0" step="0.01" {...field('compare_at_price')} placeholder="Opcional" /></label>
          <label>TALLAS<input {...field('sizes')} placeholder="39, 40, 41..." /></label>
        </div>
        <label>COLORES<input {...field('colors')} placeholder="Negro, Blanco, Rojo..." /></label>
        <div className="form-photo-block">
          <div>
            <span className="filter-label">FOTOGRAFÍA DEL PRODUCTO</span>
            <p>JPG, PNG, WEBP o AVIF · máximo 8 MB</p>
            <label className="upload-button">{file ? 'CAMBIAR ARCHIVO' : 'SUBIR FOTOGRAFÍA ↗'}<input type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={(event) => { setFile(event.target.files?.[0] ?? null); }} /></label>
          </div>
          <div className="photo-preview">
            {previewUrl ? <img src={previewUrl} alt="Vista previa" /> : form.image_url ? <img src={imageUrl(form.image_url)} alt="Imagen del producto" /> : <span>PREVIEW<br />/ PHOTO</span>}
          </div>
        </div>
        <label>O URL DE IMAGEN<input {...field('image_url')} placeholder="https://..." /></label>
        <div className="form-checks">
          <label><input type="checkbox" checked={form.featured} onChange={(event) => { changeField('featured', event.target.checked); }} /> DESTACAR EN PORTADA</label>
          {editingId && <label><input type="checkbox" checked={form.active} onChange={(event) => { changeField('active', event.target.checked); }} /> VISIBLE EN TIENDA</label>}
        </div>
        <div className="form-actions">
          <button className="button-primary" disabled={saving}>{saving ? 'GUARDANDO...' : editingId ? 'GUARDAR CAMBIOS ↗' : 'PUBLICAR PRODUCTO ↗'}</button>
          {editingId && <button type="button" className="button-outline" onClick={onCancel}>CANCELAR</button>}
        </div>
      </form>
    </section>
  );
}
