export function flowerPreset(params) {
  const name = (params.get('nombre') || params.get('n') || '').trim().slice(0, 40);
  return {
    message: '¡Feliz día, ' + (name || 'Amig@') + '!',
    dateLabel: '21 de septiembre · Día de la primavera',
    sub_caption: '— con cariño, un regalo de Vinculo 🌻',
  };
}
