import { BouquetEngine } from '../animations/bouquet-engine.js';
import { yellowFlowers } from '../animations/yellow-flowers.js';
import { launchParticles } from '../animations/particles.js';
export function initializeEnvelope(play) {
  const envelope = document.getElementById('envelope');
  const stage = document.getElementById('stage');
  const bouquet = document.getElementById('bouquet');
  const engine = new BouquetEngine(yellowFlowers, bouquet);
  engine.init();
  function open() {
    if (stage.classList.contains('opened')) return;
    stage.classList.add('opened');
    envelope.tabIndex = -1;
    play();
    const reveal = () => document.getElementById('message').classList.add('visible');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      bouquet.classList.add('done');
      reveal();
      return;
    }
    const delay = 1100;
    const total = delay + engine.durationMs();
    launchParticles(total);
    setTimeout(() => engine.play(), delay);
    setTimeout(reveal, total - 200);
  }
  envelope.addEventListener('click', open);
  envelope.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      open();
    }
  });
}
