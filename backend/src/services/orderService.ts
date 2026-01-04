import prisma from '../config/database';
import { OrderType, OrderStatus, Platform } from '@prisma/client';

export interface CreateOrderData {
  type: OrderType;
  tableNumber?: string;
  customerName?: string;
  customerPhone?: string;
  deliveryAddress?: string;
  notes?: string;
  items: Array<{
    menuItemId: string;
    quantity: number;
  }>;
}

export interface OrderFilters {
  status?: OrderStatus;
  type?: OrderType;
  platform?: Platform;
}

const generateOrderNumber = (): string => {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `ORD-${timestamp}-${random}`;
};

const getAll = async (filters: OrderFilters = {}) => {
  const where: any = {};

  if (filters.status) {
    where.status = filters.status;
  }

  if (filters.type) {
    where.type = filters.type;
  }

  if (filters.platform) {
    where.platform = filters.platform;
  }

  return await prisma.order.findMany({
    where,
    include: {
      orderItems: {
        include: {
          menuItem: true,
        },
      },
    },
    orderBy: { createdAt: 'desc' },
  });
};

const getById = async (id: string) => {
  const order = await prisma.order.findUnique({
    where: { id },
    include: {
      orderItems: {
        include: {
          menuItem: true,
        },
      },
      invoice: true,
    },
  });

  if (!order) {
    throw new Error('Order not found');
  }

  return order;
};

const create = async (data: CreateOrderData) => {
  const { items, ...orderData } = data;

  // Validate menu items and calculate total
  let totalAmount = 0;
  const orderItemsData = [];

  for (const item of items) {
    const menuItem = await prisma.menuItem.findUnique({
      where: { id: item.menuItemId },
    });

    if (!menuItem) {
      throw new Error(`Menu item with id ${item.menuItemId} not found`);
    }

    if (!menuItem.available) {
      throw new Error(`Menu item ${menuItem.name} is not available`);
    }

    const itemTotal = menuItem.price * item.quantity;
    totalAmount += itemTotal;

    orderItemsData.push({
      menuItemId: item.menuItemId,
      quantity: item.quantity,
      price: menuItem.price,
    });
  }

  // Create order
  const order = await prisma.order.create({
    data: {
      ...orderData,
      orderNumber: generateOrderNumber(),
      totalAmount,
      orderItems: {
        create: orderItemsData,
      },
    },
    include: {
      orderItems: {
        include: {
          menuItem: true,
        },
      },
    },
  });

  return order;
};

const updateStatus = async (id: string, status: OrderStatus) => {
  const order = await prisma.order.findUnique({
    where: { id },
  });

  if (!order) {
    throw new Error('Order not found');
  }

  return await prisma.order.update({
    where: { id },
    data: { status },
    include: {
      orderItems: {
        include: {
          menuItem: true,
        },
      },
    },
  });
};

const cancel = async (id: string) => {
  const order = await prisma.order.findUnique({
    where: { id },
  });

  if (!order) {
    throw new Error('Order not found');
  }

  if (order.status === 'COMPLETED') {
    throw new Error('Cannot cancel a completed order');
  }

  return await prisma.order.update({
    where: { id },
    data: { status: 'CANCELLED' },
    include: {
      orderItems: {
        include: {
          menuItem: true,
        },
      },
    },
  });
};

export const orderService = {
  getAll,
  getById,
  create,
  updateStatus,
  cancel,
};

