import { Course, Invoice } from '@/types';

const VAT_PERCENT = 15;

function roundTo2(n: number): number {
  return Math.round(n * 100) / 100;
}

export function calculateInvoice(selectedCourses: Course[]): Invoice {
  const items = selectedCourses.map((c) => ({
    courseId: c.id,
    title: c.title,
    fee: c.fee,
  }));

  const subtotal = items.reduce((sum, item) => sum + item.fee, 0);

  const count = selectedCourses.length;
  let discountPercent = 0;
  if (count === 2) discountPercent = 5;
  else if (count === 3) discountPercent = 10;
  else if (count > 3) discountPercent = 15;

  const discountAmount = roundTo2((subtotal * discountPercent) / 100);
  const discountedSubtotal = roundTo2(subtotal - discountAmount);
  const vatAmount = roundTo2((discountedSubtotal * VAT_PERCENT) / 100);
  const total = roundTo2(discountedSubtotal + vatAmount);

  return {
    items,
    subtotal,
    discountPercent,
    discountAmount,
    vatPercent: VAT_PERCENT,
    vatAmount,
    total,
  };
}

export function formatCurrency(amount: number): string {
  return `R${amount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
}
