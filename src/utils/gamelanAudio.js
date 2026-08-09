// Web Audio API Synthesizer for Continuous Gamelan Nusantara Melody
class GamelanSynthesizer {
  constructor() {
    this.audioCtx = null;
    this.isPlaying = false;
    this.intervalId = null;
    this.gongIntervalId = null;
    this.masterGain = null;
    this.stepIndex = 0;
  }

  init() {
    if (!this.audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.audioCtx = new AudioContext();
    }
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  start() {
    this.init();
    if (this.isPlaying) return;

    this.isPlaying = true;
    this.stepIndex = 0;

    this.masterGain = this.audioCtx.createGain();
    this.masterGain.gain.setValueAtTime(0.25, this.audioCtx.currentTime);
    this.masterGain.connect(this.audioCtx.destination);

    // Warm Ambient Pad Drone (continuous background hum)
    this.startDronePad();

    // Deep Gong stroke every 4 seconds
    this.playGong();
    this.gongIntervalId = setInterval(() => {
      if (this.isPlaying) this.playGong();
    }, 4000);

    // Continuous, Rhythmic Gamelan Melody (every 350ms for steady, noticeable rhythm)
    const playRhythmicMelody = () => {
      if (!this.isPlaying) return;

      this.playGamelanStep(this.stepIndex);
      this.stepIndex = (this.stepIndex + 1) % 16;

      // Fast, rhythmic tempo: 350ms interval between notes
      this.intervalId = setTimeout(playRhythmicMelody, 350);
    };

    playRhythmicMelody();
  }

  stop() {
    this.isPlaying = false;
    if (this.intervalId) clearTimeout(this.intervalId);
    if (this.gongIntervalId) clearInterval(this.gongIntervalId);

    if (this.masterGain && this.audioCtx) {
      // Fade out over 0.4s
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, this.audioCtx.currentTime + 0.4);
      setTimeout(() => {
        if (this.masterGain) {
          this.masterGain.disconnect();
          this.masterGain = null;
        }
      }, 400);
    }
  }

  // Play a rhythmic Gamelan Pelog/Slendro melody sequence
  playGamelanStep(step) {
    if (!this.audioCtx || !this.isPlaying) return;

    // Pelog & Slendro traditional frequencies (Bonang Barung & Bonang Penerus)
    const scale = [220, 247.5, 277.18, 329.63, 369.99, 440, 554.37, 659.25];
    
    // Traditional Gending pattern sequence
    const pattern = [0, 2, 4, 3, 5, 2, 6, 4, 1, 3, 5, 7, 4, 2, 5, 0];
    const noteIdx = pattern[step % pattern.length];
    const freq = scale[noteIdx];

    const now = this.audioCtx.currentTime;

    // Primary metallic note (Sine)
    const osc = this.audioCtx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    // Metallic overtone (Triangle pitched 2.76x for authentic metallic bronze bell timbre)
    const oscHarmonic = this.audioCtx.createOscillator();
    oscHarmonic.type = 'triangle';
    oscHarmonic.frequency.setValueAtTime(freq * 2.76, now);

    const noteGain = this.audioCtx.createGain();
    noteGain.gain.setValueAtTime(0, now);
    noteGain.gain.linearRampToValueAtTime(0.22, now + 0.015); // Snappy attack
    noteGain.gain.exponentialRampToValueAtTime(0.001, now + 1.2); // Resonant decay

    const harmonicGain = this.audioCtx.createGain();
    harmonicGain.gain.setValueAtTime(0, now);
    harmonicGain.gain.linearRampToValueAtTime(0.09, now + 0.01);
    harmonicGain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);

    osc.connect(noteGain);
    oscHarmonic.connect(harmonicGain);

    noteGain.connect(this.masterGain);
    harmonicGain.connect(this.masterGain);

    osc.start(now);
    oscHarmonic.start(now);

    osc.stop(now + 1.3);
    oscHarmonic.stop(now + 0.5);

    // Add interlocking secondary Bonang Penerus note on even steps for rich polyphony
    if (step % 2 === 0) {
      const highFreq = scale[(noteIdx + 3) % scale.length] * 2; // Octave higher
      const oscHigh = this.audioCtx.createOscillator();
      oscHigh.type = 'sine';
      oscHigh.frequency.setValueAtTime(highFreq, now + 0.1);

      const highGain = this.audioCtx.createGain();
      highGain.gain.setValueAtTime(0, now + 0.1);
      highGain.gain.linearRampToValueAtTime(0.1, now + 0.12);
      highGain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);

      oscHigh.connect(highGain);
      highGain.connect(this.masterGain);

      oscHigh.start(now + 0.1);
      oscHigh.stop(now + 0.7);
    }
  }

  // Play deep resonant Gong sound
  playGong() {
    if (!this.audioCtx || !this.isPlaying) return;

    const now = this.audioCtx.currentTime;

    const osc1 = this.audioCtx.createOscillator();
    const osc2 = this.audioCtx.createOscillator();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(55, now); // Low A1

    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(110.5, now); // Detuned A2

    const gongGain = this.audioCtx.createGain();
    gongGain.gain.setValueAtTime(0, now);
    gongGain.gain.linearRampToValueAtTime(0.38, now + 0.08);
    gongGain.gain.exponentialRampToValueAtTime(0.0001, now + 3.8);

    osc1.connect(gongGain);
    osc2.connect(gongGain);
    gongGain.connect(this.masterGain);

    osc1.start(now);
    osc2.start(now);

    osc1.stop(now + 4.0);
    osc2.stop(now + 4.0);
  }

  // Soothing Background Pad Drone
  startDronePad() {
    if (!this.audioCtx || !this.isPlaying) return;

    const now = this.audioCtx.currentTime;
    const droneOsc = this.audioCtx.createOscillator();
    droneOsc.type = 'sine';
    droneOsc.frequency.setValueAtTime(110, now);

    const droneGain = this.audioCtx.createGain();
    droneGain.gain.setValueAtTime(0, now);
    droneGain.gain.linearRampToValueAtTime(0.06, now + 1.5);

    droneOsc.connect(droneGain);
    droneGain.connect(this.masterGain);

    droneOsc.start(now);
  }
}

export const gamelanAudio = new GamelanSynthesizer();
