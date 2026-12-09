'use strict';

// `browser` is the promise-based WebExtensions namespace used by Firefox and
// Safari (and by Chrome 148+). Chrome exposes `chrome`, whose Manifest V3 APIs
// also return promises since Chrome 121 (and Chrome 148+ exposes `browser`).
const browser = globalThis.browser ?? globalThis.chrome;

export default browser;
