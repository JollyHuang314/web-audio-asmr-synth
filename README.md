# Web Audio ASMR Synth

Zero-dependency procedural **Web Audio API** sound synthesizer for tactile browser games and ASMR simulations—**0 KB of MP3/WAV assets**.

- **Interactive Live Soundboard (GitHub Pages):** https://jollyhuang314.github.io/web-audio-asmr-synth/
- **Used in Production:** [Blackhead Removal Game](https://blackheadgame.me/) — Free 3D ASMR Pore Clinic built with Three.js & WebGL
- **Focused Zone Mode:** [Nose Blackhead Removal Game](https://blackheadgame.me/nose-blackhead-removal-game)

## Why Procedural Web Audio?

1. **Zero download overhead:** Eliminates megabytes of audio assets so 3D WebGL browser games load fast on mobile connections.
2. **No loop fatigue:** Every call randomizes pitch, filter cutoff, and micro-transient timing so repeated interactions never sound robotic.
3. **Pure vanilla ES module:** Works directly in modern desktop and mobile browsers with zero build step.

## Quick Start

```js
import { AsmrSynth } from "./asmr-synth.js";

const synth = new AsmrSynth();

// Trigger inside any user gesture (pointerdown / click)
synth.playPop(1.0);       // Extraction pop + bandpass transient click
synth.playSteam(0.45);    // Warm steam towel whoosh
synth.playStripPeel(7);   // Charcoal pore strip peel crackle sequence
synth.playVacuum(2, 0.4); // Vacuum suction hum (levels 1-4)
synth.playWipe(0.28);     // Cooling wet wipe glide
```

## Included Methods

| Method | Synthesis Technique | Typical Use Case |
| --- | --- | --- |
| `playPop(intensity)` | Pitch-swept triangle oscillator + short bandpass noise transient | Tactile click / pop interactions |
| `playSteam(duration)` | Sine-enveloped white noise through a low-pass filter | Steam, mist, soft airflow |
| `playStripPeel(clicks)` | Staggered high-Q bandpass micro-transients | Peel / rip / velcro feedback |
| `playVacuum(level, duration)` | Low-frequency filtered sawtooth + air noise | Suction / motor hum |
| `playWipe(duration)` | Soft bandpass-filtered noise glide | Fabric / brush / wipe motion |

## License

MIT — feel free to use in your own Three.js, Canvas, or HTML5 browser games.
