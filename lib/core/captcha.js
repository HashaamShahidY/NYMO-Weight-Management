/* =====================================================================
   NYMO specialist sites: "I am not a robot" check for the demo form
   Runs on this website alone: no outside captcha company, cookies or tracking.
   Ticking the box asks our server for a small signed puzzle, and the browser
   works it out (well under a second). A person never notices; a spam program
   has to pay that cost for every message, and each answer works once.
   Server side: lib/server/captcha.ts, or wordpress/theme/form-checks.php.
   ===================================================================== */

/** POST JSON; always resolves to { ok, status, body }, with status 0 when there was no reply */
export function postForm(url, data) {
  return fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) })
    .then(function (r) { return r.json().catch(function () { return {}; }).then(function (b) { return { ok: r.ok && b.ok !== false, status: r.status, body: b || {} }; }); },
      function () { return { ok: false, status: 0, body: {} }; });
}

var K = [], H0 = [];
(function () { // SHA-256 constants: the fractions of the roots of the first 64 primes
  var frac = function (x) { return ((x - Math.floor(x)) * 4294967296) | 0; };
  for (var n = 2, i = 0; i < 64; n++) {
    for (var p = 2, prime = true; p * p <= n; p++) if (n % p === 0) { prime = false; break; }
    if (prime) { if (i < 8) H0.push(frac(Math.pow(n, 1 / 2))); K.push(frac(Math.pow(n, 1 / 3))); i++; }
  }
})();
var W = new Int32Array(64);

/** SHA-256 of a short plain text (under 56 characters), as 8 numbers. crypto.subtle needs https, and is slower for this. */
export function sha256(s) {
  var i, t1, t2, a, b;
  W.fill(0, 0, 16);
  for (i = 0; i < s.length; i++) W[i >> 2] |= s.charCodeAt(i) << (24 - (i % 4) * 8);
  W[i >> 2] |= 128 << (24 - (i % 4) * 8);
  W[15] = s.length * 8;
  for (i = 16; i < 64; i++) {
    a = W[i - 15]; b = W[i - 2];
    W[i] = W[i - 16] + ((a >>> 7 | a << 25) ^ (a >>> 18 | a << 14) ^ a >>> 3) + W[i - 7] + ((b >>> 17 | b << 15) ^ (b >>> 19 | b << 13) ^ b >>> 10) | 0;
  }
  var h = H0.slice();
  for (i = 0; i < 64; i++) {
    var e = h[4]; a = h[0];
    t1 = h[7] + ((e >>> 6 | e << 26) ^ (e >>> 11 | e << 21) ^ (e >>> 25 | e << 7)) + (e & h[5] ^ ~e & h[6]) + K[i] + W[i] | 0;
    t2 = ((a >>> 2 | a << 30) ^ (a >>> 13 | a << 19) ^ (a >>> 22 | a << 10)) + (a & h[1] ^ a & h[2] ^ h[1] & h[2]) | 0;
    h = [t1 + t2 | 0, a, h[1], h[2], h[3] + t1 | 0, e, h[5], h[6]];
  }
  return h.map(function (x, j) { return x + H0[j] | 0; });
}
export function hex(words) { return words.map(function (x) { return (x >>> 0).toString(16).padStart(8, "0"); }).join(""); }

/** Finds the number behind the puzzle, in short bursts so the page stays smooth. Resolves to the answer, or "" */
export function solve(q, signal) {
  return new Promise(function (done) {
    var n = 0, want = parseInt(q.challenge.slice(0, 8), 16) | 0, ch = new MessageChannel();
    var end = function (v) { ch.port1.close(); done(v); };
    ch.port1.onmessage = function () {
      if (signal && signal.aborted) return end("");
      for (var stop = performance.now() + 12; performance.now() < stop;) {
        for (var i = 0; i < 200; i++, n++) {
          if (n > q.max) return end("");
          var h = sha256(q.salt + n);
          if (h[0] === want && hex(h) === q.challenge) return end(q.salt + n + "." + q.sig);
        }
      }
      ch.port2.postMessage(0);
    };
    ch.port2.postMessage(0);
  });
}

/**
 * The tick box. token() resolves to an answer the enquiry can carry, or "" when the box is not
 * ticked or the check could not finish; fresh() works out a new one after the server refused the last.
 */
export function initCaptcha(o) {
  var box = o.root.querySelector("input"), note = o.root.querySelector("[data-captcha-note]");
  var run = null, at = 0;
  function show(state, text) { o.root.dataset.state = state; note.textContent = text || ""; }
  function start() {
    var mine, began = Date.now();
    show("busy", "Checking…");
    mine = run = postForm(o.url, {}).then(function (r) {
      if (!r.ok || !r.body.challenge) return "";
      return solve(r.body, o.signal);
    }).then(function (answer) {
      return new Promise(function (ok) { setTimeout(function () { ok(answer); }, Math.max(0, 450 - (Date.now() - began))); });
    }).then(function (answer) {
      if (mine !== run || o.signal.aborted) return "";
      at = Date.now();
      if (answer) { show("done", "Thank you"); o.onDone(); }
      else { run = null; box.checked = false; show("idle"); o.onFail(); }
      return answer;
    });
    return mine;
  }
  box.addEventListener("change", function () { if (box.checked) start(); else { run = null; show("idle"); } }, { signal: o.signal });
  if (box.checked) start(); // the browser put the tick back after going Back
  return {
    ticked: function () { return box.checked; },
    token: function () { return !box.checked ? Promise.resolve("") : run && (!at || Date.now() - at < 12 * 60000) ? run : start(); }, // each lasts 15 minutes
    fresh: start
  };
}
