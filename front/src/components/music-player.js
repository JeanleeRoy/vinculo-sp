/**
 * REPRODUCTOR VINILO
 * ----------------------------------------------------
 * Reproducción nativa con HTML5 <audio>, desbloqueo confiable en iOS Safari
 * y soporte para orígenes locales o remotos (CDN / Cloud Storage).
 */

/**
 * Resuelve la URL de cualquier pista de audio para páginas o eventos futuros.
 * - Si se define VITE_AUDIO_CDN_URL (o VITE_CDN_BASE_URL), se antepone la CDN al recurso.
 * - Si no, se resuelve de forma local: /audio/{track}.
 * - Si se pasa una URL absoluta (http/https), se respeta tal cual.
 *
 * @param {string} [track='flores-amarillas.mp3'] - Nombre de archivo o ruta (ej. 'navidad.mp3', 'eventos/boda.mp3')
 * @returns {string} URL final del audio
 */
export function getAudioSourceUrl(track = 'flores-amarillas.mp3') {
  if (!track) track = 'flores-amarillas.mp3';

  // Si ya es una URL absoluta externa, se utiliza de inmediato
  if (/^https?:\/\//i.test(track)) {
    return track;
  }

  // Normalizar ruta asegurando el prefijo audio/
  const cleanTrack = track.replace(/^\/+/, '');
  const relativePath = cleanTrack.startsWith('audio/') ? cleanTrack : `audio/${cleanTrack}`;

  const cdnBase = import.meta.env?.VITE_AUDIO_CDN_URL || import.meta.env?.VITE_CDN_BASE_URL;
  if (cdnBase) {
    return `${cdnBase.replace(/\/+$/, '')}/${relativePath}`;
  }

  return `/${relativePath}`;
}

export function initMusicPlayer() {
  const control = document.getElementById('vinyl-player');
  const audio = document.getElementById('bg-audio');
  let manuallyPaused = false;
  audio.src = getAudioSourceUrl();
  control.classList.add('visible');
  function sync() {
    const playing = !audio.paused && !audio.error;
    control.classList.toggle('playing', playing);
    control.classList.toggle('paused', !playing);
    control.setAttribute('aria-pressed', String(playing));
  }
  for (const event of ['play', 'pause', 'ended', 'error']) audio.addEventListener(event, sync);
  sync();
  function play() {
    if (!manuallyPaused && audio.paused) audio.play().catch(sync);
  }
  function toggle() {
    manuallyPaused = !audio.paused;
    if (manuallyPaused) audio.pause();
    else play();
  }
  control.addEventListener('click', toggle);
  control.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (!event.repeat) toggle();
    }
  });
  return play;
}
