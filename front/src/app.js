import { extractMessageIdFromUrl } from './utils/route.utils.js';
import { fetchMessageById, NotFoundError } from './services/message.service.js';
import { initMusicPlayer } from './components/music-player.js';
import { initializeEnvelope } from './components/envelope.js';
import { renderMessage } from './components/message-card.js';
import { flowerPreset } from './presets/flores-amarillas.js';

async function initializeMessagePage() {
  const id = extractMessageIdFromUrl();
  let data;
  try {
    data =
      id === 'flores-amarillas'
        ? flowerPreset(new URLSearchParams(location.search))
        : await fetchMessageById(id);
  } catch (error) {
    if (error instanceof NotFoundError) {
      location.replace('/404.html');
      return;
    }
    const retry = document.createElement('button');
    retry.textContent = 'No se pudo cargar el mensaje. Reintentar';
    retry.onclick = () => location.reload();
    document.body.replaceChildren(retry);
    retry.focus();
    return;
  }
  renderMessage(data);
  initializeEnvelope(initMusicPlayer());
  const stage = document.getElementById('stage');
  stage.style.opacity = '';
  stage.classList.add('ready');
}
initializeMessagePage();
