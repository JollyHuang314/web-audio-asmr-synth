/**
 * web-audio-asmr-synth (MIT License)
 * Zero-dependency procedural Web Audio API synthesizer for tactile ASMR & browser game SFX.
 * Built for Blackhead Removal Game (https://blackheadgame.me/).
 */

export class AsmrSynth {
  constructor() {
    this.ctx = null;
  }

  _ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
    return this.ctx;
  }

  /** Crisp tactile extraction pop with subtle pitch randomization */
  playPop(intensity = 1.0) {
    const ctx = this._ensureContext();
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const baseFreq = 250 + Math.random() * 100;

    osc.type = "triangle";
    osc.frequency.setValueAtTime(baseFreq * 1.85, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.42, now + 0.065);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.24 * intensity, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.08);

    this._noiseBurst(0.028, 1500 + Math.random() * 500, 2.2, 0.13 * intensity, "bandpass");
  }

  /** Soft warm steam towel whoosh */
  playSteam(duration = 0.45) {
    this._noiseBurst(duration, 750, 0.7, 0.16, "lowpass");
  }

  /** Charcoal pore strip peel crackle sequence */
  playStripPeel(clicks = 7) {
    for (let i = 0; i < clicks; i++) {
      setTimeout(() => {
        this._noiseBurst(0.025, 2200 + Math.random() * 1200, 3.0, 0.12, "bandpass");
      }, i * (45 + Math.random() * 25));
    }
  }

  /** Cooling soothing wet wipe glide */
  playWipe(duration = 0.28) {
    this._noiseBurst(duration, 1100, 1.0, 0.11, "bandpass");
  }

  /** Gentle vacuum pore suction hum */
  playVacuum(level = 2, duration = 0.42) {
    const ctx = this._ensureContext();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const freq = 95 + level * 28;

    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(freq, now);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 320 + level * 140;

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.07, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);

    this._noiseBurst(duration, 480 + level * 200, 1.1, 0.09, "lowpass");
  }

  _noiseBurst(duration, frequency, q, peakGain, filterType) {
    const ctx = this._ensureContext();
    const now = ctx.currentTime;
    const size = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const buffer = ctx.createBuffer(1, size, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < size; i++) {
      const env = Math.sin((Math.PI * i) / size);
      data[i] = (Math.random() * 2 - 1) * env;
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.value = frequency;
    filter.Q.value = q;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(peakGain, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
  }
}
