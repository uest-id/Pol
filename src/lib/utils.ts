export function cn(...inputs: (string | false | null | undefined)[]) {
  return inputs.filter(Boolean).join(' ');
}

export function formatPrice(n: number) {
  return `$${n.toFixed(0)}`;
}
