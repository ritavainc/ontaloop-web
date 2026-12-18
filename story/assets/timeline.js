(function (root) {
  'use strict';
  class SceneTimeline {
    constructor(durations) {
      if (!Array.isArray(durations) || durations.length !== 4 || durations.some(x => !Number.isFinite(x) || x <= 0)) throw new TypeError('Four positive durations required');
      this.durations = durations.slice(); this.phase = 0; this.elapsed = 0; this.playing = false; this.complete = false;
    }
    play() { if (this.complete) this.seek(0); this.playing = true; }
    pause() { this.playing = false; }
    seek(phase) {
      if (!Number.isInteger(phase) || phase < 0 || phase >= this.durations.length) throw new RangeError('Unknown phase');
      this.phase = phase; this.elapsed = 0; this.complete = false;
    }
    advance(delta) {
      if (!Number.isFinite(delta) || delta < 0) throw new TypeError('Non-negative finite time required');
      if (!this.playing || this.complete) return;
      this.elapsed += delta;
      while (this.elapsed >= this.durations[this.phase]) {
        if (this.phase === this.durations.length - 1) { this.elapsed = this.durations[this.phase]; this.complete = true; this.playing = false; break; }
        this.elapsed -= this.durations[this.phase]; this.phase += 1;
      }
    }
    get progress() { return this.elapsed / this.durations[this.phase]; }
  }
  function parseControl(message, sourceIsParent) {
    if (!sourceIsParent || !message || typeof message !== 'object' || Array.isArray(message) || message.channel !== 'ontaloop-motion-v1') return null;
    if (message.action === 'visibility' && typeof message.visible === 'boolean') return {action:'visibility', visible:message.visible};
    if (['pause','play','replay'].includes(message.action)) return {action:message.action};
    if (message.action === 'seek' && Number.isInteger(message.phase) && message.phase >= 0 && message.phase < 4) return {action:'seek',phase:message.phase};
    return null;
  }
  const api = {SceneTimeline, parseControl};
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.OntaloopMotion = api;
})(typeof window !== 'undefined' ? window : globalThis);
