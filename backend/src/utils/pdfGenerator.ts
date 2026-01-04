import PDFDocument from 'pdfkit';
import { Invoice } from '@prisma/client';

interface InvoiceWithOrder extends Invoice {
  order: {
    orderNumber: string;
    customerName?: string | null;
    customerPhone?: string | null;
    deliveryAddress?: string | null;
    orderItems: Array<{
      quantity: number;
      price: number;
      menuItem: {
        name: string;
      };
    }>;
  };
}

export const generateInvoicePDF = (invoice: InvoiceWithOrder): Promise<Buffer> => {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({ margin: 50 });
      const chunks: Buffer[] = [];

      doc.on('data', (chunk) => chunks.push(chunk));
      doc.on('end', () => resolve(Buffer.concat(chunks)));
      doc.on('error', reject);

      // Header
      doc.fontSize(20).text('INVOICE', { align: 'center' });
      doc.moveDown();

      // Invoice details
      doc.fontSize(12);
      doc.text(`Invoice Number: ${invoice.invoiceNumber}`, { continued: true });
      doc.text(`Date: ${new Date(invoice.createdAt).toLocaleDateString()}`, {
        align: 'right',
      });
      doc.moveDown();

      doc.text(`Order Number: ${invoice.order.orderNumber}`);
      if (invoice.order.customerName) {
        doc.text(`Customer: ${invoice.order.customerName}`);
      }
      if (invoice.order.customerPhone) {
        doc.text(`Phone: ${invoice.order.customerPhone}`);
      }
      if (invoice.order.deliveryAddress) {
        doc.text(`Address: ${invoice.order.deliveryAddress}`);
      }
      doc.moveDown();

      // Items table
      doc.fontSize(14).text('Items:', { underline: true });
      doc.moveDown(0.5);

      // Table header
      doc.fontSize(10);
      doc.text('Item', 50, doc.y);
      doc.text('Qty', 300, doc.y);
      doc.text('Price', 350, doc.y);
      doc.text('Total', 420, doc.y);
      doc.moveTo(50, doc.y + 5).lineTo(500, doc.y + 5).stroke();
      doc.moveDown();

      // Items
      invoice.order.orderItems.forEach((item) => {
        const itemTotal = item.quantity * item.price;
        doc.text(item.menuItem.name, 50);
        doc.text(item.quantity.toString(), 300);
        doc.text(`₹${item.price.toFixed(2)}`, 350);
        doc.text(`₹${itemTotal.toFixed(2)}`, 420);
        doc.moveDown();
      });

      doc.moveDown();

      // Totals
      doc.moveTo(300, doc.y).lineTo(500, doc.y).stroke();
      doc.moveDown(0.5);

      doc.fontSize(11);
      doc.text('Subtotal:', 300, doc.y);
      doc.text(`₹${invoice.subtotal.toFixed(2)}`, 420, doc.y, { align: 'right' });
      doc.moveDown();

      if (invoice.discount > 0) {
        doc.text('Discount:', 300, doc.y);
        doc.text(`-₹${invoice.discount.toFixed(2)}`, 420, doc.y, { align: 'right' });
        doc.moveDown();
      }

      doc.text('CGST (2.5%):', 300, doc.y);
      doc.text(`₹${invoice.cgst.toFixed(2)}`, 420, doc.y, { align: 'right' });
      doc.moveDown();

      doc.text('SGST (2.5%):', 300, doc.y);
      doc.text(`₹${invoice.sgst.toFixed(2)}`, 420, doc.y, { align: 'right' });
      doc.moveDown();

      doc.moveTo(300, doc.y).lineTo(500, doc.y).stroke();
      doc.moveDown(0.5);

      doc.fontSize(14).font('Helvetica-Bold');
      doc.text('Total:', 300, doc.y);
      doc.text(`₹${invoice.total.toFixed(2)}`, 420, doc.y, { align: 'right' });

      doc.end();
    } catch (error) {
      reject(error);
    }
  });
};

