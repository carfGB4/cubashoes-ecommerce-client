import { z } from 'zod';
import type {
  AdminOrder, AdminProduct, CartItem, CreatedOrder, CustomerOrder, OrderStatusUpdate, Product, ShippingAddress,
} from '../types/domain.js';
import type {
  AdminOrdersResponse, AdminProductResponse, AdminProductsResponse, BrandsResponse, CreateOrderResponse,
  MessageResponse, MyOrdersResponse, OrderStatusResponse, ProductListResponse,
} from '../types/api.js';

/**
 * Esquemas de validación en tiempo de ejecución (Zod). Cada uno está anotado con
 * `z.ZodType<Interfaz>`: si una interfaz y su esquema divergen, no compila.
 */

const orderStatus = z.enum(['pending', 'processing', 'shipped', 'delivered', 'cancelled']);

const productObject = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
  brand: z.string(),
  category: z.string(),
  condition: z.enum(['nuevo', 'uso']),
  description: z.string(),
  price: z.string(),
  compare_at_price: z.string().nullable(),
  stock: z.number(),
  sizes: z.array(z.string()),
  colors: z.array(z.string()),
  image_url: z.string(),
  featured: z.boolean(),
  created_at: z.string(),
});

export const productSchema: z.ZodType<Product> = productObject;

export const adminProductSchema: z.ZodType<AdminProduct> = productObject.extend({
  active: z.boolean(),
  updated_at: z.string(),
});

export const cartSchema: z.ZodType<CartItem[]> = z.array(
  z.object({ product: productSchema, size: z.string(), quantity: z.number() }),
);

const shippingAddress: z.ZodType<Partial<ShippingAddress>> = z.object({
  name: z.string().optional(),
  phone: z.string().optional(),
  address: z.string().optional(),
  notes: z.string().optional(),
});

const unitPrice = z.union([z.number(), z.string()]);

const customerOrder: z.ZodType<CustomerOrder> = z.object({
  id: z.string(),
  status: orderStatus,
  total: z.string(),
  shipping_address: shippingAddress,
  created_at: z.string(),
  items: z.array(z.object({
    product_name: z.string(),
    product_image: z.string(),
    selected_size: z.string(),
    unit_price: unitPrice,
    quantity: z.number(),
  })),
});

const adminOrder: z.ZodType<AdminOrder> = z.object({
  id: z.string(),
  clerk_user_id: z.string(),
  status: orderStatus,
  subtotal: z.string(),
  total: z.string(),
  shipping_address: shippingAddress,
  created_at: z.string(),
  items: z.array(z.object({
    product_name: z.string(),
    selected_size: z.string(),
    unit_price: unitPrice,
    quantity: z.number(),
  })),
});

const createdOrder: z.ZodType<CreatedOrder> = z.object({
  id: z.string(),
  status: orderStatus,
  total: z.string(),
  created_at: z.string(),
});

const orderStatusUpdate: z.ZodType<OrderStatusUpdate> = z.object({ id: z.string(), status: orderStatus });

/* ---- Respuestas ---- */

export const productListResponseSchema: z.ZodType<ProductListResponse> = z.object({
  products: z.array(productSchema),
  total: z.number(),
  page: z.number(),
  pages: z.number(),
});

export const brandsResponseSchema: z.ZodType<BrandsResponse> = z.object({ brands: z.array(z.string()) });

export const createOrderResponseSchema: z.ZodType<CreateOrderResponse> = z.object({
  order: createdOrder,
  message: z.string(),
});

export const myOrdersResponseSchema: z.ZodType<MyOrdersResponse> = z.object({ orders: z.array(customerOrder) });

export const adminProductsResponseSchema: z.ZodType<AdminProductsResponse> = z.object({
  products: z.array(adminProductSchema),
});

export const adminProductResponseSchema: z.ZodType<AdminProductResponse> = z.object({ product: adminProductSchema });

export const adminOrdersResponseSchema: z.ZodType<AdminOrdersResponse> = z.object({ orders: z.array(adminOrder) });

export const orderStatusResponseSchema: z.ZodType<OrderStatusResponse> = z.object({ order: orderStatusUpdate });

export const messageResponseSchema: z.ZodType<MessageResponse> = z.object({ message: z.string() });
