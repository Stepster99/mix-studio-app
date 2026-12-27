/** Hands over what the microphone hears, with the time at which it was heard. */
registerProcessor(
  "tape",
  class extends AudioWorkletProcessor {
    constructor() {
      super();
      this.bit = new Float32Array(1024);
      this.n = 0;
      this.at = 0;
    }
    process([sides]) {
      if (!this.n) this.at = currentFrame;
      const long = sides[0] ? sides[0].length : 128;
      for (let i = 0; i < long; i++) {
        let v = 0;
        for (const s of sides) v += s[i];
        // Many microphones send the same on both sides, some only on one.
        this.bit[this.n + i] = sides.length > 1 ? v * 0.7 : v;
      }
      this.n += long;
      if (this.n >= this.bit.length) {
        this.port.postMessage({ at: this.at, d: this.bit }, [this.bit.buffer]);
        this.bit = new Float32Array(1024);
        this.n = 0;
      }
      return true;
    }
  },
);
