import express from 'express';
import { invoiceService } from '../services/invoiceService';
import { generateInvoicePDF } from '../utils/pdfGenerator';
import { authenticate } from '../middleware/authMiddleware';

const router = express.Router();

// Get all invoices
router.get('/', authenticate, async (req, res, next) => {
  try {
    const invoices = await invoiceService.getAll();
    res.json(invoices);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Get single invoice
router.get('/:id', authenticate, async (req, res, next) => {
  try {
    const invoice = await invoiceService.getById(req.params.id);
    res.json(invoice);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
});

// Generate invoice from order
router.post('/generate', authenticate, async (req, res, next) => {
  try {
    const { orderId, discount = 0 } = req.body;
    const invoice = await invoiceService.generateFromOrder(orderId, discount);
    res.status(201).json(invoice);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// Download invoice PDF
router.get('/:id/pdf', authenticate, async (req, res, next) => {
  try {
    const invoice = await invoiceService.getById(req.params.id);
    const pdfBuffer = await generateInvoicePDF(invoice as any);

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="invoice-${invoice.invoiceNumber}.pdf"`
    );
    res.send(pdfBuffer);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;

