import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';
import ffprobeStatic from 'ffprobe-static';

const ROOT = path.resolve(import.meta.dirname, '..');
const ASSETS = path.join(ROOT, 'assets');
fs.mkdirSync(ASSETS, { recursive: true });

// ---------------------------------------------------------------------------
// 1. WAV Writer Helper (16-bit Stereo PCM, 44.1kHz)
// ---------------------------------------------------------------------------
const SAMPLE_RATE = 44100;

function writeStereoWav(filePath, left, right) {
  const numFrames = left.length;
  const dataSize = numFrames * 4;
  const buf = Buffer.alloc(44 + dataSize);

  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + dataSize, 4);
  buf.write('WAVE', 8);
  buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16); // PCM
  buf.writeUInt16LE(1, 20); // Linear PCM
  buf.writeUInt16LE(2, 22); // Stereo
  buf.writeUInt32LE(SAMPLE_RATE, 24);
  buf.writeUInt32LE(SAMPLE_RATE * 4, 28);
  buf.writeUInt16LE(4, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(dataSize, 40);

  let offset = 44;
  for (let i = 0; i < numFrames; i++) {
    const l = Math.max(-1, Math.min(1, left[i]));
    const r = Math.max(-1, Math.min(1, right[i]));
    buf.writeInt16LE(Math.round(l * 32767), offset);
    buf.writeInt16LE(Math.round(r * 32767), offset + 2);
    offset += 4;
  }
  fs.writeFileSync(filePath, buf);
}

function makeBuf(durationSec) {
  const n = Math.ceil(durationSec * SAMPLE_RATE);
  return { l: new Float32Array(n), r: new Float32Array(n) };
}

function addTone(buf, startSec, durSec, f0, f1, vol, wave = 'sine', pan = 0, attack = 0.01) {
  const startIdx = Math.max(0, Math.floor(startSec * SAMPLE_RATE));
  const len = Math.floor(durSec * SAMPLE_RATE);
  const endIdx = Math.min(buf.l.length, startIdx + len);
  const panL = Math.cos(((pan + 1) * Math.PI) / 4);
  const panR = Math.sin(((pan + 1) * Math.PI) / 4);

  let phase = 0;
  for (let i = startIdx; i < endIdx; i++) {
    const t = (i - startIdx) / SAMPLE_RATE;
    const progress = t / durSec;
    const freq = f0 + (f1 - f0) * progress;
    phase += (2 * Math.PI * freq) / SAMPLE_RATE;

    let env = 1;
    if (t < attack) {
      env = t / attack;
    } else {
      env = Math.pow(1 - (t - attack) / Math.max(0.001, durSec - attack), 1.8);
    }

    let sample = 0;
    if (wave === 'sine') {
      sample = Math.sin(phase);
    } else if (wave === 'triangle') {
      sample = (2 / Math.PI) * Math.asin(Math.sin(phase));
    } else if (wave === 'softsquare') {
      sample = Math.sin(phase) + 0.25 * Math.sin(3 * phase);
    } else if (wave === 'rhodes') {
      sample =
        Math.sin(phase) * 0.72 +
        Math.sin(2 * phase) * 0.22 * Math.exp(-t * 4.5) +
        Math.sin(3 * phase) * 0.08 * Math.exp(-t * 9);
    }

    const v = sample * env * vol;
    buf.l[i] += v * panL;
    buf.r[i] += v * panR;
  }
}

function addNoiseBurst(buf, startSec, durSec, vol, highpass = true) {
  const startIdx = Math.max(0, Math.floor(startSec * SAMPLE_RATE));
  const len = Math.floor(durSec * SAMPLE_RATE);
  const endIdx = Math.min(buf.l.length, startIdx + len);
  let seed = 1337 + Math.floor(startSec * 1000);
  let prev = 0;

  for (let i = startIdx; i < endIdx; i++) {
    seed = (seed * 16807) % 2147483647;
    const raw = (seed / 2147483647) * 2 - 1;
    const filtered = highpass ? raw - prev * 0.86 : prev * 0.85 + raw * 0.15;
    prev = raw;
    const t = (i - startIdx) / SAMPLE_RATE;
    const p = t / durSec;
    const env = Math.sin(p * Math.PI) * Math.pow(1 - p, 0.8);
    const v = filtered * env * vol;
    buf.l[i] += v;
    buf.r[i] += v;
  }
}

// ---------------------------------------------------------------------------
// 2. Synthesize Warm Modern Tech Background Music (30s, 118 BPM)
// ---------------------------------------------------------------------------
function generateBGM() {
  const dur = 30;
  const buf = makeBuf(dur);
  const bpm = 118;
  const beat = 60 / bpm;

  // Uplifting modern tech progression: Fmaj7 -> G6 -> Em7 -> Am9
  const chords = [
    [174.61, 220.0, 261.63, 329.63], // Fmaj7
    [196.0, 246.94, 293.66, 329.63], // G6
    [164.81, 196.0, 246.94, 293.66], // Em7
    [220.0, 261.63, 329.63, 392.0],  // Am7
  ];

  const arpNotes = [
    [523.25, 659.25, 783.99, 659.25],
    [587.33, 659.25, 783.99, 659.25],
    [493.88, 587.33, 739.99, 587.33],
    [523.25, 659.25, 783.99, 880.0],
  ];

  const totalBars = Math.ceil(dur / (beat * 4));
  for (let bar = 0; bar < totalBars; bar++) {
    const barStart = bar * beat * 4;
    const chord = chords[bar % chords.length];
    const arp = arpNotes[bar % arpNotes.length];

    // Warm electric piano pad chord
    chord.forEach((freq, idx) => {
      addTone(buf, barStart, beat * 3.85, freq, freq, 0.052, 'rhodes', (idx - 1.5) * 0.28, 0.04);
    });

    // Warm sub bass pulse on beats 1 and 3
    addTone(buf, barStart, beat * 1.4, chord[0] / 2, chord[0] / 2, 0.11, 'sine', 0, 0.02);
    addTone(buf, barStart + beat * 2, beat * 1.2, chord[0] / 2, chord[0] / 2, 0.085, 'sine', 0, 0.02);

    // Gentle marimba/pluck tech arpeggio (8th notes)
    for (let step = 0; step < 8; step++) {
      const t = barStart + step * (beat / 2);
      if (t >= dur - 0.5) break;
      const f = arp[step % arp.length];
      const accent = step % 2 === 0 ? 0.04 : 0.026;
      addTone(buf, t, 0.22, f, f, accent, 'triangle', step % 2 === 0 ? -0.35 : 0.35, 0.006);
    }

    // Soft modern lo-fi kick on beats 1 and 3, soft shaker on offbeats
    addTone(buf, barStart, 0.14, 125, 44, 0.14, 'sine', 0, 0.004);
    addTone(buf, barStart + beat * 2, 0.14, 120, 44, 0.12, 'sine', 0, 0.004);
    for (let s = 0; s < 4; s++) {
      addNoiseBurst(buf, barStart + s * beat + beat * 0.5, 0.045, 0.022, true);
    }
  }

  // Smooth fade in (0.6s) and fade out (2.2s)
  for (let i = 0; i < buf.l.length; i++) {
    const t = i / SAMPLE_RATE;
    let gain = 1;
    if (t < 0.6) gain = t / 0.6;
    if (t > dur - 2.2) gain = Math.max(0, (dur - t) / 2.2);
    buf.l[i] *= gain;
    buf.r[i] *= gain;
  }

  writeStereoWav(path.join(ASSETS, 'bgm.wav'), buf.l, buf.r);
}

// ---------------------------------------------------------------------------
// 3. Synthesize Satisfying Crisp UI & Motion SFX
// ---------------------------------------------------------------------------
function generateSFX() {
  // Pop (card/node appearance)
  {
    const b = makeBuf(0.18);
    addTone(b, 0, 0.09, 360, 740, 0.26, 'sine', 0, 0.004);
    addTone(b, 0.02, 0.12, 740, 920, 0.12, 'triangle', 0, 0.005);
    writeStereoWav(path.join(ASSETS, 'sfx-pop.wav'), b.l, b.r);
  }

  // Whoosh (scene transition)
  {
    const b = makeBuf(0.36);
    addNoiseBurst(b, 0, 0.32, 0.16, false);
    addTone(b, 0.02, 0.28, 190, 520, 0.12, 'sine', 0, 0.05);
    writeStereoWav(path.join(ASSETS, 'sfx-whoosh.wav'), b.l, b.r);
  }

  // Data zip (architecture node-to-node packet flow)
  {
    const b = makeBuf(0.28);
    addTone(b, 0.0, 0.08, 523.25, 659.25, 0.16, 'triangle', -0.25, 0.005);
    addTone(b, 0.06, 0.09, 659.25, 880.0, 0.17, 'triangle', 0.25, 0.005);
    addTone(b, 0.12, 0.12, 880.0, 1046.5, 0.14, 'sine', 0, 0.005);
    writeStereoWav(path.join(ASSETS, 'sfx-data.wav'), b.l, b.r);
  }

  // Badge chime (Oracle Cloud certification sparkle)
  {
    const b = makeBuf(0.55);
    addTone(b, 0.0, 0.24, 587.33, 587.33, 0.16, 'sine', -0.2, 0.008);
    addTone(b, 0.07, 0.26, 880.0, 880.0, 0.16, 'sine', 0.2, 0.008);
    addTone(b, 0.14, 0.36, 1174.66, 1174.66, 0.14, 'triangle', 0, 0.01);
    writeStereoWav(path.join(ASSETS, 'sfx-badge.wav'), b.l, b.r);
  }

  // Finale chord (warm satisfying resolution)
  {
    const b = makeBuf(0.85);
    addTone(b, 0.0, 0.55, 523.25, 523.25, 0.15, 'rhodes', -0.3, 0.01);
    addTone(b, 0.06, 0.58, 659.25, 659.25, 0.15, 'rhodes', 0, 0.01);
    addTone(b, 0.12, 0.65, 783.99, 783.99, 0.15, 'rhodes', 0.3, 0.01);
    addTone(b, 0.18, 0.65, 1046.5, 1046.5, 0.13, 'sine', 0, 0.012);
    writeStereoWav(path.join(ASSETS, 'sfx-finale.wav'), b.l, b.r);
  }
}

// ---------------------------------------------------------------------------
// 4. Generate Young Energetic Neural Voiceovers (Spanish & English)
// ---------------------------------------------------------------------------
const SCRIPTS = {
  es: {
    voice: 'es-MX-JorgeNeural',
    rate: '+16%',
    pitch: '+3Hz',
    segments: [
      {
        id: 's1',
        text: '¿Buscas IA y full-stack en un solo perfil? Conoce a Edgar Delgadillo.',
      },
      {
        id: 's2',
        text: 'En Sinergy Solutions crea sistemas con LLMs, agentes de IA, seguridad OWASP y Oracle Cloud con Kubernetes.',
      },
      {
        id: 's3',
        text: 'Tres años en producción con FastAPI, Node, React, Docker, Stripe y apps en Kotlin.',
      },
      {
        id: 's4',
        text: 'Triple certificado Oracle Cloud en IA y Datos, UNAM e inglés C1.',
      },
      {
        id: 's5',
        text: '¿Construimos tu próximo sistema? Visita portafolio-ed punto web punto app.',
      },
    ],
  },
  en: {
    voice: 'en-US-AndrewNeural',
    rate: '+14%',
    pitch: '+2Hz',
    segments: [
      {
        id: 's1',
        text: 'Need AI engineering and full-stack power? Meet Edgar Delgadillo.',
      },
      {
        id: 's2',
        text: 'At Sinergy Solutions, he builds LLM platforms, agentic workflows, OWASP audits, and Oracle Cloud Kubernetes.',
      },
      {
        id: 's3',
        text: 'Three years shipping FastAPI, Node, React, Docker, Stripe, and native Kotlin apps.',
      },
      {
        id: 's4',
        text: 'Triple Oracle Cloud certified in GenAI and Data Science, UNAM Engineering, fluent in English and Spanish.',
      },
      {
        id: 's5',
        text: 'Ready to build your next system? Visit portafolio-ed dot web dot app.',
      },
    ],
  },
};

function probeDuration(filePath) {
  const out = execFileSync(ffprobeStatic.path, [
    '-v',
    'error',
    '-show_entries',
    'format=duration',
    '-of',
    'default=noprint_wrappers=1:nokey=1',
    filePath,
  ]);
  return parseFloat(out.toString().trim());
}

async function generateVoiceForLang(lang) {
  const cfg = SCRIPTS[lang];
  const timings = [];
  let cursor = 0.25;

  for (const seg of cfg.segments) {
    const outDir = path.join(ASSETS, `tmp_${lang}_${seg.id}`);
    fs.mkdirSync(outDir, { recursive: true });
    const tts = new MsEdgeTTS();
    await tts.setMetadata(cfg.voice, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3);
    const { audioFilePath } = await tts.toFile(outDir, seg.text, {
      rate: cfg.rate,
      pitch: cfg.pitch,
    });
    const finalFile = path.join(ASSETS, `voice-${lang}-${seg.id}.mp3`);
    fs.copyFileSync(audioFilePath, finalFile);
    fs.rmSync(outDir, { recursive: true, force: true });

    const dur = probeDuration(finalFile);
    timings.push({
      id: seg.id,
      file: `assets/voice-${lang}-${seg.id}.mp3`,
      start: Number(cursor.toFixed(2)),
      duration: Number(dur.toFixed(2)),
      text: seg.text,
    });
    cursor += dur + 0.22;
  }

  const totalDuration = Math.min(29.5, Number((cursor + 0.7).toFixed(2)));
  return { lang, totalDuration, segments: timings };
}

async function main() {
  console.log('Generating BGM and SFX...');
  generateBGM();
  generateSFX();

  console.log('Generating Neural TTS voiceovers (ES & EN)...');
  const esMeta = await generateVoiceForLang('es');
  const enMeta = await generateVoiceForLang('en');

  const manifest = { es: esMeta, en: enMeta };
  fs.writeFileSync(path.join(ASSETS, 'audio-manifest.json'), JSON.stringify(manifest, null, 2));
  console.log('Done! Audio manifest:');
  console.log(JSON.stringify(manifest, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
