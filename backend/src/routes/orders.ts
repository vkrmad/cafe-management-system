import express from 'express';
import { orderService } from '../services/orderService';
import { authenticate } from '../middleware/authMiddleware';
import { OrderStatus, OrderType, Platform } from '@prisma/client';

const router = express.Router();

// Get all orders (with filters)
router.get('/', authenticate, async (req, res, next) => {
  try {
    const filters: any = {};

    if (req.query.status) {
      filters.status = req.query.status as OrderStatus;
    }

    if (req.query.type) {
      filters.type = req.query.type as OrderType;
    }

    if (req.query.platform) {
      filters.platform = req.query.platform as Platform;
    }

    const orders = await orderService.getAll(filters);
    res.json(orders);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Get single order
router.get('/:id', authenticate, async (req, res, next) => {
  try {
    const order = await orderService.getById(req.params.id);
    res.json(order);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
});

// Create order
router.post('/', authenticate, async (req, res, next) => {
  try {
    const order = await orderService.create(req.body);
    res.status(201).json(order);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// Update order status
router.patch('/:id/status', authenticate, async (req, res, next) => {
  try {
    const { status } = req.body;
    const order = await orderService.updateStatus(req.params.id, status);
    res.json(order);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// Cancel order
router.delete('/:id', authenticate, async (req, res, next) => {
  try {
    const order = await orderService.cancel(req.params.id);
    res.json(order);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

export default router;

