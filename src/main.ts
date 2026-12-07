import './style.css';
import { gift, musicFile } from './gift';
import { setupMusic } from './music';
import { setupPanorama } from './panorama';

const recipient = gift.recipient.trim();
document.getElementById('recipient')!.textContent = recipient ? `, ${recipient}` : '';
for (const key of ['greeting', 'reward'] as const) {
  document.getElementById(key)!.textContent = gift[key];
}
const playOnOpen = setupMusic(
  document.querySelector<HTMLButtonElement>('#music-toggle')!,
  document.getElementById('music-status')!,
  musicFile,
);

const motionButton = document.querySelector<HTMLButtonElement>('#snow-toggle')!;
function setSceneMotion(enabled: boolean) {
  document.body.classList.toggle('scene-motion-enabled', enabled);
  motionButton.setAttribute('aria-pressed', String(enabled));
}
setSceneMotion(true);
motionButton.hidden = false;
motionButton.addEventListener('click', () => setSceneMotion(motionButton.getAttribute('aria-pressed') !== 'true'));

const page = document.getElementById('gift')!;
setupPanorama(page);
const pack = document.getElementById('pack')!;
const card = document.getElementById('reward-card')!;
const heading = document.getElementById('reward-heading')!;
const openButton = document.querySelector<HTMLButtonElement>('#open-gift')!;
const sealedNote = document.getElementById('sealed-note')!;
const action = document.getElementById('gift-action')!;

openButton.hidden = false;
sealedNote.hidden = false;

openButton.addEventListener('click', () => {
  playOnOpen?.();
  // Duplicate the decorative wrapper so each side of the torn seam can move independently.
  const lid = pack.cloneNode(true) as HTMLElement;
  lid.removeAttribute('id');
  lid.classList.add('pack-lid');
  pack.after(lid);

  page.classList.add('is-open');
  card.hidden = false;
  openButton.setAttribute('aria-expanded', 'true');
  heading.focus();
  action.hidden = true;
}, { once: true });
