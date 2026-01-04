/**
 * Invoice Generator Utility
 * Handles GST calculations and invoice number generation
 */

export interface InvoiceCalculation {
  subtotal: number;
  cgst: number;
  sgst: number;
  discount: number;
  total: number;
}

/**
 * Calculate invoice amounts with GST
 * CGST: 2.5%, SGST: 2.5%
 */
export const calculateInvoiceAmounts = (
  orderTotal: number,
  discount: number = 0
): InvoiceCalculation => {
  const subtotal = orderTotal - discount;
  const cgst = subtotal * 0.025; // 2.5%
  const sgst = subtotal * 0.025; // 2.5%
  const total = subtotal + cgst + sgst;

  return {
    subtotal,
    cgst,
    sgst,
    discount,
    total,
  };
};

/**
 * Generate unique invoice number
 * Format: INV-YYYYMMDD-XXXX
 */
export const generateInvoiceNumber = (): string => {
  const date = new Date();
  const dateStr = date.toISOString().slice(0, 10).replace(/-/g, '');
  const random = Date.now().toString().slice(-4);
  return `INV-${dateStr}-${random}`;
};

