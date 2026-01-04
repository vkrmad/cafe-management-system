import prisma from '../config/database';
import { calculateInvoiceAmounts, generateInvoiceNumber } from '../utils/invoiceGenerator';

const getAll = async () => {
  return await prisma.invoice.findMany({
    include: {
      order: {
        include: {
          orderItems: {
            include: {
              menuItem: true,
            },
          },
        },
      },
    },
    orderBy: { createdAt: 'desc' },
  });
};

const getById = async (id: string) => {
  const invoice = await prisma.invoice.findUnique({
    where: { id },
    include: {
      order: {
        include: {
          orderItems: {
            include: {
              menuItem: true,
            },
          },
        },
      },
    },
  });

  if (!invoice) {
    throw new Error('Invoice not found');
  }

  return invoice;
};

const generateFromOrder = async (orderId: string, discount: number = 0) => {
  // Check if invoice already exists
  const existingInvoice = await prisma.invoice.findUnique({
    where: { orderId },
  });

  if (existingInvoice) {
    throw new Error('Invoice already exists for this order');
  }

  // Get order with items
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: {
      orderItems: {
        include: {
          menuItem: true,
        },
      },
    },
  });

  if (!order) {
    throw new Error('Order not found');
  }

  // Calculate invoice amounts using utility
  const { subtotal, cgst, sgst, total } = calculateInvoiceAmounts(
    order.totalAmount,
    discount
  );

  // Create invoice
  const invoice = await prisma.invoice.create({
    data: {
      invoiceNumber: generateInvoiceNumber(),
      orderId,
      subtotal,
      cgst,
      sgst,
      discount,
      total,
    },
    include: {
      order: {
        include: {
          orderItems: {
            include: {
              menuItem: true,
            },
          },
        },
      },
    },
  });

  return invoice;
};

export const invoiceService = {
  getAll,
  getById,
  generateFromOrder,
};

