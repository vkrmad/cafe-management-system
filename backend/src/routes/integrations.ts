import express from 'express';
import { integrationService } from '../services/integrationService';
import { authenticate } from '../middleware/authMiddleware';
import { Platform, PlatformWebhookPayload } from '../types';

const router = express.Router();

// Swiggy webhook
router.post('/swiggy/webhook', async (req, res, next) => {
  try {
    const order = await integrationService.handlePlatformOrder(
      'SWIGGY',
      req.body as PlatformWebhookPayload
    );
    res.status(201).json({ message: 'Order received', order });
  } catch (error: any) {
    console.error('Swiggy webhook error:', error);
    res.status(400).json({ error: error.message });
  }
});

// Zomato webhook
router.post('/zomato/webhook', async (req, res, next) => {
  try {
    const order = await integrationService.handlePlatformOrder(
      'ZOMATO',
      req.body as PlatformWebhookPayload
    );
    res.status(201).json({ message: 'Order received', order });
  } catch (error: any) {
    console.error('Zomato webhook error:', error);
    res.status(400).json({ error: error.message });
  }
});

// Magicpin webhook
router.post('/magicpin/webhook', async (req, res, next) => {
  try {
    const order = await integrationService.handlePlatformOrder(
      'MAGICPIN',
      req.body as PlatformWebhookPayload
    );
    res.status(201).json({ message: 'Order received', order });
  } catch (error: any) {
    console.error('Magicpin webhook error:', error);
    res.status(400).json({ error: error.message });
  }
});

// Get all platform orders
router.get('/platform-orders', authenticate, async (req, res, next) => {
  try {
    const orders = await integrationService.getPlatformOrders();
    res.json(orders);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Accept platform order
router.patch('/platform-orders/:id/accept', authenticate, async (req, res, next) => {
  try {
    const order = await integrationService.acceptPlatformOrder(req.params.id);
    res.json(order);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// Reject platform order
router.patch('/platform-orders/:id/reject', authenticate, async (req, res, next) => {
  try {
    const order = await integrationService.rejectPlatformOrder(req.params.id);
    res.json(order);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

export default router;

