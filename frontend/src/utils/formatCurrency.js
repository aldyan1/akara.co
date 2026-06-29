export const formatCurrency = (value) => {
  if (value === undefined || value === null) return 'Rp0';
  return 'Rp' + value.toLocaleString('id-ID');
};
