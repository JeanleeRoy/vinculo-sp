export function launchParticles(totalMs) {
  const container = document.getElementById('particles');
  if (!container) return;

  for (let i = 0; i < 24; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    const size = 4 + Math.random() * 8;
    particle.style.width = particle.style.height = `${size}px`;
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.setProperty('--drift', `${Math.random() * 80 - 40}px`);
    particle.style.animationDuration = `${6 + Math.random() * 6}s`;
    particle.style.animationDelay = `${totalMs / 1000 - 0.5 + Math.random() * 4}s`;
    particle.addEventListener('animationend', () => particle.remove(), { once: true });
    container.appendChild(particle);
  }
}
