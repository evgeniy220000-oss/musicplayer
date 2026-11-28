// Ambient Lo-Fi Web Audio fallback when a track has no external stream URL
class SynthFallback {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.interval = null;
    this.step = 0;
  }

  start() {
    if (this.isPlaying) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      this.isPlaying = true;
      const chords = [
        [220, 261.63, 329.63, 392.0], // Am7
        [174.61, 220, 261.63, 329.63], // Fmaj7
        [196.0, 246.94, 293.66, 392.0], // G6
        [164.81, 196.0, 246.94, 293.66], // Em7
      ];

      const playChord = () => {
        if (!this.isPlaying || !this.ctx) return;
        const chord = chords[this.step % chords.length];
        this.step++;
        const now = this.ctx.currentTime;

        chord.forEach((freq) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now);

          gain.gain.setValueAtTime(0.001, now);
          gain.gain.exponentialRampToValueAtTime(0.035, now + 0.4);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 2.3);

          osc.connect(gain);
          gain.connect(this.ctx.destination);

          osc.start(now);
          osc.stop(now + 2.4);
        });
      };

      playChord();
      this.interval = setInterval(playChord, 2400);
    } catch (e) {
      console.warn('Web Audio fallback unavailable:', e);
    }
  }

  stop() {
    this.isPlaying = false;
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
  }
}

export const synthFallback = new SynthFallback();
