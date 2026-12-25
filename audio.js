let audio;
let bus;
let enabled = true;

export function prepareAudio() {
  if (!enabled) return;
  const AudioEngine = window.AudioContext || window.webkitAudioContext;
  if (!AudioEngine) return;
  try {
    if (!audio) {
      audio = new AudioEngine();
      bus = audio.createGain();
      bus.gain.value = .58;
      bus.connect(audio.destination);
    }
    if (audio.state !== 'running') audio.resume().catch(() => {});
  } catch {
    audio = undefined;
  }
}

export function setAudio(active) {
  enabled = active;
  if (audio) bus.gain.setTargetAtTime(active ? .58 : 0, audio.currentTime, .014);
  if (active) prepareAudio();
}

function note(offset, from, to, length, volume, voice = 'sine') {
  const start = audio.currentTime + offset;
  const oscillator = audio.createOscillator();
  const envelope = audio.createGain();
  oscillator.type = voice;
  oscillator.frequency.setValueAtTime(from, start);
  oscillator.frequency.exponentialRampToValueAtTime(to, start + length);
  envelope.gain.setValueAtTime(.0001, start);
  envelope.gain.exponentialRampToValueAtTime(volume, start + .015);
  envelope.gain.exponentialRampToValueAtTime(.0001, start + length);
  oscillator.connect(envelope);
  envelope.connect(bus);
  oscillator.start(start);
  oscillator.stop(start + length + .02);
}

export function soundEffect(kind) {
  if (!enabled || audio?.state !== 'running') return;
  if (kind === 'bonk') {
    note(0, 173, 58, .22, .15, 'triangle');
    note(.028, 93, 43, .18, .09);
  } else if (kind === 'bone' || kind === 'birthday') {
    const tones = kind === 'bone' ? [523, 659, 784, 1047, 1319] : [392, 523, 659, 784, 880, 1047];
    tones.forEach((pitch, index) => {
      note(index * .079, pitch, pitch, .29, .11, 'triangle');
      note(index * .079, pitch * 2, pitch * 2, .16, .028);
    });
  } else if (kind === 'coffee') {
    note(0, 284, 880, .14, .115, 'triangle');
    note(.08, 784, 1175, .17, .09);
  } else if (kind === 'cookie' || kind === 'shield') {
    const tones = kind === 'cookie' ? [523, 659, 784] : [392, 587, 784];
    tones.forEach((pitch, index) => note(index * .065, pitch, pitch, .19, .07, 'triangle'));
  } else if (kind === 'block') {
    note(0, 460, 240, .15, .09, 'triangle');
    note(.05, 620, 560, .19, .055);
  } else if (kind === 'toy') {
    note(0, 550, 840, .085, .12, 'triangle');
    note(.061, 940, 620, .15, .11, 'triangle');
  } else {
    note(0, 365, 665, .11, .14);
    note(.059, 740, 930, .15, .095);
  }
}
