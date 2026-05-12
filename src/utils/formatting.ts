export function formatGpa(value: number | null | undefined): string {
  return typeof value === 'number' ? value.toFixed(2) : 'Pending';
}

export function formatMarks(value: number | null | undefined): string {
  return typeof value === 'number' ? String(value) : 'Pending';
}

export function formatPercentage(value: number): string {
  return `${value.toFixed(1)}%`;
}

