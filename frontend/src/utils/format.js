export const hhmmTo12h = (value) => {
  const [h, m] = value.slice(0, 5).split(':').map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`; // "09:00" or "09:00:00" -> "9:00 AM"
};

// export const formatPrice = (value) =>
//   new Intl.NumberFormat('en-IN', {
//     style: 'currency',
//     currency: 'INR',
//     maximumFractionDigits: 2,
//   }).format(Number(value));

// export const formatDate = (iso, tz) =>
//   new Intl.DateTimeFormat('en-IN', {
//     timeZone: tz,
//     weekday: 'short',
//     day: 'numeric',
//     month: 'short',
//     year: 'numeric',
//   }).format(new Date(iso));

// export const formatTime = (iso, tz) =>
//   new Intl.DateTimeFormat('en-IN', {
//     timeZone: tz,
//     hour: 'numeric',
//     minute: '2-digit',
//     hour12: true,
//   }).format(new Date(iso));

// export const todayIn = (tz) =>
//   new Intl.DateTimeFormat('en-CA', { timeZone: tz }).format(new Date());

// export function addDays(ymd, days) {
//   const [y, m, d] = ymd.split('-').map(Number);
//   return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
// }