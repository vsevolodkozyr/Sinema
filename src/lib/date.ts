export function getDate(date: number | Date = Date.now()) {
  return new Date(date).toISOString().substring(0, 10);
}