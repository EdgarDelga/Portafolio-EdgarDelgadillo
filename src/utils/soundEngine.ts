// Lightweight Web Audio API micro-SFX synthesizer (zero external assets, 0ms latency)

class SoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;
  private spinTimers: number[] = [];

  constructor() {
    try {
      const saved = localStorage.getItem('portfolio_sound');
      if (saved === 'off') {
        this.enabled = false;
      }
    } catch {
      // ignore storage errors
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public setEnabled(next: boolean): void {
    this.enabled = next;
    try {
      localStorage.setItem('portfolio_sound', next ? 'on' : 'off');
    } catch {
      // ignore
    }
    if (!next) {
      this.clearSpinTicks();
    } else {
      this.playToggle(true);
    }
  }

  private getContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private tone(
    freqStart: number,
    freqEnd: number,
    duration: number,
    volume: number,
    type: OscillatorType = 'sine',
    delay = 0
  ) {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + Math.min(0.012, duration * 0.25));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  /** Soft glass/wood UI click for general buttons & links */
  public playClick(): void {
    this.tone(540, 290, 0.048, 0.055, 'triangle');
  }

  /** Gentle high/low toggle sound for theme & language switches */
  public playToggle(ascending = true): void {
    if (ascending) {
      this.tone(440, 620, 0.075, 0.055, 'sine', 0);
      this.tone(660, 780, 0.09, 0.045, 'sine', 0.05);
    } else {
      this.tone(620, 440, 0.075, 0.055, 'sine', 0);
      this.tone(480, 360, 0.09, 0.045, 'sine', 0.05);
    }
  }

  /** Crisp single peg tick for roulette steps or slice selection */
  public playTick(pitchScale = 1): void {
    const base = 760 * pitchScale;
    this.tone(base, base * 0.52, 0.036, 0.06, 'triangle');
  }

  /** Clear any scheduled roulette spin ticks */
  public clearSpinTicks(): void {
    this.spinTimers.forEach((id) => window.clearTimeout(id));
    this.spinTimers = [];
  }

  /** Decelerating mechanical tick cascade synced with the 2.4s roulette spin */
  public playRouletteSpin(durationMs = 2400): void {
    this.clearSpinTicks();
    if (!this.enabled) return;

    // Generate decelerating tick timestamps matching cubic ease-out curve
    const totalTicks = 22;
    for (let i = 0; i < totalTicks; i++) {
      const progress = i / totalTicks;
      // Exponentially wider gaps as the wheel slows down
      const timeMs = Math.round(Math.pow(progress, 2.35) * (durationMs - 140));
      const pitch = 1.18 - progress * 0.34;
      const timerId = window.setTimeout(() => {
        this.playTick(pitch);
      }, timeMs);
      this.spinTimers.push(timerId);
    }

    // Warm landing sparkle chime right as the wheel settles
    const landTimer = window.setTimeout(() => {
      this.playLanding();
    }, durationMs - 60);
    this.spinTimers.push(landTimer);
  }

  /** Warm ascending chord when roulette lands on a skill */
  public playLanding(): void {
    this.tone(523.25, 523.25, 0.14, 0.05, 'sine', 0);
    this.tone(659.25, 659.25, 0.16, 0.05, 'sine', 0.065);
    this.tone(783.99, 783.99, 0.24, 0.055, 'sine', 0.13);
  }

  /** Pleasant confirmation melody when downloading CV */
  public playDownload(): void {
    this.tone(493.88, 587.33, 0.09, 0.06, 'sine', 0);
    this.tone(659.25, 880, 0.16, 0.065, 'sine', 0.08);
    this.tone(987.77, 1046.5, 0.22, 0.045, 'triangle', 0.16);
  }

  /** Crisp positive chime for copy-to-clipboard / success actions */
  public playSuccess(): void {
    this.tone(587.33, 587.33, 0.09, 0.055, 'sine', 0);
    this.tone(880, 932, 0.16, 0.055, 'sine', 0.075);
  }

  /** Airy open/close pop for modal lightbox */
  public playModal(open: boolean): void {
    if (open) {
      this.tone(360, 580, 0.11, 0.05, 'sine');
    } else {
      this.tone(520, 310, 0.09, 0.045, 'sine');
    }
  }
}

export const soundEngine = new SoundEngine();
