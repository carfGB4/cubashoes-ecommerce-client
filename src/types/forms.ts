/** Estado del formulario de producto (todo texto, tal como lo edita el usuario). */
export interface ProductFormState {
  name: string;
  brand: string;
  category: string;
  condition: string;
  description: string;
  price: string;
  compare_at_price: string;
  stock: string;
  sizes: string;
  colors: string;
  image_url: string;
  featured: boolean;
  active: boolean;
}

export interface SaveProductInput {
  id: string | null;
  form: ProductFormState;
  file: File | null;
}
