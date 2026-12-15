Third-party files used by the optional on-phone speech checker (Settings > Speech checker > On-phone).

transformers.min.js            Transformers.js 4.3.2 by Hugging Face. Apache License 2.0 (see LICENSE-transformers-js.txt).
                               https://github.com/huggingface/transformers.js
ort-wasm-simd-threaded.mjs/.wasm  ONNX Runtime Web 1.31.0-dev.20260914-8d85527a0 by Microsoft. MIT License.
                               https://github.com/microsoft/onnxruntime  (Copyright (c) Microsoft Corporation.)

The speech model itself (Xenova/whisper-tiny.en, OpenAI Whisper tiny English, MIT License, about 41 MB)
is downloaded from huggingface.co the first time the learner turns on the on-phone checker, then kept on the phone.
