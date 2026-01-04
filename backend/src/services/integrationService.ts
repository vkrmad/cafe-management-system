import prisma from '../config/database';
import { Platform, PlatformWebhookPayload } from '../types';
import { orderService } from './orderService';

const generateOrderNumber = (platform: string): string => {
  const platformPrefix = platform.slice(0, 3).toUpperCase();
  const timestamp = Date.now().toString(36).toUpperCase();
  return `${platformPrefix}-${timestamp}`;
};

export const handlePlatformOrder = async (
  platform: Platform,
  webhookData: PlatformWebhookPayload
) => {
  // Map platform items to menu items (simple name matching)
  const orderItems = [];

  for (const item of webhookData.items) {
    // Try to find menu item by name (case-insensitive, partial match)
    const menuItem = await prisma.menuItem.findFirst({
      where: {
        name: {
          contains: item.name,
          mode: 'insensitive',
        },
        available: true,
      },
    });

    if (menuItem) {
      orderItems.push({
        menuItemId: menuItem.id,
        quantity: item.quantity,
        price: menuItem.price, // Use menu price, not platform price
      });
    } else {
      // If item not found, skip it or log warning
      console.warn(`Menu item not found for: ${item.name}`);
    }
  }

  if (orderItems.length === 0) {
    throw new Error('No matching menu items found for this order');
  }

  // Calculate total from menu prices
  const totalAmount = orderItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Create order
  const order = await prisma.order.create({
    data: {
      orderNumber: generateOrderNumber(platform),
      type: 'ONLINE',
      status: 'PENDING',
      platform,
      platformOrderId: webhookData.order_id,
      totalAmount,
      customerName: webhookData.customer.name,
      customerPhone: webhookData.customer.phone,
      deliveryAddress: webhookData.delivery_address,
      orderItems: {
        create: orderItems,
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

const getPlatformOrders = async () => {
  return await prisma.order.findMany({
    where: {
      platform: {
        not: null,
      },
      status: {
        in: ['PENDING', 'CONFIRMED'],
      },
    },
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

const acceptPlatformOrder = async (orderId: string) => {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
  });

  if (!order) {
    throw new Error('Order not found');
  }

  if (!order.platform) {
    throw new Error('This is not a platform order');
  }

  if (order.status !== 'PENDING') {
    throw new Error('Only pending orders can be accepted');
  }

  return await orderService.updateStatus(orderId, 'CONFIRMED');
};

const rejectPlatformOrder = async (orderId: string) => {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
  });

  if (!order) {
    throw new Error('Order not found');
  }

  if (!order.platform) {
    throw new Error('This is not a platform order');
  }

  if (order.status !== 'PENDING') {
    throw new Error('Only pending orders can be rejected');
  }

  return await orderService.updateStatus(orderId, 'CANCELLED');
};

export const integrationService = {
  handlePlatformOrder,
  getPlatformOrders,
  acceptPlatformOrder,
  rejectPlatformOrder,
};

