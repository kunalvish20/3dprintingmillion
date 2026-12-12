export const COURSE_AMOUNT = (() => {
  const raw = process.env.NEXT_PUBLIC_COURSE_AMOUNT_PAISE || '500000';
  const amount = Number(raw);
  if (!Number.isSafeInteger(amount) || amount < 100 || amount > 100000000) throw new Error('Invalid course amount in paise');
  return amount;
})();
export const CURRENCY = 'INR';
export const formatPrice = (amount: number) => new Intl.NumberFormat('en-IN', {style:'currency', currency:CURRENCY, minimumFractionDigits: amount % 100 ? 2 : 0, maximumFractionDigits:2}).format(amount / 100);
