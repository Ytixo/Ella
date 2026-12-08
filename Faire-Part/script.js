const scene = document.querySelector('.scene');
const envelopeButton = document.querySelector('#envelopeButton');
const announcement = document.querySelector('#announcement');
const hint = document.querySelector('#hint');
let timers = [];

function clearSequence() {
  timers.forEach(clearTimeout);
  timers = [];
}

function openEnvelope() {
  clearSequence();
  scene.classList.remove('is-open', 'is-revealed');
  announcement.setAttribute('aria-hidden', 'true');
  hint.textContent = 'Un doux secret vous attend à l’intérieur';
  // Reflow lets the envelope replay its opening animation after a click.
  void scene.offsetWidth;
  scene.classList.add('is-open');
  timers.push(setTimeout(() => {
    scene.classList.add('is-revealed');
    announcement.setAttribute('aria-hidden', 'false');
    hint.textContent = 'Bienvenue dans notre histoire';
  }, 1250));
}

envelopeButton.addEventListener('click', openEnvelope);
// A short pause lets the greeting settle before the envelope opens by itself.
timers.push(setTimeout(openEnvelope, 1500));
