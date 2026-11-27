class CalmAudioEngine {
  private ctx: AudioContext | null = null;
  private sfxEnabled = true;
  private ambientEnabled = false;
  private ambientTimer: number | null = null;
  private ambientStep = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setSfxEnabled(enabled: boolean): void {
    this.sfxEnabled = enabled;
  }

  public getSfxEnabled(): boolean {
    return this.sfxEnabled;
  }

  public setAmbientEnabled(enabled: boolean): void {
    this.ambientEnabled = enabled;
    if (enabled) {
      this.startAmbient();
    } else {
      this.stopAmbient();
    }
  }

  public getAmbientEnabled(): boolean {
    return this.ambientEnabled;
  }

  private playTone(
    freq: number,
    duration = 0.28,
    volume = 0.08,
    type: OscillatorType = 'sine',
    delay = 0
  ): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  public playStep(direction: 'forward' | 'backward' | 'neutral' = 'neutral'): void {
    if (!this.sfxEnabled) return;
    if (direction === 'forward') {
      this.playTone(523.25, 0.22, 0.07, 'sine');
    } else if (direction === 'backward') {
      this.playTone(392.0, 0.22, 0.07, 'sine');
    } else {
      this.playTone(440.0, 0.2, 0.06, 'triangle');
    }
  }

  public playSliceSelect(index: number): void {
    if (!this.sfxEnabled) return;
    const pentatonic = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
    const freq = pentatonic[index % pentatonic.length];
    this.playTone(freq, 0.24, 0.06, 'sine');
  }

  public playSuccess(): void {
    if (!this.sfxEnabled) return;
    this.playTone(523.25, 0.26, 0.07, 'sine', 0);
    this.playTone(659.25, 0.28, 0.07, 'sine', 0.11);
    this.playTone(783.99, 0.42, 0.08, 'sine', 0.22);
  }

  public playGentleRetry(): void {
    if (!this.sfxEnabled) return;
    this.playTone(329.63, 0.22, 0.05, 'triangle', 0);
    this.playTone(293.66, 0.28, 0.04, 'triangle', 0.12);
  }

  public playCelebration(): void {
    if (!this.sfxEnabled) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.45, 0.07, 'sine', idx * 0.12);
    });
  }

  private startAmbient(): void {
    if (typeof window === 'undefined') return;
    this.stopAmbient();
    const notes = [261.63, 329.63, 392.0, 440.0, 392.0, 329.63, 293.66, 329.63];
    const tick = () => {
      if (!this.ambientEnabled) return;
      const freq = notes[this.ambientStep % notes.length];
      this.playTone(freq, 1.4, 0.025, 'sine', 0);
      this.ambientStep += 1;
    };
    tick();
    this.ambientTimer = window.setInterval(tick, 1300);
  }

  public stopAmbient(): void {
    if (this.ambientTimer !== null) {
      clearInterval(this.ambientTimer);
      this.ambientTimer = null;
    }
  }
}

export const calmAudio = new CalmAudioEngine();
