/* English Steps — optional on-phone speech checker.
   Records with the microphone, stops automatically after the learner finishes speaking, and turns the
   recording into text with Whisper tiny (English) in a background worker (asr-worker.js).
   Turned on in Settings › Speech checker › On-phone. Nothing is sent to a server after the one-time download. */
'use strict';

const DeviceASR = {
  MODEL: 'Xenova/whisper-tiny.en', SIZE_MB: 55,
  worker: null, ready: false, loading: false, error: '', pct: 0, files: {}, pending: {}, nextId: 1, loadPromise: null, testHost: null,
  supported() { return !!(window.Worker && window.WebAssembly && canRecord && (window.AudioContext || window.webkitAudioContext) && (window.OfflineAudioContext || window.webkitOfflineAudioContext) && window.caches); },
  changed() { const el = $('dasr'); if (el) el.outerHTML = deviceAsrStatusHtml(); refreshMicButtons(); },
  start() {
    if (this.ready) return Promise.resolve();
    if (this.loading && this.loadPromise) return this.loadPromise;
    this.loading = true; this.error = ''; this.pct = 0; this.files = {};
    this.loadPromise = new Promise((ok, bad) => { this._ok = ok; this._bad = bad; });
    try {
      this.worker = new Worker('asr-worker.js', {type: 'module'});
      this.worker.onmessage = e => this.onMsg(e.data);
      this.worker.onerror = e => this.fail((e && e.message) || 'The speech checker could not start on this phone.');
      this.worker.postMessage({type: 'load', model: this.MODEL, wasmBase: new URL('vendor/', location.href).href, remoteHost: this.testHost || undefined});
      srLog('on-phone checker: loading');
    } catch (e) { this.fail(e.message); }
    this.changed();
    return this.loadPromise;
  },
  onMsg(m) {
    if (m.type === 'progress') {
      const p = m.p || {};
      if (p.file && p.total) { this.files[p.file] = {loaded: p.loaded || 0, total: p.total}; if (p.status === 'done') this.files[p.file].loaded = p.total; }
      const f = Object.values(this.files), tot = f.reduce((a, x) => a + x.total, 0), got = f.reduce((a, x) => a + x.loaded, 0);
      const pct = tot ? Math.floor(got / tot * 100) : 0;
      if (pct !== this.pct) { this.pct = pct; clearTimeout(this._t); this._t = setTimeout(() => this.changed(), 250); }
    } else if (m.type === 'ready') {
      this.ready = true; this.loading = false; this.pct = 100; state.settings.deviceReady = true; save(); srLog('on-phone checker: ready');
      this._ok && this._ok(); this.changed();
    } else if (m.type === 'error' && m.id == null) {
      this.fail(m.error);
    } else if (m.type === 'result' || m.type === 'error') {
      const P = this.pending[m.id]; delete this.pending[m.id];
      if (P) m.type === 'result' ? P.ok(m.text) : P.bad(new Error(m.error));
    }
  },
  fail(msg) {
    srLog('on-phone checker error: ' + msg);
    this.loading = false; this.ready = false;
    this.error = /fetch|network|load failed|Failed to fetch|NetworkError/i.test(msg) ? 'The download failed. Check the internet connection and try again.' : msg;
    try { this.worker && this.worker.terminate(); } catch (e) {}
    this.worker = null; this._bad && this._bad(new Error(this.error)); this.loadPromise = null; this.changed();
  },
  async transcribe(pcm) {
    await this.start();
    return new Promise((ok, bad) => { const id = this.nextId++; this.pending[id] = {ok, bad}; this.worker.postMessage({type: 'run', id, audio: pcm}, [pcm.buffer]); });
  },
  async isDownloaded() {
    try { const keys = await (await caches.open('transformers-cache')).keys(); return keys.some(k => /encoder_model_quantized/.test(k.url)) && keys.some(k => /decoder_model_merged_quantized/.test(k.url)); }
    catch (e) { return false; }
  },
  async remove() {
    try { this.worker && this.worker.terminate(); } catch (e) {}
    this.worker = null; this.ready = false; this.loading = false; this.loadPromise = null; this.error = '';
    try { await caches.delete('transformers-cache'); } catch (e) {}
    state.settings.deviceReady = false; if (state.settings.speech === 'device') state.settings.speech = 'browser'; save(); this.changed();
  }
};
const usingDevice = () => state.settings.speech === 'device' && DeviceASR.supported();
const canCheckSpeech = () => usingDevice() || canRecognize;
// Picks the speech checker the learner chose in Settings.
function listen(o) { return usingDevice() ? recognizeDevice(o) : recognize(o); }

// Converts a recording to 16 kHz mono, which is what Whisper expects.
async function blobTo16k(blob) {
  const AC = window.AudioContext || window.webkitAudioContext;
  AUDIO_CTX = AUDIO_CTX || new AC();
  const data = await blob.arrayBuffer();
  const decoded = await new Promise((ok, bad) => { const p = AUDIO_CTX.decodeAudioData(data, ok, bad); if (p && p.then) p.then(ok, bad); });
  const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  const len = Math.max(1, Math.ceil(decoded.duration * 16000)), off = new OAC(1, len, 16000);
  const src = off.createBufferSource(); src.buffer = decoded; src.connect(off.destination); src.start(0);
  const out = await new Promise((ok, bad) => { off.oncomplete = e => ok(e.renderedBuffer); const p = off.startRendering(); if (p && p.then) p.then(ok, bad); });
  return new Float32Array(out.getChannelData(0));
}
// Whisper sometimes writes sound labels like [BLANK_AUDIO] or (music) — remove them.
const cleanWhisper = t => String(t || '').replace(/\[[^\]]*\]|\([^)]*\)|\*[^*]*\*/g, ' ').replace(/\s+/g, ' ').trim();

// Records one answer (or a whole free talk) and returns the words heard. Same callbacks as recognize().
function recognizeDevice(o) {
  let stopped = false, chunks = [], stream = null, mr = null, ctx = null, meter = null, speechSeen = false, lastLoud = 0, floor = 0.008, autoStop = true;
  const t0 = Date.now();
  const stopRec = () => { if (stopped) return; stopped = true; clearInterval(meter); try { mr && mr.state !== 'inactive' && mr.stop(); } catch (e) {} };
  (async () => {
    try {
      TTS.stop(true); if (CUR_PLAY) { CUR_PLAY.stop(); CUR_PLAY = null; } if (Rec.on) await Rec.stop(); killSR(ACTIVE_SR);
      DeviceASR.start().catch(() => {}); // load (or download) the model while recording
      stream = await navigator.mediaDevices.getUserMedia({audio: {echoCancellation: true, noiseSuppression: true}});
      if (stopped) { stream.getTracks().forEach(t => t.stop()); return; }
      mr = new MediaRecorder(stream);
      mr.ondataavailable = e => e.data && e.data.size && chunks.push(e.data);
      mr.onstop = async () => {
        stream.getTracks().forEach(t => t.stop()); try { ctx && ctx.close(); } catch (e) {}
        const secs = (Date.now() - t0) / 1000, blob = new Blob(chunks, {type: mr.mimeType || 'audio/mp4'}), url = URL.createObjectURL(blob);
        if (autoStop && !speechSeen) { srLog('on-phone: no voice detected'); o.onEnd && o.onEnd('', {stall: 'nosound', url, streak: ++srFailStreak}); return; }
        if (!DeviceASR.ready) o.onPhase && o.onPhase('loading');
        try { await DeviceASR.start(); } catch (e) { o.onError && o.onError('device: ' + e.message); return; }
        o.onPhase && o.onPhase('checking'); srLog('on-phone: checking ' + secs.toFixed(1) + ' s of audio');
        try {
          const t1 = Date.now(), text = cleanWhisper(await DeviceASR.transcribe(await blobTo16k(blob)));
          srLog('on-phone heard: "' + text + '" (' + ((Date.now() - t1) / 1000).toFixed(1) + ' s)');
          if (text) srFailStreak = 0; else srFailStreak++;
          lastAudioOut = Date.now(); o.onEnd && o.onEnd(text, {url, engine: 'device', streak: srFailStreak});
        } catch (e) { o.onError && o.onError('device: ' + e.message); }
      };
      mr.start(250); srLog('on-phone: recording'); o.onPhase && o.onPhase('listening');
      // Volume meter: stop after the learner finishes speaking (or if nothing is said).
      try {
        const AC = window.AudioContext || window.webkitAudioContext; ctx = new AC();
        if (ctx.state === 'suspended') await ctx.resume();
        const an = ctx.createAnalyser(); an.fftSize = 1024; ctx.createMediaStreamSource(stream).connect(an);
        const buf = new Float32Array(an.fftSize);
        if (ctx.state !== 'running') throw new Error('meter not running');
        meter = setInterval(() => {
          an.getFloatTimeDomainData(buf); let s = 0; for (let i = 0; i < buf.length; i++) s += buf[i] * buf[i];
          const rms = Math.sqrt(s / buf.length), el = Date.now() - t0;
          if (el < 350) { floor = Math.min(0.04, Math.max(floor, rms)); return; }
          if (rms > Math.max(0.012, floor * 2.2)) { if (!speechSeen) srLog('on-phone: voice detected'); speechSeen = true; lastLoud = Date.now(); }
          if (o.continuous) { if (o.maxMs && el > o.maxMs) stopRec(); return; }
          if (speechSeen && Date.now() - lastLoud > 1300) stopRec();
          else if (!speechSeen && el > 8000) stopRec();
          else if (el > 15000) stopRec();
        }, 100);
      } catch (e) {
        autoStop = false; srLog('on-phone: automatic stop unavailable, tap to stop');
        if (!o.continuous) meter = setInterval(() => { if (Date.now() - t0 > 12000) stopRec(); }, 250);
      }
    } catch (e) {
      stopped = true; clearInterval(meter);
      o.onError && o.onError(e && e.name === 'NotAllowedError' ? 'not-allowed' : (e && (e.message || e.name)) || 'microphone problem');
    }
  })();
  return {stop: stopRec};
}

// ---------- Settings panel pieces ----------
function deviceAsrStatusHtml() {
  const D = DeviceASR, s = state.settings;
  if (!D.supported()) return `<div id="dasr" class="note">This browser can't run the on-phone checker.</div>`;
  if (s.speech !== 'device') return '<div id="dasr"></div>';
  let h = '';
  if (D.ready) h = `<div class="fb good">✅ On-phone checker is ready. It works offline.</div>`;
  else if (D.loading) h = `<div class="fb"><b>${s.deviceReady ? 'Loading the checker…' : 'Downloading… ' + D.pct + '%'}</b><div class="bar" style="margin-top:6px"><span style="width:${s.deviceReady ? 100 : D.pct}%"></span></div><span class="small muted">${s.deviceReady ? 'This takes a few seconds.' : 'About ' + D.SIZE_MB + ' MB, one time only. Keep the app open.'}</span></div>`;
  else if (D.error) h = `<div class="fb bad">❌ ${esc(D.error)}</div><button class="primary" style="width:100%;margin-top:8px" data-act="dasrGet">Try again</button>`;
  else if (s.deviceReady) h = `<div class="fb good">✅ Downloaded. It loads when you tap 🎤.</div>`;
  else h = `<div class="fb">The checker needs a one-time download of about <b>${D.SIZE_MB} MB</b>. Wi-Fi is recommended.</div><button class="primary" style="width:100%;margin-top:8px" data-act="dasrGet">⬇ Download now</button>`;
  if (s.deviceReady && !D.loading) h += `<button class="small ghost" style="margin-top:8px" data-act="dasrRemove">Remove download (frees about ${D.SIZE_MB} MB)</button>`;
  return `<div id="dasr" style="margin-top:10px">${h}</div>`;
}
function speechEngineHtml() {
  const s = state.settings, dev = s.speech === 'device', ok = DeviceASR.supported();
  return `<div class="eyebrow" style="margin-top:4px">Speech checker</div>
    <button class="lvpick ${!dev ? 'on' : ''}" data-act="engine" data-k="browser" ${canRecognize ? '' : 'disabled'}><b>📶 Built-in</b><small>Uses the phone's speech service. Fast, but needs internet, and on iPhone it sometimes misses a try.${canRecognize ? '' : ' Not available in this browser.'}</small></button>
    <button class="lvpick ${dev ? 'on' : ''}" data-act="engine" data-k="device" ${ok ? '' : 'disabled'}><b>📱 On-phone</b><small>Private and works offline. More reliable on iPhone. One-time download (about ${DeviceASR.SIZE_MB} MB); each check takes a few seconds.</small></button>
    ${deviceAsrStatusHtml()}`;
}
ACT.engine = b => {
  state.settings.speech = b.dataset.k; save();
  if (b.dataset.k === 'device' && state.settings.deviceReady) DeviceASR.start().catch(() => {});
  render();
};
ACT.dasrGet = () => { DeviceASR.start().then(() => toast('✅ The on-phone speech checker is ready.')).catch(() => {}); };
ACT.dasrRemove = async () => { if (!confirm(`Remove the on-phone speech checker? You can download it again later (about ${DeviceASR.SIZE_MB} MB).`)) return; await DeviceASR.remove(); render(); toast('Removed.'); };
// Before the first use, ask before a large download.
function deviceReadyOrAsk() {
  if (!usingDevice() || state.settings.deviceReady || DeviceASR.loading) return true;
  if (!confirm(`The on-phone speech checker needs a one-time download of about ${DeviceASR.SIZE_MB} MB (Wi-Fi recommended). Download it now?`)) return false;
  DeviceASR.start().then(() => toast('✅ The on-phone speech checker is ready.')).catch(() => {});
  return true;
}
// Updates mic button labels while the checker is downloading or working.
function refreshMicButtons() { const r = route(); if ((r[0] === 'm' && (r[1] === 'speaking' || r[1] === 'smalltalk'))) render(); }
// Keep the model ready in memory on speech screens so the first check is quick.
addEventListener('hashchange', () => { const r = route(); if (usingDevice() && state.settings.deviceReady && !DeviceASR.ready && !DeviceASR.loading && ((r[0] === 'm' && (r[1] === 'speaking' || r[1] === 'smalltalk')) || r[0] === 'settings')) DeviceASR.start().catch(() => {}); });
if (window.__ES_TEST_ASR) Object.assign(DeviceASR, window.__ES_TEST_ASR); // used only by automated tests
