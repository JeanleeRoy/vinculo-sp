export function formatDate(date, eventName) {
  const event = eventName?.trim();
  if (!date) return event || '';
  const formatted = new Date(date).toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'long',
    ...(event ? {} : { year: 'numeric' }),
  });
  return event ? formatted + ' · ' + event : formatted;
}
export function renderMessage(data) {
  document.getElementById('nombre').textContent = data.message;
  document.getElementById('sub-caption').textContent =
    data.sub_caption || '— con cariño, un regalo de Vínculo 🌻';
  document.getElementById('message-date').textContent =
    data.dateLabel ?? formatDate(data.date, data.event_name);
}
