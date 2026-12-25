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
    showLoadError();
    return;
  }
  renderMessage(data);
  initializeEnvelope(initMusicPlayer());
  const stage = document.getElementById('stage');
  stage.style.opacity = '';
  stage.classList.add('ready');
}

function showLoadError() {
  const view = document.getElementById('load-error');
  const illustration = document.querySelector('#envelope svg');
  illustration.setAttribute('aria-hidden', 'true');
  view.querySelector('section').prepend(illustration);
  document.body.replaceChildren(view);
  view.hidden = false;
  const retry = view.querySelector('button');
  retry.addEventListener('click', () => {
    retry.disabled = true;
    retry.textContent = 'Cargando…';
    location.reload();
  });
  retry.focus();
}

initializeMessagePage();
