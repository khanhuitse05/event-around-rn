export const formatPrice = (value: number): string => {
  if (value < 0) {
    return '0';
  }

  return value.toLocaleString('en-US');
};

export const formatPriceLevel = (level: number): string => {
  if (level <= 0) {
    return 'N/A';
  }

  return '$'.repeat(Math.min(level, 4));
};