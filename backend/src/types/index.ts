import { Request } from 'express';
import { User, Role, Platform } from '@prisma/client';

export interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: Role;
  };
}

export interface PlatformWebhookPayload {
  order_id: string;
  items: Array<{
    name: string;
    quantity: number;
    price: number;
  }>;
  customer: {
    name: string;
    phone: string;
  };
  delivery_address?: string;
  total_amount: number;
}

