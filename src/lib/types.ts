export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string | null;
  stock: number | null;
}

export interface Paginated<T> {
  items: T[];
  page: number;
  lastPage: number;
  total: number;
}

export interface OrderItem {
  name: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  status: string;
  total: number;
  createdAt: string | null;
  items: OrderItem[];
}

export interface CartLine {
  productId: string;
  quantity: number;
}

/** Estado devuelto por los Server Actions de autenticación */
export interface FormState {
  error?: string;
  fieldErrors?: Record<string, string[]>;
}

/** Estado devuelto por el Server Action de checkout */
export interface CheckoutState {
  error?: string;
}
