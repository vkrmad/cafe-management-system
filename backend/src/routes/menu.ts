import express from 'express';
import { menuService } from '../services/menuService';
import { authenticate, isAdmin } from '../middleware/authMiddleware';

const router = express.Router();

// Get all menu items (public)
router.get('/', async (req, res, next) => {
  try {
    const items = await menuService.getAll();
    res.json(items);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Get single menu item (public)
router.get('/:id', async (req, res, next) => {
  try {
    const item = await menuService.getById(req.params.id);
    res.json(item);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
});

// Create menu item (admin only)
router.post('/', authenticate, isAdmin, async (req, res, next) => {
  try {
    const item = await menuService.create(req.body);
    res.status(201).json(item);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// Update menu item (admin only)
router.put('/:id', authenticate, isAdmin, async (req, res, next) => {
  try {
    const item = await menuService.update(req.params.id, req.body);
    res.json(item);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
});

// Delete menu item (admin only)
router.delete('/:id', authenticate, isAdmin, async (req, res, next) => {
  try {
    const result = await menuService.remove(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
});

// Toggle availability (admin only)
router.patch('/:id/toggle', authenticate, isAdmin, async (req, res, next) => {
  try {
    const item = await menuService.toggleAvailability(req.params.id);
    res.json(item);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
});

export default router;

