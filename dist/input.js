let midiAccess;
let midiInputs = [];
let microphoneStream;
let microphoneFrame;
let microphoneContext;

export function midiSupported() {
  return typeof navigator !== "undefined" && "requestMIDIAccess" in navigator;
}

export async function connectMIDI(onNote, onState = () => {}) {
  if (!midiSupported()) throw new Error("Le MIDI n’est pas proposé par ce navigateur.");
  midiAccess ??= await navigator.requestMIDIAccess();
  disconnectMIDI();
  const attach = (input) => {
    input.onmidimessage = (event) => {
      const [status, note, velocity] = event.data;
      const command = status & 0xf0;
      if ((command === 0x90 && velocity > 0) || command === 0x80)
        onNote({ midi: note, velocity, source: "midi", on: command === 0x90 && velocity > 0 });
    };
    midiInputs.push(input);
  };
  midiAccess.inputs.forEach(attach);
  midiAccess.onstatechange = () => {
    disconnectMIDI();
    midiAccess.inputs.forEach(attach);
    onState(midiInputs.length ? "connecté" : "en attente");
  };
  onState(midiInputs.length ? "connecté" : "en attente");
  return midiInputs.length;
}

export function disconnectMIDI() {
  midiInputs.forEach((input) => {
    input.onmidimessage = null;
  });
  midiInputs = [];
}

function estimatePitch(buffer, sampleRate) {
  let rms = 0;
  for (const sample of buffer) rms += sample * sample;
  rms = Math.sqrt(rms / buffer.length);
  if (rms < 0.018) return null;
  let bestOffset = -1,
    bestCorrelation = 0;
  for (let offset = 24; offset < buffer.length / 2; offset++) {
    let correlation = 0;
    for (let i = 0; i < buffer.length - offset; i++)
      correlation += buffer[i] * buffer[i + offset];
    correlation /= buffer.length - offset;
    if (correlation > bestCorrelation) {
      bestCorrelation = correlation;
      bestOffset = offset;
    }
  }
  if (bestOffset < 0 || bestCorrelation < 0.25) return null;
  const frequency = sampleRate / bestOffset;
  if (frequency < 55 || frequency > 1400) return null;
  return Math.round(69 + 12 * Math.log2(frequency / 440));
}

export async function startMicrophone(onNote, onState = () => {}) {
  if (!globalThis.isSecureContext || !navigator.mediaDevices?.getUserMedia)
    throw new Error("Le microphone nécessite une page sécurisée (HTTPS) et un navigateur compatible.");
  stopMicrophone();
  microphoneStream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const Audio = globalThis.AudioContext || globalThis.webkitAudioContext;
  if (!Audio) throw new Error("L’analyse audio n’est pas disponible dans ce navigateur.");
  microphoneContext = new Audio();
  const source = microphoneContext.createMediaStreamSource(microphoneStream);
  const analyser = microphoneContext.createAnalyser();
  analyser.fftSize = 2048;
  source.connect(analyser);
  const buffer = new Float32Array(analyser.fftSize);
  let lastMidi = null;
  const frame = () => {
    analyser.getFloatTimeDomainData(buffer);
    const midi = estimatePitch(buffer, microphoneContext.sampleRate);
    if (midi !== null && midi !== lastMidi) {
      lastMidi = midi;
      onNote({ midi, velocity: 1, source: "microphone", on: true });
    }
    microphoneFrame = requestAnimationFrame(frame);
  };
  onState("écoute en cours");
  frame();
}

export function stopMicrophone() {
  if (microphoneFrame) cancelAnimationFrame(microphoneFrame);
  microphoneFrame = null;
  microphoneStream?.getTracks().forEach((track) => track.stop());
  microphoneStream = null;
  microphoneContext?.close();
  microphoneContext = null;
}
