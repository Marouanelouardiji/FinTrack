export function formatCurrency(value) {
  const n = Number(value) || 0;
  // Moroccan dirham symbol (د.م) with two decimals
  return `د.م ${n.toFixed(2)}`;
}
