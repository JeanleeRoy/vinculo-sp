import { MessageResponseDto } from '../dto/message-response.dto';
export function preset(id: string): MessageResponseDto | undefined {
  if (id === '01a0c62b-8b9d-70b3-bd46-67c148009047') {
    return {
      id: '01a0c62b-8b9d-70b3-bd46-67c148009047',
      message: '¡Feliz día, Amig@!',
      sub_caption: '',
      event_name: 'Día de la primavera',
      date: '2026-09-21T22:52:16.821Z',
      expired_at: null,
      is_enabled: true,
      is_active: true,
    };
  }
}
