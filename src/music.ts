const beat = 0.46;

// Original 8-bar winter tune; pitches are MIDI note numbers and 0 is a rest.
const melody = [
  [76, 0, 79, 81, 79, 76, 74, 0], [72, 0, 76, 79, 76, 74, 72, 0],
  [74, 0, 77, 81, 84, 81, 77, 0], [76, 0, 74, 72, 71, 0, 67, 0],
  [76, 0, 81, 84, 83, 81, 76, 0], [77, 0, 81, 84, 86, 84, 81, 0],
  [79, 0, 76, 74, 72, 74, 76, 0], [74, 0, 71, 74, 72, 0, 0, 0],
];
const chords = [
  [48, 55, 60], [45, 52, 60], [50, 57, 65], [43, 50, 59],
  [45, 52, 60], [41, 48, 57], [48, 55, 64], [43, 50, 59],
];

function winterLoop(context: AudioContext) {
  const sampleRate = 22050;
  const buffer = context.createBuffer(1, Math.ceil(melody.length * 4 * beat * sampleRate), sampleRate);
  const samples = buffer.getChannelData(0);

  function note(pitch: number, start: number, duration: number, volume: number, overtone: number) {
    if (!pitch) return;
    const offset = Math.round(start * sampleRate);
    const period = 2 * Math.PI * 440 * 2 ** ((pitch - 69) / 12) / sampleRate;
    const length = Math.min(Math.round(duration * sampleRate), samples.length - offset);
    for (let i = 0; i < length; i++) {
      const phase = i / length;
      const envelope = Math.min(1, i / (sampleRate * .014)) * (1 - phase) ** 2;
      samples[offset + i] += volume * envelope * (Math.sin(i * period) + overtone * Math.sin(i * period * 2));
    }
  }

  melody.forEach((bar, index) => {
    const start = index * 4 * beat;
    bar.forEach((pitch, step) => note(pitch, start + step * beat / 2, beat * .95, .15, .26));
    [0, 1, 2, 1].forEach((degree, step) => note(chords[index][degree], start + step * beat, beat * .96, .095, .12));
  });

  const source = context.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  source.connect(context.destination);
  source.start();
}

export function setupMusic(button: HTMLButtonElement, status: HTMLElement, file: string) {
  const AudioContext = window.AudioContext;
  if (!file && !AudioContext) return;

  const audio = file ? new Audio() : undefined;
  if (audio) {
    audio.preload = 'none';
    audio.loop = true;
    audio.src = `${import.meta.env.BASE_URL}${encodeURIComponent(file)}`;
  }
  let context: AudioContext | undefined;
  let initialized = false;
  let playing = false;
  let pending = false;

  function showState(active: boolean) {
    playing = active;
    button.setAttribute('aria-pressed', String(active));
  }

  function showError() {
    showState(false);
    status.textContent = 'Musiikkia ei voitu toistaa.';
  }

  audio?.addEventListener('error', showError);
  audio?.addEventListener('pause', () => showState(false));
  button.hidden = false;
  button.addEventListener('click', async () => {
    if (pending) return;
    pending = true;
    status.textContent = '';
    try {
      if (playing) {
        if (audio) audio.pause();
        else await context?.suspend();
        showState(false);
      } else {
        if (audio) await audio.play();
        else {
          context ??= new AudioContext();
          await context.resume();
          if (!initialized) { winterLoop(context); initialized = true; }
        }
        showState(true);
      }
    } catch {
      showError();
    } finally {
      pending = false;
    }
  });
}
