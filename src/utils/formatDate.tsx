export function formatDate(date: Date | null): string {
  if (!date) return "";

  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0"); // месяцы с 0
  const year = String(date.getFullYear()).slice(2); // последние две цифры
  return `${day}.${month}.${year}`;
}
