export interface MenuItem {
  id: string;
  name: string;
  description?: string | null;
  price: number;
  category: Category;
  image?: string | null;
  available: boolean;
  createdAt: string;
}

export type Category = 'BEVERAGES' | 'FOOD' | 'DESSERTS' | 'SNACKS';

export type OrderType = 'DINE_IN' | 'TAKEAWAY' | 'ONLINE';
export type OrderStatus = 'PENDING' | 'CONFIRMED' | 'PREPARING' | 'READY' | 'COMPLETED' | 'CANCELLED';
export type Platform = 'SWIGGY' | 'ZOMATO' | 'MAGICPIN';

export interface OrderItem {
  id: string;
  orderId: string;
  menuItemId: string;
  menuItem: MenuItem;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  type: OrderType;
  status: OrderStatus;
  tableNumber?: string | null;
  totalAmount: number;
  platform?: Platform | null;
  platformOrderId?: string | null;
  customerName?: string | null;
  customerPhone?: string | null;
  deliveryAddress?: string | null;
  notes?: string | null;
  createdAt: string;
  updatedAt: string;
  orderItems: OrderItem[];
  invoice?: Invoice | null;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  orderId: string;
  order: Order;
  subtotal: number;
  cgst: number;
  sgst: number;
  discount: number;
  total: number;
  createdAt: string;
}

