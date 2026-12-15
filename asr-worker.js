/* English Steps — on-phone speech checker (runs in a background worker so the screen stays smooth).
   Uses Whisper tiny (English) through Transformers.js. The first time, the model (about 41 MB) is
   downloaded from huggingface.co and kept on the phone; after that it works offline.
   Messages in:  {type:'load', model, wasmBase}  {type:'run', id, audio: Float32Array (16 kHz mono)}
   Messages out: {type:'progress', p} {type:'ready'} {type:'result', id, text} {type:'error', id?, error} */
import { pipeline, env } from './vendor/transformers.min.js';

let asr = null;
self.onmessage = async e => {
  const m = e.data;
  if (m.type === 'load') {
    try {
      env.allowLocalModels = false;
      if (m.remoteHost) { env.remoteHost = m.remoteHost; env.remotePathTemplate = '{model}/'; } // for testing only
      env.useBrowserCache = true;
      // Use the plain (CPU) engine shipped with the app: smaller than the WebGPU build and works on all phones.
      env.backends.onnx.wasm.wasmPaths = {mjs: m.wasmBase + 'ort-wasm-simd-threaded.mjs', wasm: m.wasmBase + 'ort-wasm-simd-threaded.wasm'};
      env.backends.onnx.wasm.numThreads = 1; // GitHub Pages can't enable multi-threading
      asr = await pipeline('automatic-speech-recognition', m.model, {
        dtype: 'q8', device: 'wasm',
        progress_callback: p => self.postMessage({type: 'progress', p: {status: p.status, file: p.file, loaded: p.loaded, total: p.total}})
      });
      self.postMessage({type: 'ready'});
    } catch (err) {
      self.postMessage({type: 'error', error: String((err && err.message) || err)});
    }
  } else if (m.type === 'run') {
    try {
      if (!asr) throw new Error('The speech checker is not loaded yet.');
      const long = m.audio.length > 30 * 16000;
      const out = await asr(m.audio, long ? {chunk_length_s: 30, stride_length_s: 5} : {});
      self.postMessage({type: 'result', id: m.id, text: (out && out.text) || ''});
    } catch (err) {
      self.postMessage({type: 'error', id: m.id, error: String((err && err.message) || err)});
    }
  }
};
