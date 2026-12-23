// The only JavaScript in the game. It starts the Blood program, tells it what happened, and
// carries out the list of records it answers with. It must not know what any of it means:
// no names, no rules, no arithmetic about the game. `./mc check` enforces that and the size.
// The contract is wire/ops.blood.

/* wire:begin (written by ./mc pack, do not edit) */
const W = { OUT_MESH: 1, OUT_MESH_FREE: 2, OUT_BATCH: 3, OUT_BATCH_FREE: 4, OUT_PROGRAM: 5, OUT_UNIFORMS: 6, OUT_PASS: 7, OUT_STATE: 8, OUT_DRAW: 9, OUT_SHARPNESS: 10, PASS_SCREEN: 0, PASS_SHADOW: 1, PASS_CLEAR_COLOR: 1, PASS_CLEAR_DEPTH: 2, DRAW_DEPTH_TEST: 1, DRAW_DEPTH_WRITE: 2, DRAW_BLEND: 4, DRAW_ADD: 8, DRAW_CULL: 16, DRAW_SOLID: 19, OUT_SAMPLE: 20, OUT_PLAY: 21, OUT_STOP: 22, OUT_LOUDNESS: 23, OUT_REGION: 40, OUT_LABEL_TEXT: 41, OUT_LABEL_AT: 42, OUT_FOCUS: 43, OUT_COPY: 44, OUT_SHARE: 45, OUT_VIBRATE: 46, OUT_CANVAS: 47, OUT_SAVE: 60, OUT_FORGET: 61, OUT_REPORT: 62, OUT_LOSE_GRAPHICS: 63, REGIONS: 5, REGION_MESSAGE: 0, REGION_SETTINGS: 1, REGION_LIST: 2, REGION_WISH: 3, REGION_SPOKEN: 4, LABELS: 12, EVENT_WORDS: 8, IN_DOWN: 1, IN_MOVE: 2, IN_UP: 3, IN_CANCEL: 4, IN_WHEEL: 5, IN_KEY: 6, IN_CLICK: 7, IN_SIZE: 8, IN_HIDDEN: 9, IN_SHOWN: 10, IN_GRAPHICS_LOST: 11, IN_FLAGS: 12, IN_SOUND_READY: 13, IN_SAVE_FAILED: 14, IN_CRASH: 15, IN_TIMING: 16, KEY_ENTER: 0x110001, KEY_ESCAPE: 0x110002, KEY_BACKSPACE: 0x110003, KEY_LEFT: 0x110004, KEY_RIGHT: 0x110005, KEY_UP: 0x110006, KEY_DOWN: 0x110007, KEY_HOME: 0x110008, KEY_TAB: 0x110009, FLAG_REDUCED_MOTION: 1, FLAG_HIGH_CONTRAST: 2, FLAG_NO_GRAPHICS: 4, FLAG_TOUCH: 8, FLAG_SELF_TEST: 16, FLAG_BENCH: 32, FLAG_RECOVERED: 64, VERTEX_WORDS: 4, INSTANCE_WORDS: 8, UNIFORM_FLOATS: 128, };
/* wire:end */

const $ = (id) => document.getElementById(id);
const view = $('view');
const regions = [...document.querySelectorAll('[data-region]')];
const query = new URLSearchParams(location.search);
const encoder = new TextEncoder();
const decoder = new TextDecoder();
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const contrast = matchMedia('(prefers-contrast: more)');

let program; // the compiled game, kept so a crash can start it again
let game; // exports of the running copy
let state = 0n;
let inbox = 0, outbox = 0, room = 1 << 18; // room is in words
let words, floats, bytes, viewed; // views over the game's memory, remade when it grows
let stopped = false;

// ---- What happened ------------------------------------------------------------------------
const INBOX_EVENTS = 256;
const waiting = [];
const recent = []; // the last 50 events, for the crash report
const box = new DataView(new ArrayBuffer(4));
const bits = (f) => (box.setFloat32(0, f), box.getUint32(0));

function tell(kind, id = 0, x = 0, y = 0, a = 0, b = 0) {
  const time = Math.round(performance.now() * 10) >>> 0;
  const last = waiting[waiting.length - 1];
  const event = [kind, id >>> 0, bits(x), bits(y), a >>> 0, b >>> 0, time, 0];
  if (kind === W.IN_MOVE && last && last[0] === kind && last[1] === event[1]) waiting[waiting.length - 1] = event;
  else if (waiting.length < INBOX_EVENTS) waiting.push(event);
}

const flags = () =>
  (calm.matches ? W.FLAG_REDUCED_MOTION : 0) |
  (contrast.matches ? W.FLAG_HIGH_CONTRAST : 0) |
  (gl && !query.has('list') ? 0 : W.FLAG_NO_GRAPHICS) |
  (navigator.maxTouchPoints ? W.FLAG_TOUCH : 0) |
  (query.has('selftest') ? W.FLAG_SELF_TEST : 0) |
  (query.has('bench') ? W.FLAG_BENCH : 0);

function listen() {
  const kinds = { mouse: 0, touch: 1, pen: 2 };
  const pointer = (kind) => (e) => {
    if (kind === W.IN_DOWN) {
      try { view.setPointerCapture(e.pointerId); } catch {}
      document.activeElement?.blur?.();
    }
    if (kind === W.IN_DOWN || kind === W.IN_UP) wakeSound();
    tell(kind, e.pointerId, e.clientX, e.clientY, kinds[e.pointerType] ?? 0, e.buttons);
    e.preventDefault();
  };
  view.addEventListener('pointerdown', pointer(W.IN_DOWN));
  view.addEventListener('pointermove', pointer(W.IN_MOVE));
  view.addEventListener('pointerup', pointer(W.IN_UP));
  view.addEventListener('pointercancel', pointer(W.IN_CANCEL));
  view.addEventListener('contextmenu', (e) => e.preventDefault());
  view.addEventListener('wheel', (e) => {
    tell(W.IN_WHEEL, 0, e.clientX, e.deltaMode ? e.deltaY * 16 : e.deltaY);
    e.preventDefault();
  }, { passive: false });
  for (const name of ['gesturestart', 'gesturechange']) addEventListener(name, (e) => e.preventDefault());

  const named = {
    Enter: W.KEY_ENTER, Escape: W.KEY_ESCAPE, Backspace: W.KEY_BACKSPACE, Tab: W.KEY_TAB, Home: W.KEY_HOME,
    ArrowLeft: W.KEY_LEFT, ArrowRight: W.KEY_RIGHT, ArrowUp: W.KEY_UP, ArrowDown: W.KEY_DOWN,
  };
  addEventListener('keydown', (e) => {
    wakeSound();
    const at = document.activeElement;
    const onPage = at && at !== document.body && at !== view;
    if (onPage && e.key !== 'Escape') return; // buttons keep their own keys
    const id = named[e.key] ?? ([...e.key].length === 1 ? e.key.codePointAt(0) : 0);
    if (id) tell(W.IN_KEY, id, 0, 0, (e.shiftKey ? 1 : 0) | (e.ctrlKey || e.metaKey ? 2 : 0) | (e.altKey ? 4 : 0));
  });
  addEventListener('click', (e) => {
    wakeSound();
    const target = e.target.closest?.('[data-id]');
    if (target) tell(W.IN_CLICK, +target.dataset.id);
  });
  addEventListener('resize', measure);
  document.addEventListener('visibilitychange', () => {
    tell(document.hidden ? W.IN_HIDDEN : W.IN_SHOWN);
    if (audio) document.hidden ? audio.suspend() : audio.resume();
    if (document.hidden && !stopped) frame(performance.now()); // one last frame, so it can save
  });
  for (const setting of [calm, contrast]) setting.addEventListener('change', () => tell(W.IN_FLAGS, flags()));
}

let sharpness = Math.min(devicePixelRatio || 1, 2);
function measure() {
  const w = innerWidth, h = innerHeight;
  view.width = Math.max(1, Math.round(w * sharpness));
  view.height = Math.max(1, Math.round(h * sharpness));
  tell(W.IN_SIZE, 0, w, h, bits(devicePixelRatio || 1), bits(parseFloat(getComputedStyle(document.documentElement).fontSize) || 16));
}

// ---- Graphics: WebGL 2 --------------------------------------------------------------------
let gl, meshes, batches, programs, uniforms, shadow;

function graphics() {
  gl ??= view.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' });
  if (!gl) return;
  meshes = []; batches = []; programs = [];
  shadow = { size: 0, texture: gl.createTexture(), target: gl.createFramebuffer() };
  uniforms = gl.createBuffer();
  gl.bindBuffer(gl.UNIFORM_BUFFER, uniforms);
  gl.bufferData(gl.UNIFORM_BUFFER, W.UNIFORM_FLOATS * 4, gl.DYNAMIC_DRAW);
  gl.bindBufferBase(gl.UNIFORM_BUFFER, 0, uniforms);
}

function compile(vertex, fragment) {
  const p = gl.createProgram();
  for (const [kind, text] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
    const s = gl.createShader(kind);
    gl.shaderSource(s, text);
    gl.compileShader(s);
    gl.attachShader(p, s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw Error('shader: ' + gl.getShaderInfoLog(s));
  }
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw Error('program: ' + gl.getProgramInfoLog(p));
  const block = gl.getUniformBlockIndex(p, 'Frame');
  if (block !== gl.INVALID_INDEX) gl.uniformBlockBinding(p, block, 0);
  gl.useProgram(p);
  const map = gl.getUniformLocation(p, 'u_shadow');
  if (map) gl.uniform1i(map, 0);
  return p;
}

function layout(batch, mesh) {
  gl.bindVertexArray(batch.array);
  const at = (index, size, type, unit, stride, offset, each) => {
    gl.enableVertexAttribArray(index);
    gl.vertexAttribPointer(index, size, type, unit, stride, offset);
    gl.vertexAttribDivisor(index, each);
  };
  gl.bindBuffer(gl.ARRAY_BUFFER, mesh.buffer);
  at(0, 3, gl.SHORT, false, 16, 0, 0); // place, in 1/256 units
  at(1, 3, gl.BYTE, true, 16, 8, 0); // normal
  at(2, 1, gl.UNSIGNED_BYTE, true, 16, 11, 0); // sway
  at(3, 4, gl.UNSIGNED_BYTE, true, 16, 12, 0); // colour, glow
  gl.bindBuffer(gl.ARRAY_BUFFER, batch.buffer);
  at(4, 3, gl.FLOAT, false, 32, 0, 1); // place
  at(5, 4, gl.SHORT, true, 32, 12, 1); // turn
  at(6, 2, gl.UNSIGNED_SHORT, false, 32, 20, 1); // size, in 1/4096
  at(7, 4, gl.UNSIGNED_BYTE, true, 32, 24, 1); // tint
  at(8, 4, gl.UNSIGNED_BYTE, true, 32, 28, 1); // phase, glow, frost, lift
  gl.bindVertexArray(null);
}

function beginPass(target, size, clear, p) {
  if (target === W.PASS_SHADOW) {
    gl.activeTexture(gl.TEXTURE0);
    if (shadow.size !== size) {
      shadow.size = size;
      gl.bindTexture(gl.TEXTURE_2D, shadow.texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, size, size, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
      for (const [name, value] of [
        [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
        [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
        [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL],
      ]) gl.texParameteri(gl.TEXTURE_2D, name, value);
      gl.bindFramebuffer(gl.FRAMEBUFFER, shadow.target);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, shadow.texture, 0);
      gl.drawBuffers([gl.NONE]);
    }
    gl.bindTexture(gl.TEXTURE_2D, null); // it may not be read while it is written
    gl.bindFramebuffer(gl.FRAMEBUFFER, shadow.target);
    gl.viewport(0, 0, size, size);
  } else {
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.bindTexture(gl.TEXTURE_2D, shadow.size ? shadow.texture : null);
    gl.viewport(0, 0, view.width, view.height);
  }
  gl.depthMask(true);
  gl.clearColor(floats[p + 3], floats[p + 4], floats[p + 5], floats[p + 6]);
  const mask = (clear & W.PASS_CLEAR_COLOR ? gl.COLOR_BUFFER_BIT : 0) | (clear & W.PASS_CLEAR_DEPTH ? gl.DEPTH_BUFFER_BIT : 0);
  if (mask) gl.clear(mask);
}

function drawState(b) {
  const turn = (on, what) => (on ? gl.enable(what) : gl.disable(what));
  turn(b & W.DRAW_DEPTH_TEST, gl.DEPTH_TEST);
  turn(b & W.DRAW_CULL, gl.CULL_FACE);
  turn(b & (W.DRAW_BLEND | W.DRAW_ADD), gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, b & W.DRAW_ADD ? gl.ONE : gl.ONE_MINUS_SRC_ALPHA);
  gl.depthMask(!!(b & W.DRAW_DEPTH_WRITE));
}

// ---- Sound: Web Audio ---------------------------------------------------------------------
let audio, master;
const samples = [];
const voices = new Map();

function wakeSound() {
  const Context = window.AudioContext || window.webkitAudioContext;
  if (!Context) return;
  if (!audio) {
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch {}
    audio = new Context();
    master = audio.createGain();
    // Two hard knocks at once would crackle on a phone's speaker; this rounds them off.
    master.connect(audio.createDynamicsCompressor()).connect(audio.destination);
    audio.onstatechange = () => audio.state === 'running' && tell(W.IN_SOUND_READY);
  }
  if (audio.state !== 'running') audio.resume().catch(() => {});
}

function play(sample, voice, pitch, loudness, side, delay, loop) {
  if (!audio || audio.state !== 'running' || !samples[sample]) return;
  const source = audio.createBufferSource();
  source.buffer = samples[sample];
  source.playbackRate.value = pitch;
  source.loop = loop;
  const gain = audio.createGain();
  gain.gain.value = loudness;
  let end = source.connect(gain);
  if (side && audio.createStereoPanner) {
    const pan = audio.createStereoPanner();
    pan.pan.value = side;
    end = gain.connect(pan);
  }
  end.connect(master);
  source.start(audio.currentTime + delay);
  if (voice) {
    hush(voice, 0.02);
    voices.set(voice, { source, gain });
  }
}

function hush(voice, fade) {
  const v = voices.get(voice);
  if (!v) return;
  voices.delete(voice);
  v.gain.gain.setTargetAtTime(0, audio.currentTime, fade / 3 + 0.001);
  v.source.stop(audio.currentTime + fade + 0.05);
}

// ---- Page and saves -----------------------------------------------------------------------
const labels = [];

function region(index, html) {
  const place = regions[index];
  const focused = place.contains(document.activeElement) && document.activeElement.id;
  place.innerHTML = html;
  if (focused) $(focused)?.focus();
}

function label(slot) {
  if (!labels[slot]) {
    labels[slot] = $('labels').appendChild(document.createElement('span'));
    labels[slot].style.opacity = 0;
  }
  return labels[slot];
}

const shelf = query.has('selftest') ? 'mc-test' : 'mc'; // a test never touches a player's save
const stored = (slot) => { try { return localStorage.getItem(shelf + slot) || ''; } catch { return ''; } };
const copy = (text) => navigator.clipboard?.writeText(text).catch(() => {});

// ---- Carrying out the list ----------------------------------------------------------------
const text = (at) => decoder.decode(bytes.subarray((at + 1) * 4, (at + 1) * 4 + words[at])); // [bytes, text..]

function carryOut(count) {
  const end = outbox / 4 + count;
  for (let i = outbox / 4; i < end; i += 1 + (words[i] >>> 8)) {
    const op = words[i] & 255, p = i + 1, size = words[i] >>> 8;
    if (op < W.OUT_SHARPNESS && (!gl || gl.isContextLost())) continue;
    switch (op) {
      case W.OUT_MESH: {
        const mesh = (meshes[words[p]] ??= { buffer: gl.createBuffer() });
        gl.bindBuffer(gl.ARRAY_BUFFER, mesh.buffer);
        gl.bufferData(gl.ARRAY_BUFFER, words.subarray(p + 1, p + size), gl.STATIC_DRAW);
        mesh.corners = (size - 1) / W.VERTEX_WORDS;
        break;
      }
      case W.OUT_MESH_FREE: gl.deleteBuffer(meshes[words[p]]?.buffer); delete meshes[words[p]]; break;
      case W.OUT_BATCH: {
        const mesh = meshes[words[p + 1]];
        const batch = (batches[words[p]] ??= { buffer: gl.createBuffer(), array: gl.createVertexArray() });
        gl.bindBuffer(gl.ARRAY_BUFFER, batch.buffer);
        gl.bufferData(gl.ARRAY_BUFFER, words.subarray(p + 2, p + size), gl.DYNAMIC_DRAW);
        batch.count = (size - 2) / W.INSTANCE_WORDS;
        if (batch.mesh !== mesh) layout(batch, (batch.mesh = mesh));
        break;
      }
      case W.OUT_BATCH_FREE: {
        const batch = batches[words[p]];
        if (batch) { gl.deleteBuffer(batch.buffer); gl.deleteVertexArray(batch.array); delete batches[words[p]]; }
        break;
      }
      case W.OUT_PROGRAM: {
        const first = (p + 3) * 4, second = first + ((words[p + 1] + 3) & ~3); // each text fills whole words
        programs[words[p]] = compile(
          decoder.decode(bytes.subarray(first, first + words[p + 1])),
          decoder.decode(bytes.subarray(second, second + words[p + 2])),
        );
        break;
      }
      case W.OUT_UNIFORMS: gl.bufferSubData(gl.UNIFORM_BUFFER, 0, floats.subarray(p, p + size)); break;
      case W.OUT_PASS: beginPass(words[p], words[p + 1], words[p + 2], p); break;
      case W.OUT_STATE: drawState(words[p]); break;
      case W.OUT_DRAW: {
        const batch = batches[words[p + 1]];
        gl.useProgram(programs[words[p]]);
        gl.bindVertexArray(batch.array);
        gl.drawArraysInstanced(gl.TRIANGLES, 0, batch.mesh.corners, batch.count);
        break;
      }
      case W.OUT_SHARPNESS: sharpness = floats[p]; measure(); break;

      case W.OUT_SAMPLE: {
        const sound = new AudioBuffer({ length: Math.max(1, size - 2), sampleRate: words[p + 1] });
        sound.copyToChannel(floats.subarray(p + 2, p + size), 0);
        samples[words[p]] = sound;
        break;
      }
      case W.OUT_PLAY: play(words[p], words[p + 1], floats[p + 2], floats[p + 3], floats[p + 4], floats[p + 5], !!words[p + 6]); break;
      case W.OUT_STOP: if (audio) hush(words[p], floats[p + 1]); break;
      case W.OUT_LOUDNESS: {
        const gain = words[p] ? voices.get(words[p])?.gain : master;
        gain?.gain.setTargetAtTime(floats[p + 1], audio.currentTime, floats[p + 2] / 3 + 0.001);
        break;
      }

      case W.OUT_REGION: region(words[p], text(p + 1)); break;
      case W.OUT_LABEL_TEXT: label(words[p]).textContent = text(p + 1); break;
      case W.OUT_LABEL_AT: {
        const s = label(words[p]).style;
        s.transform = `translate(${floats[p + 1]}px,${floats[p + 2]}px) translate(-50%,-50%) scale(${floats[p + 4]})`;
        s.opacity = floats[p + 3];
        break;
      }
      case W.OUT_FOCUS: $(text(p))?.focus(); break;
      case W.OUT_COPY: copy(text(p)); break;
      case W.OUT_SHARE: { const t = text(p); navigator.share ? navigator.share({ url: t }).catch(() => {}) : copy(t); break; }
      case W.OUT_VIBRATE: navigator.vibrate?.(words[p]); break;
      case W.OUT_CANVAS: view.hidden = !words[p]; break;

      case W.OUT_SAVE:
        try { localStorage.setItem(shelf + words[p], text(p + 1)); } catch { tell(W.IN_SAVE_FAILED); }
        break;
      case W.OUT_FORGET: try { localStorage.removeItem(shelf + 0); localStorage.removeItem(shelf + 1); } catch {} break;
      case W.OUT_REPORT:
        $('report').textContent += text(p) + '\n';
        fetch('report?' + encodeURIComponent($('report').textContent)).catch(() => {}); // ./mc selftest listens
        break;
      case W.OUT_LOSE_GRAPHICS: {
        const lose = gl?.getExtension('WEBGL_lose_context');
        lose?.loseContext();
        setTimeout(() => lose?.restoreContext(), 50);
        break;
      }
    }
  }
}

// ---- Starting, running, and starting again ------------------------------------------------
function look() {
  if (viewed === game.memory.buffer) return;
  viewed = game.memory.buffer;
  words = new Uint32Array(viewed);
  floats = new Float32Array(viewed);
  bytes = new Uint8Array(viewed);
}

function start(extra) {
  game = new WebAssembly.Instance(program, {}).exports;
  game.__wasm_call_ctors?.();
  const saves = encoder.encode([stored(0), stored(1), location.hash.slice(1)].join('\n'));
  const at = game.blood_alloc(saves.length, 16) >>> 0;
  inbox = game.blood_alloc(INBOX_EVENTS * W.EVENT_WORDS * 4, 16) >>> 0;
  outbox = game.blood_alloc(room * 4, 16) >>> 0;
  look();
  bytes.set(saves, at);
  waiting.length = 0;
  state = game.mc_boot(at, saves.length, flags() | extra);
  game.blood_free(at, saves.length);
  measure();
}

let spent = [0, 0];
function frame(now) {
  try {
    if (query.has('selftest') || query.has('bench')) tell(W.IN_TIMING, 0, spent[0], spent[1]);
    look();
    const count = waiting.length;
    waiting.forEach((event, i) => words.set(event, inbox / 4 + i * W.EVENT_WORDS));
    recent.push(...waiting.splice(0));
    recent.splice(0, recent.length - 50);
    const before = performance.now();
    let size = game.mc_frame(state, inbox, count * W.EVENT_WORDS, now, outbox, room) >>> 0;
    if (size > room) {
      game.blood_free(outbox, room * 4);
      room = Math.ceil(size * 1.5);
      outbox = game.blood_alloc(room * 4, 16) >>> 0;
      size = game.mc_take(state, outbox, room) >>> 0;
    }
    const between = performance.now();
    look();
    carryOut(size);
    spent = [between - before, performance.now() - between];
  } catch (error) {
    crashed(error);
  }
}

const crashes = [];
function crashed(error) {
  const now = performance.now();
  crashes.push(now);
  const trap = [];
  try {
    const at = game.__blood_last_trap_ptr() >>> 0;
    trap.push(...new Uint32Array(game.memory.buffer, at, 3));
  } catch {}
  report = JSON.stringify({ build: document.documentElement.dataset.build, error: String(error?.stack || error), trap, events: recent });
  console.error(report);
  const often = crashes.filter((t) => now - t < 60000).length >= 3;
  if (often || !(error instanceof WebAssembly.RuntimeError)) return trouble();
  try {
    voices.forEach((_, voice) => hush(voice, 0.1));
    if (gl) graphics();
    start(W.FLAG_RECOVERED);
  } catch (again) {
    trouble();
  }
}

let report = '';
function trouble() {
  stopped = true;
  $('trouble').hidden = false;
  $('trouble').onclick = (e) => {
    const what = e.target.dataset.do;
    if (what === 'again') location.reload();
    if (what === 'list') location.search = '?list';
    if (what === 'link') copy(location.origin + location.pathname + '#' + (stored(0) || stored(1)));
    if (what === 'report') copy(report);
  };
}

function loop(now) {
  if (stopped) return;
  frame(now);
  requestAnimationFrame(loop);
}

(async () => {
  try {
    const answer = await fetch(document.querySelector('script[data-game]').dataset.game);
    if (!answer.ok) throw Error('download ' + answer.status);
    program = await WebAssembly.compile(await answer.arrayBuffer());
    graphics();
    view.addEventListener('webglcontextlost', (e) => e.preventDefault());
    view.addEventListener('webglcontextrestored', () => { graphics(); tell(W.IN_GRAPHICS_LOST); });
    start(0);
    listen();
    $('wait').hidden = true;
    requestAnimationFrame(loop);
  } catch (error) {
    report = String(error?.stack || error);
    console.error(report);
    trouble();
  }
})();
