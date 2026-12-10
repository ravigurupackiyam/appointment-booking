export const hhmmTo12h = (value) => {
  const [h, m] = value.slice(0, 5).split(':').map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`; // "09:00" or "09:00:00" -> "9:00 AM"
};