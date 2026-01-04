export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const CATEGORIES = ['BEVERAGES', 'FOOD', 'DESSERTS', 'SNACKS'] as const;

export const ORDER_STATUSES = [
  'PENDING',
  'CONFIRMED',
  'PREPARING',
  'READY',
  'COMPLETED',
  'CANCELLED',
] as const;

export const ORDER_TYPES = ['DINE_IN', 'TAKEAWAY', 'ONLINE'] as const;

export const PLATFORMS = ['SWIGGY', 'ZOMATO', 'MAGICPIN'] as const;

