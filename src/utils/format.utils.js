export function formatRuntime(minutes = 0) {
  if (!minutes) return 'Runtime unavailable';
  return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
}

export function formatRating(rating) {
  return Number(rating || 0).toFixed(1);
}
