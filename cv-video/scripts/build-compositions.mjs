import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const SHARED_ASSETS = path.join(ROOT, 'assets');
const manifest = JSON.parse(fs.readFileSync(path.join(SHARED_ASSETS, 'audio-manifest.json'), 'utf8'));

const COPY = {
  es: {
    compId: 'cv-edgar-es',
    hudTag: 'SYS.CV // EDGAR DELGADILLO // ES',
    s1Eyebrow: 'INGENIERO FULL-STACK & ESPECIALISTA EN IA',
    s1Badge1: '3+ AÑOS EN PRODUCCIÓN',
    s1Badge2: '3× ORACLE CLOUD 2025',
    s1Location: 'CDMX • UNAM',
    s2Header: '01 // SINERGY SOLUTIONS — CONSULTOR DE SOFTWARE E IA',
    s2LaptopTag: 'FLUJOS AGÉNTICOS & LLMs',
    s2Nodes: [
      { title: 'LLMs y Agentes', sub: 'OpenAI GPT • Gemini • Claude • Anti-Gravity', color: '#38bdf8' },
      { title: 'AI Skills & Calidad', sub: 'UI/UX Systems • Refactor • Unit Tests', color: '#8b5cf6' },
      { title: 'Plataformas Core', sub: 'Node.js • Python • React • Módulos RRHH', color: '#10b981' },
      { title: 'Cloud & Seguridad', sub: 'Oracle OCI • OKE K8s • Docker • OWASP', color: '#f59e0b' },
    ],
    s3Header: '02 // SISTEMAS REALES EN PRODUCCIÓN',
    s3Cards: [
      {
        badge: 'EVENTOS & PAGOS',
        title: 'Plataforma IMFUR',
        desc: 'Reservaciones, pagos en línea con Stripe, boletos QR/PDF y vistas móviles.',
        tags: ['FastAPI', 'Docker', 'Cloud Run', 'Stripe', 'React Native'],
        accent: '#f59e0b',
      },
      {
        badge: 'IMPACTO SOCIAL',
        title: 'Sistema AFECCI A.C.',
        desc: 'Monitoreo responsivo de pacientes, diseño desde Figma y datos con SheetJS.',
        tags: ['HTML5/CSS3', 'Figma', 'SheetJS', 'MySQL', 'Firestore'],
        accent: '#10b981',
      },
      {
        badge: 'MÓVIL NATIVO',
        title: 'App Cloud Android',
        desc: 'Consumo de APIs REST, caché de imágenes y sincronización en tiempo real.',
        tags: ['Kotlin', 'Jetpack Compose', 'Retrofit', 'Firebase'],
        accent: '#8b5cf6',
      },
    ],
    s4Header: '03 // CERTIFICACIONES ORACLE CLOUD & EDUCACIÓN',
    s4Certs: [
      { track: 'Data Science', level: 'Professional', year: 'OCI 2025', accent: '#f59e0b' },
      { track: 'Generative AI', level: 'Professional', year: 'OCI 2025', accent: '#38bdf8' },
      { track: 'AI Foundations', level: 'Associate', year: 'OCI 2025', accent: '#f43f5e' },
    ],
    s4EduTitle: 'FES Aragón • UNAM',
    s4EduSub: 'Ingeniería en Computación  |  Microsoft LaunchX',
    s4LangEs: 'Español — Nativo',
    s4LangEn: 'Inglés — Avanzado C1',
    s5Eyebrow: 'DISPONIBLE PARA PROYECTOS DE ALTO IMPACTO',
    s5Headline: '¡Construyamos algo grande!',
    s5Role: 'Ingeniero de Software Full-Stack & Especialista en IA',
  },
  en: {
    compId: 'cv-edgar-en',
    hudTag: 'SYS.CV // EDGAR DELGADILLO // EN',
    s1Eyebrow: 'AI & FULL-STACK SOFTWARE ENGINEER',
    s1Badge1: '3+ YRS PRODUCTION',
    s1Badge2: '3× ORACLE CLOUD 2025',
    s1Location: 'MEXICO CITY • UNAM',
    s2Header: '01 // SINERGY SOLUTIONS — SOFTWARE & AI CONSULTANT',
    s2LaptopTag: 'AGENTIC FLOWS & LLMs',
    s2Nodes: [
      { title: 'LLMs & Agents', sub: 'OpenAI GPT • Gemini • Claude • Anti-Gravity', color: '#38bdf8' },
      { title: 'AI Skills & QA', sub: 'UI/UX Systems • Refactor • Unit Tests', color: '#8b5cf6' },
      { title: 'Core Platforms', sub: 'Node.js • Python • React • HR Systems', color: '#10b981' },
      { title: 'Cloud & Security', sub: 'Oracle OCI • OKE K8s • Docker • OWASP', color: '#f59e0b' },
    ],
    s3Header: '02 // PRODUCTION SYSTEMS & STACK',
    s3Cards: [
      {
        badge: 'EVENTS & PAYMENTS',
        title: 'IMFUR Platform',
        desc: 'Convention ticketing with Stripe checkout, QR/PDF tickets & mobile views.',
        tags: ['FastAPI', 'Docker', 'Cloud Run', 'Stripe', 'React Native'],
        accent: '#f59e0b',
      },
      {
        badge: 'SOCIAL IMPACT',
        title: 'AFECCI A.C. System',
        desc: 'Responsive patient monitoring translated from Figma with SheetJS parsing.',
        tags: ['HTML5/CSS3', 'Figma', 'SheetJS', 'MySQL', 'Firestore'],
        accent: '#10b981',
      },
      {
        badge: 'NATIVE MOBILE',
        title: 'Cloud Android App',
        desc: 'REST APIs, Glide caching, Firebase Auth & real-time Firestore sync.',
        tags: ['Kotlin', 'Jetpack Compose', 'Retrofit', 'Firebase'],
        accent: '#8b5cf6',
      },
    ],
    s4Header: '03 // ORACLE CLOUD CERTIFICATIONS & EDUCATION',
    s4Certs: [
      { track: 'Data Science', level: 'Professional', year: 'OCI 2025', accent: '#f59e0b' },
      { track: 'Generative AI', level: 'Professional', year: 'OCI 2025', accent: '#38bdf8' },
      { track: 'AI Foundations', level: 'Associate', year: 'OCI 2025', accent: '#f43f5e' },
    ],
    s4EduTitle: 'FES Aragón • UNAM',
    s4EduSub: 'Computer Engineering  |  Microsoft LaunchX',
    s4LangEs: 'Spanish — Native',
    s4LangEn: 'English — Advanced C1',
    s5Eyebrow: 'READY FOR HIGH-IMPACT ENGINEERING',
    s5Headline: "Let's build something great!",
    s5Role: 'AI & Full-Stack Software Engineer',
  },
};

function copyAssetsForProject(destDir, lang) {
  const destAssets = path.join(destDir, 'assets');
  fs.mkdirSync(path.join(destAssets, 'fonts'), { recursive: true });
  fs.mkdirSync(path.join(destAssets, 'vendor'), { recursive: true });

  const staticFiles = [
    'edgar-wave.jpg',
    'edgar-builder.jpg',
    'unam-fes.png',
    'bgm.wav',
    'sfx-pop.wav',
    'sfx-whoosh.wav',
    'sfx-data.wav',
    'sfx-badge.wav',
    'sfx-finale.wav',
  ];
  for (const f of staticFiles) {
    fs.copyFileSync(path.join(SHARED_ASSETS, f), path.join(destAssets, f));
  }
  for (let i = 1; i <= 5; i++) {
    const vf = `voice-${lang}-s${i}.mp3`;
    fs.copyFileSync(path.join(SHARED_ASSETS, vf), path.join(destAssets, vf));
  }
  for (const fontFile of fs.readdirSync(path.join(SHARED_ASSETS, 'fonts'))) {
    fs.copyFileSync(
      path.join(SHARED_ASSETS, 'fonts', fontFile),
      path.join(destAssets, 'fonts', fontFile)
    );
  }
  fs.copyFileSync(
    path.join(SHARED_ASSETS, 'vendor', 'gsap.min.js'),
    path.join(destAssets, 'vendor', 'gsap.min.js')
  );
}

function buildHtml(lang) {
  const c = COPY[lang];
  const m = manifest[lang];
  const [s1, s2, s3, s4, s5] = m.segments;

  // Compute exact non-overlapping scene windows cleanly under 30s
  const scene1 = { start: 0, dur: Number((s2.start - 0.1).toFixed(2)) };
  const scene2 = { start: scene1.dur, dur: Number((s3.start - 0.1 - scene1.dur).toFixed(2)) };
  const scene3 = { start: Number((scene2.start + scene2.dur).toFixed(2)), dur: Number((s4.start - 0.1 - (scene2.start + scene2.dur)).toFixed(2)) };
  const scene4 = { start: Number((scene3.start + scene3.dur).toFixed(2)), dur: Number((s5.start - 0.1 - (scene3.start + scene3.dur)).toFixed(2)) };
  const totalDur = Math.min(29.8, Number((s5.start + s5.duration + 0.55).toFixed(2)));
  const scene5 = { start: Number((scene4.start + scene4.dur).toFixed(2)), dur: Number((totalDur - (scene4.start + scene4.dur)).toFixed(2)) };

  // Build deterministic audio tracks (BGM + Voiceovers + Timed SFX)
  const audioTags = [
    `<audio id="bgm" class="clip" data-start="0" data-duration="${totalDur}" data-track-index="10" data-volume="0.22" src="assets/bgm.wav"></audio>`,
    ...m.segments.map(
      (seg, idx) =>
        `<audio id="vo-${idx + 1}" class="clip" data-start="${seg.start}" data-duration="${seg.duration}" data-track-index="11" data-volume="1.0" src="${seg.file}"></audio>`
    ),
    // Scene transition whooshes
    `<audio id="sfx-w1" class="clip" data-start="0.05" data-duration="0.36" data-track-index="12" data-volume="0.35" src="assets/sfx-whoosh.wav"></audio>`,
    `<audio id="sfx-w2" class="clip" data-start="${scene2.start}" data-duration="0.36" data-track-index="12" data-volume="0.35" src="assets/sfx-whoosh.wav"></audio>`,
    `<audio id="sfx-w3" class="clip" data-start="${scene3.start}" data-duration="0.36" data-track-index="12" data-volume="0.35" src="assets/sfx-whoosh.wav"></audio>`,
    `<audio id="sfx-w4" class="clip" data-start="${scene4.start}" data-duration="0.36" data-track-index="12" data-volume="0.35" src="assets/sfx-whoosh.wav"></audio>`,
    `<audio id="sfx-w5" class="clip" data-start="${scene5.start}" data-duration="0.36" data-track-index="12" data-volume="0.35" src="assets/sfx-whoosh.wav"></audio>`,
    // Satisfying micro-pops & chimes on visual moments
    `<audio id="sfx-p1" class="clip" data-start="0.55" data-duration="0.18" data-track-index="13" data-volume="0.4" src="assets/sfx-pop.wav"></audio>`,
    `<audio id="sfx-p2" class="clip" data-start="${(scene2.start + 0.55).toFixed(2)}" data-duration="0.18" data-track-index="13" data-volume="0.38" src="assets/sfx-pop.wav"></audio>`,
    `<audio id="sfx-d1" class="clip" data-start="${(scene2.start + 1.65).toFixed(2)}" data-duration="0.28" data-track-index="13" data-volume="0.42" src="assets/sfx-data.wav"></audio>`,
    `<audio id="sfx-p3" class="clip" data-start="${(scene3.start + 0.45).toFixed(2)}" data-duration="0.18" data-track-index="13" data-volume="0.38" src="assets/sfx-pop.wav"></audio>`,
    `<audio id="sfx-p4" class="clip" data-start="${(scene3.start + 1.05).toFixed(2)}" data-duration="0.18" data-track-index="13" data-volume="0.38" src="assets/sfx-pop.wav"></audio>`,
    `<audio id="sfx-b1" class="clip" data-start="${(scene4.start + 0.55).toFixed(2)}" data-duration="0.55" data-track-index="13" data-volume="0.44" src="assets/sfx-badge.wav"></audio>`,
    `<audio id="sfx-fin" class="clip" data-start="${(scene5.start + 0.45).toFixed(2)}" data-duration="0.85" data-track-index="13" data-volume="0.45" src="assets/sfx-finale.wav"></audio>`,
  ].join('\n      ');

  return `<!doctype html>
<html lang="${lang}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1920, initial-scale=1.0" />
    <title>Edgar Delgadillo Cortez — Animated CV (${lang.toUpperCase()})</title>
    <style>
      @font-face {
        font-family: 'Space Grotesk';
        src: url('assets/fonts/SpaceGrotesk-700.woff2') format('woff2');
        font-weight: 700;
        font-style: normal;
      }
      @font-face {
        font-family: 'Plus Jakarta Sans';
        src: url('assets/fonts/PlusJakartaSans-500.woff2') format('woff2');
        font-weight: 500;
        font-style: normal;
      }
      @font-face {
        font-family: 'Plus Jakarta Sans';
        src: url('assets/fonts/PlusJakartaSans-700.woff2') format('woff2');
        font-weight: 700;
        font-style: normal;
      }
      @font-face {
        font-family: 'Plus Jakarta Sans';
        src: url('assets/fonts/PlusJakartaSans-800.woff2') format('woff2');
        font-weight: 800;
        font-style: normal;
      }
      @font-face {
        font-family: 'JetBrains Mono';
        src: url('assets/fonts/JetBrainsMono-600.woff2') format('woff2');
        font-weight: 600;
        font-style: normal;
      }

      * {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }

      html,
      body {
        width: 1920px;
        height: 1080px;
        overflow: hidden;
        background: #060b16;
        color: #f8fafc;
        font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
        -webkit-font-smoothing: antialiased;
      }

      #stage {
        position: relative;
        width: 1920px;
        height: 1080px;
        overflow: hidden;
        background-color: #060b16;
      }

      /* Blueprint Dot-Matrix Engineering Grid */
      .blueprint-grid {
        position: absolute;
        inset: 0;
        background-image: radial-gradient(rgba(56, 189, 248, 0.22) 1.5px, transparent 1.5px);
        background-size: 40px 40px;
        opacity: 0.55;
        z-index: 0;
      }

      .hud-chrome {
        position: absolute;
        inset: 0;
        z-index: 40;
        pointer-events: none;
      }

      .hud-top {
        position: absolute;
        top: 38px;
        left: 96px;
        right: 96px;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }

      .hud-pill {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        padding: 10px 20px;
        border-radius: 999px;
        background: #0d1629;
        border: 1.5px solid rgba(56, 189, 248, 0.3);
        font-family: 'JetBrains Mono', monospace;
        font-size: 17px;
        font-weight: 600;
        color: #cbd5e1;
        letter-spacing: 0.06em;
      }

      .hud-dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: #10b981;
      }

      .hud-eq {
        display: inline-flex;
        align-items: flex-end;
        gap: 5px;
        height: 22px;
      }

      .hud-eq span {
        width: 5px;
        height: 18px;
        border-radius: 4px;
        background: #38bdf8;
        transform-origin: bottom center;
      }

      .hud-progress-track {
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        height: 8px;
        background: rgba(148, 163, 184, 0.16);
      }

      .hud-progress-fill {
        width: 100%;
        height: 100%;
        background: #38bdf8;
        transform-origin: left center;
      }

      /* Scenes (all clips stay strictly inside 90% action-safe box) */
      .scene-clip {
        position: absolute;
        inset: 0;
        z-index: 10;
      }

      .scene-inner {
        position: absolute;
        inset: 118px 96px 146px 96px;
        display: flex;
        flex-direction: column;
        justify-content: center;
      }

      /* Captions (strictly inside 80% title-safe bottom zone) */
      .caption-clip {
        position: absolute;
        left: 192px;
        right: 192px;
        bottom: 42px;
        z-index: 50;
        display: flex;
        justify-content: center;
      }

      .caption-box {
        padding: 16px 32px;
        border-radius: 18px;
        background: rgba(9, 15, 29, 0.94);
        border: 2px solid rgba(56, 189, 248, 0.38);
        font-size: 27px;
        font-weight: 700;
        color: #f8fafc;
        text-align: center;
        line-height: 1.3;
        box-shadow: 0 18px 40px rgba(0, 0, 0, 0.65);
      }

      /* ---------- SCENE 1: HERO INTRO ---------- */
      .s1-layout {
        display: flex;
        align-items: center;
        gap: 76px;
        height: 100%;
      }

      .char-stage {
        position: relative;
        width: 470px;
        height: 470px;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .char-ring-outer {
        position: absolute;
        inset: 0;
        width: 470px;
        height: 470px;
      }

      .char-avatar {
        width: 396px;
        height: 396px;
        border-radius: 50%;
        overflow: hidden;
        border: 5px solid #38bdf8;
        background: #0a1020;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65);
      }

      .char-avatar img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .char-online-pill {
        position: absolute;
        bottom: 16px;
        padding: 10px 22px;
        border-radius: 999px;
        background: #0d1629;
        border: 2px solid #10b981;
        font-family: 'JetBrains Mono', monospace;
        font-size: 18px;
        font-weight: 600;
        color: #34d399;
        letter-spacing: 0.06em;
      }

      .s1-copy {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 22px;
      }

      .eyebrow-chip {
        display: inline-flex;
        align-self: flex-start;
        padding: 11px 22px;
        border-radius: 999px;
        background: rgba(56, 189, 248, 0.14);
        border: 2px solid #38bdf8;
        color: #38bdf8;
        font-family: 'JetBrains Mono', monospace;
        font-size: 20px;
        font-weight: 600;
        letter-spacing: 0.08em;
      }

      .hero-name {
        font-family: 'Space Grotesk', sans-serif;
        font-size: 108px;
        font-weight: 700;
        line-height: 0.98;
        letter-spacing: -0.03em;
        color: #f8fafc;
      }

      .hero-name span {
        color: #38bdf8;
      }

      .s1-badges {
        display: flex;
        gap: 18px;
        margin-top: 8px;
      }

      .stat-pill {
        padding: 16px 26px;
        border-radius: 16px;
        background: #0d1629;
        border: 2px solid rgba(148, 163, 184, 0.28);
        font-family: 'JetBrains Mono', monospace;
        font-size: 22px;
        font-weight: 600;
        color: #f8fafc;
      }

      .stat-pill--amber {
        border-color: #f59e0b;
        color: #fbbf24;
      }

      /* ---------- SCENE HEADER ---------- */
      .scene-kicker {
        font-family: 'JetBrains Mono', monospace;
        font-size: 22px;
        font-weight: 600;
        color: #38bdf8;
        letter-spacing: 0.09em;
        margin-bottom: 28px;
      }

      /* ---------- SCENE 2: SYSTEMS ARCHITECTURE ---------- */
      .s2-grid {
        display: flex;
        align-items: center;
        gap: 48px;
      }

      .s2-char-card {
        width: 410px;
        flex-shrink: 0;
        border-radius: 28px;
        overflow: hidden;
        background: #0d1629;
        border: 3px solid #38bdf8;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.6);
      }

      .s2-char-card img {
        width: 410px;
        height: 410px;
        object-fit: cover;
        display: block;
      }

      .s2-char-footer {
        padding: 18px 24px;
        background: #0a1020;
        border-top: 2px solid rgba(56, 189, 248, 0.25);
        font-family: 'JetBrains Mono', monospace;
        font-size: 19px;
        font-weight: 600;
        color: #38bdf8;
        text-align: center;
        letter-spacing: 0.06em;
      }

      .arch-board {
        position: relative;
        flex: 1;
        height: 540px;
        border-radius: 28px;
        background: #0a1222;
        border: 2px solid rgba(148, 163, 184, 0.24);
        padding: 36px;
      }

      .arch-svg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
      }

      .arch-nodes {
        position: relative;
        z-index: 2;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 64px 56px;
        height: 100%;
        align-content: center;
      }

      .arch-node {
        padding: 28px 30px;
        border-radius: 22px;
        background: #0f1b33;
        border: 2.5px solid var(--node-color, #38bdf8);
        box-shadow: 0 18px 36px rgba(0, 0, 0, 0.45);
      }

      .arch-node-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 12px;
      }

      .arch-node-dot {
        width: 14px;
        height: 14px;
        border-radius: 50%;
        background: var(--node-color, #38bdf8);
      }

      .arch-node-id {
        font-family: 'JetBrains Mono', monospace;
        font-size: 16px;
        color: var(--node-color, #38bdf8);
      }

      .arch-node h3 {
        font-family: 'Space Grotesk', sans-serif;
        font-size: 34px;
        font-weight: 700;
        color: #f8fafc;
        margin-bottom: 10px;
      }

      .arch-node p {
        font-size: 20px;
        font-weight: 500;
        color: #cbd5e1;
        line-height: 1.35;
      }

      /* ---------- SCENE 3: PRODUCTION IMPACT ---------- */
      .s3-cards {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 30px;
      }

      .prod-card {
        padding: 34px 30px;
        border-radius: 26px;
        background: #0d1629;
        border: 2px solid rgba(148, 163, 184, 0.22);
        border-top: 7px solid var(--card-accent, #38bdf8);
        display: flex;
        flex-direction: column;
        gap: 18px;
        box-shadow: 0 20px 44px rgba(0, 0, 0, 0.5);
      }

      .prod-badge {
        align-self: flex-start;
        padding: 7px 14px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.06);
        font-family: 'JetBrains Mono', monospace;
        font-size: 16px;
        font-weight: 600;
        color: var(--card-accent, #38bdf8);
        letter-spacing: 0.06em;
      }

      .prod-card h3 {
        font-family: 'Space Grotesk', sans-serif;
        font-size: 38px;
        font-weight: 700;
        color: #f8fafc;
      }

      .prod-card p {
        font-size: 22px;
        color: #cbd5e1;
        line-height: 1.45;
        flex: 1;
      }

      .prod-tags {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        margin-top: 8px;
      }

      .prod-tag {
        padding: 8px 14px;
        border-radius: 10px;
        background: #14223d;
        border: 1.5px solid rgba(148, 163, 184, 0.25);
        font-family: 'JetBrains Mono', monospace;
        font-size: 17px;
        color: #e2e8f0;
      }

      /* ---------- SCENE 4: CERTIFICATIONS & EDUCATION ---------- */
      .s4-certs {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 28px;
        margin-bottom: 32px;
      }

      .cert-tile {
        padding: 32px 28px;
        border-radius: 24px;
        background: #0d1629;
        border: 2px solid rgba(148, 163, 184, 0.22);
        border-top: 7px solid var(--cert-accent, #f59e0b);
        display: flex;
        flex-direction: column;
        gap: 14px;
      }

      .cert-issuer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-family: 'JetBrains Mono', monospace;
        font-size: 18px;
        color: #fb7185;
        letter-spacing: 0.14em;
      }

      .cert-year {
        padding: 5px 12px;
        border-radius: 8px;
        background: rgba(56, 189, 248, 0.14);
        color: #38bdf8;
        letter-spacing: 0.04em;
      }

      .cert-tile h3 {
        font-family: 'Space Grotesk', sans-serif;
        font-size: 40px;
        font-weight: 700;
        color: #f8fafc;
        line-height: 1.1;
      }

      .cert-level {
        font-size: 23px;
        font-weight: 700;
        color: var(--cert-accent, #f59e0b);
      }

      .s4-bottom {
        display: grid;
        grid-template-columns: 1.15fr 0.85fr;
        gap: 28px;
      }

      .edu-bar {
        padding: 26px 32px;
        border-radius: 22px;
        background: #0d1629;
        border: 2px solid rgba(148, 163, 184, 0.22);
        display: flex;
        align-items: center;
        gap: 24px;
      }

      .edu-logo {
        width: 92px;
        height: 92px;
        border-radius: 18px;
        background: #060b16;
        border: 2px solid rgba(148, 163, 184, 0.28);
        padding: 8px;
        flex-shrink: 0;
      }

      .edu-logo img {
        width: 100%;
        height: 100%;
        object-fit: contain;
      }

      .edu-bar h4 {
        font-family: 'Space Grotesk', sans-serif;
        font-size: 32px;
        color: #f8fafc;
        margin-bottom: 6px;
      }

      .edu-bar p {
        font-size: 21px;
        color: #cbd5e1;
      }

      .lang-card {
        padding: 24px 30px;
        border-radius: 22px;
        background: #0d1629;
        border: 2px solid rgba(148, 163, 184, 0.22);
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 16px;
      }

      .lang-row {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .lang-row span {
        font-size: 20px;
        font-weight: 700;
        color: #f8fafc;
      }

      .lang-track {
        height: 12px;
        border-radius: 999px;
        background: #172540;
        overflow: hidden;
      }

      .lang-fill {
        height: 100%;
        border-radius: 999px;
        transform-origin: left center;
      }

      /* ---------- SCENE 5: FINALE CTA ---------- */
      .s5-layout {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 72px;
        height: 100%;
      }

      .s5-card {
        flex: 1;
        max-width: 1020px;
        padding: 52px 56px;
        border-radius: 32px;
        background: #0d1629;
        border: 3px solid #38bdf8;
        box-shadow: 0 28px 70px rgba(0, 0, 0, 0.65);
        display: flex;
        flex-direction: column;
        gap: 22px;
      }

      .s5-headline {
        font-family: 'Space Grotesk', sans-serif;
        font-size: 74px;
        font-weight: 700;
        line-height: 1.04;
        color: #f8fafc;
      }

      .s5-role {
        font-size: 28px;
        font-weight: 600;
        color: #cbd5e1;
      }

      .s5-url-pill {
        align-self: flex-start;
        padding: 18px 34px;
        border-radius: 999px;
        background: #38bdf8;
        color: #031322;
        font-family: 'JetBrains Mono', monospace;
        font-size: 32px;
        font-weight: 700;
        letter-spacing: 0.02em;
        margin-top: 6px;
      }

      .s5-links {
        display: flex;
        flex-wrap: wrap;
        gap: 24px;
        margin-top: 8px;
        font-family: 'JetBrains Mono', monospace;
        font-size: 20px;
        color: #94a3b8;
      }
    </style>
  </head>
  <body>
    <div
      id="stage"
      data-composition-id="${c.compId}"
      data-start="0"
      data-duration="${totalDur}"
      data-width="1920"
      data-height="1080"
    >
      <!-- Persistent Blueprint Background & HUD -->
      <div id="bg-grid" class="clip blueprint-grid" data-start="0" data-duration="${totalDur}" data-track-index="0"></div>

      <div id="hud-overlay" class="clip hud-chrome" data-start="0" data-duration="${totalDur}" data-track-index="1">
        <div class="hud-top">
          <div class="hud-pill">
            <span class="hud-dot"></span>
            <span>${c.hudTag}</span>
          </div>
          <div class="hud-pill">
            <div class="hud-eq">
              <span id="eq-1"></span>
              <span id="eq-2"></span>
              <span id="eq-3"></span>
              <span id="eq-4"></span>
            </div>
            <span>1920×1080 • 30FPS</span>
          </div>
        </div>
        <div class="hud-progress-track">
          <div id="hud-progress-fill" class="hud-progress-fill"></div>
        </div>
      </div>

      <!-- SCENE 1: HOOK & CHARACTER INTRO -->
      <section
        id="scene-1"
        class="clip scene-clip"
        data-start="${scene1.start}"
        data-duration="${scene1.dur}"
        data-track-index="2"
      >
        <div class="scene-inner">
          <div class="s1-layout">
            <div id="s1-char-stage" class="char-stage">
              <svg id="s1-ring" class="char-ring-outer" viewBox="0 0 470 470" fill="none">
                <circle cx="235" cy="235" r="224" stroke="#38bdf8" stroke-opacity="0.55" stroke-width="3" stroke-dasharray="14 14" />
                <circle cx="235" cy="235" r="210" stroke="#f59e0b" stroke-opacity="0.35" stroke-width="2" />
              </svg>
              <div id="s1-avatar" class="char-avatar">
                <img src="assets/edgar-wave.jpg" alt="Edgar Delgadillo character" />
              </div>
              <div id="s1-online" class="char-online-pill">${c.s1Location}</div>
            </div>

            <div class="s1-copy">
              <div id="s1-eyebrow" class="eyebrow-chip">${c.s1Eyebrow}</div>
              <h1 id="s1-title" class="hero-name">Edgar<br /><span>Delgadillo</span></h1>
              <div class="s1-badges">
                <div id="s1-b1" class="stat-pill">${c.s1Badge1}</div>
                <div id="s1-b2" class="stat-pill stat-pill--amber">${c.s1Badge2}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- SCENE 2: SYSTEMS ARCHITECTURE (SINERGY SOLUTIONS) -->
      <section
        id="scene-2"
        class="clip scene-clip"
        data-start="${scene2.start}"
        data-duration="${scene2.dur}"
        data-track-index="2"
      >
        <div class="scene-inner">
          <div id="s2-kicker" class="scene-kicker">${c.s2Header}</div>
          <div class="s2-grid">
            <div id="s2-char" class="s2-char-card">
              <img src="assets/edgar-builder.jpg" alt="Edgar coding with laptop" />
              <div class="s2-char-footer">${c.s2LaptopTag}</div>
            </div>

            <div id="s2-board" class="arch-board">
              <svg class="arch-svg" viewBox="0 0 1240 540" fill="none">
                <path id="wire-1" d="M 555 155 L 685 155" stroke="#38bdf8" stroke-width="5" stroke-linecap="round" />
                <path id="wire-2" d="M 940 235 L 940 305" stroke="#8b5cf6" stroke-width="5" stroke-linecap="round" />
                <path id="wire-3" d="M 685 385 L 555 385" stroke="#10b981" stroke-width="5" stroke-linecap="round" />
                <path id="wire-4" d="M 300 305 L 300 235" stroke="#f59e0b" stroke-width="5" stroke-linecap="round" />
                <circle id="pkt-1" cx="555" cy="155" r="9" fill="#38bdf8" />
                <circle id="pkt-2" cx="940" cy="235" r="9" fill="#8b5cf6" />
                <circle id="pkt-3" cx="685" cy="385" r="9" fill="#10b981" />
                <circle id="pkt-4" cx="300" cy="305" r="9" fill="#f59e0b" />
              </svg>

              <div class="arch-nodes">
                ${c.s2Nodes
                  .map(
                    (n, i) => `<div id="arch-n${i + 1}" class="arch-node" style="--node-color: ${n.color};">
                  <div class="arch-node-top">
                    <span class="arch-node-id">NODE_0${i + 1}</span>
                    <span class="arch-node-dot"></span>
                  </div>
                  <h3>${n.title}</h3>
                  <p>${n.sub}</p>
                </div>`
                  )
                  .join('\n                ')}
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- SCENE 3: PRODUCTION IMPACT -->
      <section
        id="scene-3"
        class="clip scene-clip"
        data-start="${scene3.start}"
        data-duration="${scene3.dur}"
        data-track-index="2"
      >
        <div class="scene-inner">
          <div id="s3-kicker" class="scene-kicker">${c.s3Header}</div>
          <div class="s3-cards">
            ${c.s3Cards
              .map(
                (card, i) => `<div id="prod-c${i + 1}" class="prod-card" style="--card-accent: ${card.accent};">
              <span class="prod-badge">${card.badge}</span>
              <h3>${card.title}</h3>
              <p>${card.desc}</p>
              <div class="prod-tags">
                ${card.tags.map((t) => `<span class="prod-tag">${t}</span>`).join('')}
              </div>
            </div>`
              )
              .join('\n            ')}
          </div>
        </div>
      </section>

      <!-- SCENE 4: 3x ORACLE CLOUD CERTIFIED & UNAM -->
      <section
        id="scene-4"
        class="clip scene-clip"
        data-start="${scene4.start}"
        data-duration="${scene4.dur}"
        data-track-index="2"
      >
        <div class="scene-inner">
          <div id="s4-kicker" class="scene-kicker">${c.s4Header}</div>
          <div class="s4-certs">
            ${c.s4Certs
              .map(
                (cert, i) => `<div id="cert-c${i + 1}" class="cert-tile" style="--cert-accent: ${cert.accent};">
              <div class="cert-issuer">
                <span>ORACLE</span>
                <span class="cert-year">${cert.year}</span>
              </div>
              <h3>${cert.track}</h3>
              <div class="cert-level">${cert.level}</div>
            </div>`
              )
              .join('\n            ')}
          </div>

          <div class="s4-bottom">
            <div id="s4-edu" class="edu-bar">
              <div class="edu-logo">
                <img src="assets/unam-fes.png" alt="FES Aragón UNAM" />
              </div>
              <div>
                <h4>${c.s4EduTitle}</h4>
                <p>${c.s4EduSub}</p>
              </div>
            </div>

            <div id="s4-langs" class="lang-card">
              <div class="lang-row">
                <span>${c.s4LangEs}</span>
                <div class="lang-track">
                  <div id="lang-fill-es" class="lang-fill" style="background: #38bdf8;"></div>
                </div>
              </div>
              <div class="lang-row">
                <span>${c.s4LangEn}</span>
                <div class="lang-track">
                  <div id="lang-fill-en" class="lang-fill" style="background: #f59e0b;"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- SCENE 5: FINALE CTA -->
      <section
        id="scene-5"
        class="clip scene-clip"
        data-start="${scene5.start}"
        data-duration="${scene5.dur}"
        data-track-index="2"
      >
        <div class="scene-inner">
          <div class="s5-layout">
            <div id="s5-char-stage" class="char-stage">
              <svg id="s5-ring" class="char-ring-outer" viewBox="0 0 470 470" fill="none">
                <circle cx="235" cy="235" r="224" stroke="#38bdf8" stroke-opacity="0.7" stroke-width="4" stroke-dasharray="16 12" />
              </svg>
              <div id="s5-avatar" class="char-avatar">
                <img src="assets/edgar-wave.jpg" alt="Edgar waving goodbye" />
              </div>
            </div>

            <div id="s5-card" class="s5-card">
              <div class="eyebrow-chip">${c.s5Eyebrow}</div>
              <h2 class="s5-headline">${c.s5Headline}</h2>
              <p class="s5-role">Edgar Delgadillo Cortez — ${c.s5Role}</p>
              <div id="s5-url" class="s5-url-pill">portafolio-ed.web.app</div>
              <div class="s5-links">
                <span>github.com/EdgarDelga</span>
                <span>•</span>
                <span>edelgadillo112@gmail.com</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- SYNCHRONIZED KINETIC CAPTIONS -->
      ${m.segments
        .map((seg, i) => {
          const displayCaption = seg.text
            .replace(/portafolio-ed punto web punto app/gi, 'portafolio-ed.web.app')
            .replace(/portafolio-ed dot web dot app/gi, 'portafolio-ed.web.app');
          return `<div id="cap-${i + 1}" class="clip caption-clip" data-start="${seg.start}" data-duration="${seg.duration}" data-track-index="4">
        <div id="cap-box-${i + 1}" class="caption-box">${displayCaption}</div>
      </div>`;
        })
        .join('\n      ')}

      <!-- MULTI-TRACK AUDIO: BGM + NEURAL VOICEOVER + TIMED SFX -->
      ${audioTags}
    </div>

    <script src="assets/vendor/gsap.min.js"></script>
    <script>
      const tl = gsap.timeline({ paused: true });

      // Global progress bar across exact video duration
      tl.fromTo('#hud-progress-fill', { scaleX: 0 }, { scaleX: 1, duration: ${totalDur}, ease: 'none' }, 0);

      // Deterministic equalizer bars across timeline (no repeat: -1)
      const eqBars = ['#eq-1', '#eq-2', '#eq-3', '#eq-4'];
      const eqPattern = [
        [0.35, 0.9, 0.55, 0.8],
        [0.85, 0.4, 0.95, 0.45],
        [0.5, 0.85, 0.35, 0.9],
        [0.95, 0.55, 0.75, 0.35],
      ];
      for (let step = 0; step < Math.floor(${totalDur} * 4); step++) {
        const t = step * 0.25;
        const p = eqPattern[step % eqPattern.length];
        eqBars.forEach((sel, idx) => {
          tl.to(sel, { scaleY: p[idx], duration: 0.24, ease: 'sine.inOut' }, t);
        });
      }

      // ---- SCENE 1 ANIMATIONS ----
      const s1t = ${scene1.start};
      tl.from('#s1-avatar', { scale: 0.6, opacity: 0, duration: 0.75, ease: 'back.out(1.7)' }, s1t + 0.05);
      tl.from('#s1-online', { y: 24, opacity: 0, duration: 0.5, ease: 'power3.out' }, s1t + 0.45);
      tl.to('#s1-ring', { rotation: 180, duration: ${scene1.dur}, ease: 'none' }, s1t);
      tl.to('#s1-avatar', { y: -12, duration: 1.4, ease: 'sine.inOut' }, s1t + 0.85);
      tl.to('#s1-avatar', { y: 0, duration: 1.4, ease: 'sine.inOut' }, s1t + 2.25);
      tl.from('#s1-eyebrow', { x: -40, opacity: 0, duration: 0.55, ease: 'power3.out' }, s1t + 0.2);
      tl.from('#s1-title', { y: 48, opacity: 0, duration: 0.65, ease: 'back.out(1.4)' }, s1t + 0.35);
      tl.from('#s1-b1', { scale: 0.82, opacity: 0, duration: 0.45, ease: 'back.out(1.8)' }, s1t + 0.7);
      tl.from('#s1-b2', { scale: 0.82, opacity: 0, duration: 0.45, ease: 'back.out(1.8)' }, s1t + 0.92);

      // ---- SCENE 2 ANIMATIONS (VIRAL SYSTEMS ARCHITECTURE) ----
      const s2t = ${scene2.start};
      tl.from('#s2-kicker', { y: -24, opacity: 0, duration: 0.45, ease: 'power3.out' }, s2t + 0.05);
      tl.from('#s2-char', { x: -70, opacity: 0, duration: 0.65, ease: 'back.out(1.4)' }, s2t + 0.12);
      tl.from('#s2-board', { scale: 0.94, opacity: 0, duration: 0.55, ease: 'power3.out' }, s2t + 0.18);

      tl.from('#arch-n1', { scale: 0.78, opacity: 0, duration: 0.48, ease: 'back.out(1.7)' }, s2t + 0.4);
      tl.from('#arch-n2', { scale: 0.78, opacity: 0, duration: 0.48, ease: 'back.out(1.7)' }, s2t + 0.85);
      tl.from('#arch-n3', { scale: 0.78, opacity: 0, duration: 0.48, ease: 'back.out(1.7)' }, s2t + 1.3);
      tl.from('#arch-n4', { scale: 0.78, opacity: 0, duration: 0.48, ease: 'back.out(1.7)' }, s2t + 1.75);

      // Draw wires deterministically
      ['#wire-1', '#wire-2', '#wire-3', '#wire-4'].forEach((w, idx) => {
        tl.fromTo(
          w,
          { strokeDasharray: 200, strokeDashoffset: 200 },
          { strokeDashoffset: 0, duration: 0.45, ease: 'power2.out' },
          s2t + 0.7 + idx * 0.45
        );
      });

      // Animate glowing data packets zipping between nodes
      tl.fromTo('#pkt-1', { opacity: 0, x: 0 }, { opacity: 1, x: 130, duration: 0.75, ease: 'power1.inOut' }, s2t + 1.15);
      tl.to('#pkt-1', { opacity: 0, duration: 0.15 }, s2t + 1.9);
      tl.fromTo('#pkt-2', { opacity: 0, y: 0 }, { opacity: 1, y: 70, duration: 0.7, ease: 'power1.inOut' }, s2t + 1.85);
      tl.to('#pkt-2', { opacity: 0, duration: 0.15 }, s2t + 2.55);
      tl.fromTo('#pkt-3', { opacity: 0, x: 0 }, { opacity: 1, x: -130, duration: 0.75, ease: 'power1.inOut' }, s2t + 2.55);
      tl.to('#pkt-3', { opacity: 0, duration: 0.15 }, s2t + 3.3);
      tl.fromTo('#pkt-4', { opacity: 0, y: 0 }, { opacity: 1, y: -70, duration: 0.7, ease: 'power1.inOut' }, s2t + 3.3);
      tl.to('#pkt-4', { opacity: 0, duration: 0.15 }, s2t + 4.0);
      // Second packet pass for lively systems motion
      tl.fromTo('#pkt-1', { opacity: 0, x: 0 }, { opacity: 1, x: 130, duration: 0.75, ease: 'power1.inOut' }, s2t + 4.2);
      tl.fromTo('#pkt-3', { opacity: 0, x: 0 }, { opacity: 1, x: -130, duration: 0.75, ease: 'power1.inOut' }, s2t + 4.8);

      // Gentle breathing on coding character
      tl.to('#s2-char', { y: -10, duration: 1.8, ease: 'sine.inOut' }, s2t + 1.2);
      tl.to('#s2-char', { y: 0, duration: 1.8, ease: 'sine.inOut' }, s2t + 3.0);

      // ---- SCENE 3 ANIMATIONS (PRODUCTION STACK) ----
      const s3t = ${scene3.start};
      tl.from('#s3-kicker', { y: -24, opacity: 0, duration: 0.45, ease: 'power3.out' }, s3t + 0.05);
      tl.from('#prod-c1', { y: 65, opacity: 0, duration: 0.6, ease: 'back.out(1.4)' }, s3t + 0.22);
      tl.from('#prod-c2', { y: 65, opacity: 0, duration: 0.6, ease: 'back.out(1.4)' }, s3t + 0.62);
      tl.from('#prod-c3', { y: 65, opacity: 0, duration: 0.6, ease: 'back.out(1.4)' }, s3t + 1.02);

      // ---- SCENE 4 ANIMATIONS (3x ORACLE + UNAM + LANGUAGES) ----
      const s4t = ${scene4.start};
      tl.from('#s4-kicker', { y: -24, opacity: 0, duration: 0.45, ease: 'power3.out' }, s4t + 0.05);
      tl.from('#cert-c1', { scale: 0.8, y: 36, opacity: 0, duration: 0.55, ease: 'back.out(1.7)' }, s4t + 0.2);
      tl.from('#cert-c2', { scale: 0.8, y: 36, opacity: 0, duration: 0.55, ease: 'back.out(1.7)' }, s4t + 0.5);
      tl.from('#cert-c3', { scale: 0.8, y: 36, opacity: 0, duration: 0.55, ease: 'back.out(1.7)' }, s4t + 0.8);
      tl.from('#s4-edu', { x: -45, opacity: 0, duration: 0.55, ease: 'power3.out' }, s4t + 1.15);
      tl.from('#s4-langs', { x: 45, opacity: 0, duration: 0.55, ease: 'power3.out' }, s4t + 1.25);
      tl.fromTo('#lang-fill-es', { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: 'power3.out' }, s4t + 1.55);
      tl.fromTo('#lang-fill-en', { scaleX: 0 }, { scaleX: 0.92, duration: 0.8, ease: 'power3.out' }, s4t + 1.75);

      // ---- SCENE 5 ANIMATIONS (FINALE CTA) ----
      const s5t = ${scene5.start};
      tl.from('#s5-avatar', { scale: 0.65, opacity: 0, duration: 0.65, ease: 'back.out(1.7)' }, s5t + 0.08);
      tl.to('#s5-ring', { rotation: 140, duration: ${scene5.dur}, ease: 'none' }, s5t);
      tl.from('#s5-card', { x: 60, opacity: 0, duration: 0.65, ease: 'back.out(1.4)' }, s5t + 0.22);
      tl.from('#s5-url', { scale: 0.82, opacity: 0, duration: 0.5, ease: 'back.out(1.9)' }, s5t + 0.6);
      tl.to('#s5-url', { scale: 1.04, duration: 0.55, ease: 'sine.inOut' }, s5t + 1.45);
      tl.to('#s5-url', { scale: 1.0, duration: 0.55, ease: 'sine.inOut' }, s5t + 2.0);

      // Caption pop-in animations (animate child box, never .clip itself)
      ${m.segments
        .map(
          (seg, i) =>
            `tl.from('#cap-box-${i + 1}', { y: 18, opacity: 0, duration: 0.3, ease: 'power2.out' }, ${seg.start});`
        )
        .join('\n      ')}

      window.__timelines = window.__timelines || {};
      window.__timelines['${c.compId}'] = tl;
    </script>
  </body>
</html>
`;
}

for (const lang of ['es', 'en']) {
  const dir = path.join(ROOT, lang);
  fs.mkdirSync(dir, { recursive: true });
  copyAssetsForProject(dir, lang);
  fs.writeFileSync(path.join(dir, 'index.html'), buildHtml(lang), 'utf8');
  console.log(`Built HyperFrames composition: ${path.join(dir, 'index.html')}`);
}
