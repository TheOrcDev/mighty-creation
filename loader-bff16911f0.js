// Runs the Blood program: wire/ops.blood.

/* wire:begin (written by ./mc pack, do not edit) */
const W = { OUT_MESH: 1, OUT_MESH_FREE: 2, OUT_BATCH: 3, OUT_BATCH_FREE: 4, OUT_PROGRAM: 5, OUT_UNIFORMS: 6, OUT_PASS: 7, OUT_STATE: 8, OUT_DRAW: 9, OUT_SHARPNESS: 10, PASS_SCREEN: 0, PASS_CLEAR_COLOR: 1, PASS_CLEAR_DEPTH: 2, DRAW_DEPTH_TEST: 1, DRAW_DEPTH_WRITE: 2, DRAW_BLEND: 4, DRAW_ADD: 8, DRAW_CULL: 16, OUT_SAMPLE: 20, OUT_PLAY: 21, OUT_STOP: 22, OUT_LOUDNESS: 23, OUT_REGION: 40, OUT_LABEL_TEXT: 41, OUT_LABEL_AT: 42, OUT_FOCUS: 43, OUT_COPY: 44, OUT_PICTURE: 45, OUT_VIBRATE: 46, OUT_CANVAS: 47, OUT_SAVE: 60, OUT_FORGET: 61, OUT_REPORT: 62, OUT_LOSE_GRAPHICS: 63, EVENT_WORDS: 8, IN_DOWN: 1, IN_MOVE: 2, IN_CANCEL: 4, IN_WHEEL: 5, IN_KEY: 6, IN_CLICK: 7, IN_SIZE: 8, IN_HIDDEN: 9, IN_SHOWN: 10, IN_GRAPHICS_LOST: 11, IN_FLAGS: 12, IN_SOUND_READY: 13, IN_SAVE_FAILED: 14, IN_TIMING: 16, IN_EDGES: 17, IN_KEY_OFF: 18, KEY_ENTER: 0x110001, FLAG_REDUCED_MOTION: 1, FLAG_HIGH_CONTRAST: 2, FLAG_NO_GRAPHICS: 4, FLAG_TOUCH: 8, FLAG_SELF_TEST: 16, FLAG_BENCH: 32, FLAG_RECOVERED: 64, FLAG_NAMES_TEST: 128, VERTEX_WORDS: 4, INSTANCE_WORDS: 8, UNIFORM_FLOATS: 128, };
/* wire:end */

const root = document.documentElement;
const $ = (id) => document.getElementById(id);
const view = $('view');
const on = view.addEventListener.bind(view);
const regions = Object.fromEntries([...document.querySelectorAll('[data-region]')].map((e) => [e.dataset.region, e]));
const query = new URLSearchParams(location.search);
const encoder = new TextEncoder();
const decoder = new TextDecoder();
const build = root.dataset.build;
const clock = () => performance.now();
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const contrast = matchMedia('(prefers-contrast: more)');

let program, game, state = 0n;
let files = [];
const packs = [];
const ROOM = 1 << 18;
let inbox = 0, outbox = 0, room = ROOM;
let words, floats, bytes, stopped = false;

// -- What happened
const INBOX_EVENTS = 256;
const waiting = [];
const recent = [];
const box = new DataView(new ArrayBuffer(4));
const bits = (f) => (box.setFloat32(0, f), box.getUint32(0));

function tell(kind, id = 0, x = 0, y = 0, a = 0, b = 0) {
  const time = Math.round(clock() * 10) >>> 0;
  const event = [kind, id >>> 0, bits(x), bits(y), a >>> 0, b >>> 0, time, 0];
  if (kind === W.IN_MOVE) { // the newest is enough
    const last = waiting.findLastIndex((w) => w[1] === event[1]);
    if (waiting[last]?.[0] === kind) return void (waiting[last] = event);
  }
  waiting.push(event);
}

const asks = (word) => query.has(word);
const flags = () =>
  calm.matches * W.FLAG_REDUCED_MOTION |
  contrast.matches * W.FLAG_HIGH_CONTRAST |
  (!gl || asks('list')) * W.FLAG_NO_GRAPHICS |
  !!navigator.maxTouchPoints * W.FLAG_TOUCH |
  asks('selftest') * W.FLAG_SELF_TEST |
  asks('names') * W.FLAG_NAMES_TEST |
  asks('bench') * W.FLAG_BENCH;

function listen() {
  const kinds = { mouse: 0, touch: 1, pen: 2 };
  const down = new Set();
  const pointer = (kind) => (e) => {
    const off = e.target !== view; // a button
    // What only is to be read lets everything through. The game hears that it lies there.
    const reads = !off && kind === W.IN_DOWN && [...document.querySelectorAll('p[data-id]')].some((p) => {
      const r = p.getBoundingClientRect();
      return e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom;
    });
    if (kind !== W.IN_MOVE && e.button > 0) return;
    tell(kind, e.pointerId, e.clientX, e.clientY, kinds[e.pointerType], e.isPrimary | off << 1 | reads << 2);
    if (off) return;
    e.preventDefault();
    if (kind === W.IN_MOVE) return;
    if (kind !== W.IN_CANCEL) wakeSound();
    if (kind !== W.IN_DOWN) return down.delete(e.pointerId);
    down.add(e.pointerId);
    try { view.setPointerCapture(e.pointerId); } catch {}
    document.activeElement?.blur?.();
  };
  ['down', 'move', 'up', 'cancel'].forEach((name, i) => addEventListener('pointer' + name, pointer(W.IN_DOWN + i)));
  on('lostpointercapture', (e) => down.delete(e.pointerId) && tell(W.IN_CANCEL, e.pointerId));
  const no = (e) => e.cancelable && e.preventDefault();
  on('contextmenu', no);
  const zoomed = () => root.toggleAttribute('data-zoomed', visualViewport.scale > 1.1);
  zoomed();
  visualViewport.onresize = zoomed;
  on('touchstart', (e) => zoomed() || no(e), { passive: false }); // the browser undoes it
  on('touchend', wakeSound);
  // Over a button the picture still zooms, but what scrolls keeps its wheel.
  const pictured = (e) => e.target.nodeType == 1 && getComputedStyle(e.target).touchAction == 'none';
  addEventListener('wheel', (e) => {
    if (!pictured(e)) return;
    const unit = [1, 16, innerHeight][e.deltaMode];
    tell(W.IN_WHEEL, e.ctrlKey, e.clientX, e.clientY, bits(e.deltaX * unit), bits(e.deltaY * unit));
    e.preventDefault();
  }, { passive: false });
  // Safari on a Mac tells of a trackpad's pinch only so: here it becomes the wheel that other browsers make of it.
  // On a phone the fingers are told of as well, and zoom by themselves.
  let grip;
  for (const name of ['gesturestart', 'gesturechange']) addEventListener(name, (e) => {
    zoomed() || no(e);
    if (grip && name[7] == 'c' && !navigator.maxTouchPoints && pictured(e)) tell(W.IN_WHEEL, 1, e.clientX, e.clientY, 0, bits(-100 * Math.log(e.scale / grip)));
    grip = e.scale;
  });

  const named = ['Enter', 'Escape', 'Backspace', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'Tab'];
  const number = (key) => {
    const at = named.indexOf(key);
    return at < 0 ? ([...key].length === 1 ? key.codePointAt(0) : 0) : W.KEY_ENTER + at;
  };
  let mouse;
  addEventListener('keydown', (e) => {
    wakeSound();
    const at = document.activeElement;
    const onPage = at && at !== document.body && at !== view;
    if (e.key == 'Tab') mouse = 0;
    if (e.isComposing || (onPage && /^(Ent|Ta| )/.test(e.key))) return; // theirs
    if (onPage && mouse && !view.hidden) at.blur();
    const id = number(e.key);
    if (id) tell(W.IN_KEY, id, 0, 0, e.shiftKey | (e.ctrlKey || e.metaKey) << 1 | e.altKey << 2 | (onPage && !mouse) << 3);
    if (onPage && !e.key[1] && !stopped) frame(); // before Enter
  });
  addEventListener('keyup', (e) => number(e.key) && tell(W.IN_KEY_OFF, number(e.key)));
  addEventListener('blur', () => tell(W.IN_KEY_OFF));
  addEventListener('hashchange', () => location.reload());
  addEventListener('click', (e) => {
    wakeSound();
    mouse = e.detail;
    const id = e.target.closest?.('[data-id]')?.dataset.id;
    if (!id || stopped) return;
    tell(W.IN_CLICK, id);
    frame(); // or it cannot copy
  });
  $('page').onclick = clock; // or iOS clicks buttons only
  addEventListener('resize', measure);
  new ResizeObserver(measure).observe($('labels'));
  document.addEventListener('visibilitychange', () => {
    const hidden = document.hidden;
    tell(hidden ? W.IN_HIDDEN : W.IN_SHOWN);
    audio?.[hidden ? 'suspend' : 'resume']().catch(() => {});
    if (stopped) return;
    if (hidden) frame();
    else if (gone || outdated()) reopen();
    revive();
  });
  addEventListener('storage', () => !document.hidden && !stopped && outdated() && reopen());
  for (const setting of [calm, contrast]) setting.addEventListener('change', () => tell(W.IN_FLAGS, flags()));
}

let sharpness = Math.min(devicePixelRatio, 2), wide = 1, high = 1;
function fit() {
  const [w, h] = [wide, high].map((n) => Math.max(1, Math.round(n * sharpness)));
  if (view.width !== w) view.width = w;
  if (view.height !== h) view.height = h;
}
function measure() {
  const e = $('labels'), style = getComputedStyle(e), edge = (side) => parseFloat(style['padding' + side]) || 0;
  wide = e.offsetWidth; high = e.offsetHeight;
  tell(W.IN_SIZE, 0, wide, high, bits(devicePixelRatio), bits(parseFloat(getComputedStyle(root).fontSize) || 16));
  tell(W.IN_EDGES, 0, edge('Left'), edge('Top'), bits(edge('Right')), bits(edge('Bottom')));
}

// -- Graphics: WebGL 2
let gl, meshes = [], batches = [], programs = [], uniforms, shadows = [];

function drop(list, at) {
  gl.deleteBuffer(list[at]?.buffer);
  gl.deleteVertexArray(list[at]?.array);
  delete list[at];
}

function graphics(anew) {
  gl ??= view.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' });
  if (!gl) return;
  if (!anew && !gl.isContextLost()) {
    for (const list of [meshes, batches]) list.forEach((_, at) => drop(list, at));
    for (const p of programs) gl.deleteProgram(p);
    for (const s of shadows) { gl.deleteTexture(s.texture); gl.deleteFramebuffer(s.target); }
    gl.deleteBuffer(uniforms);
  }
  meshes = []; batches = []; programs = []; shadows = [];
  for (const unit of [0, 1]) {
    shadows[unit] = { size: 0, unit, texture: gl.createTexture(), target: gl.createFramebuffer() };
    shadowPass(shadows[unit], 1);
    gl.clear(gl.DEPTH_BUFFER_BIT);
  }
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
    gl.deleteShader(s);
  }
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) {
    throw Error('program: ' + [gl.getProgramInfoLog(p), ...gl.getAttachedShaders(p).map((s) => gl.getShaderInfoLog(s))]);
  }
  const block = gl.getUniformBlockIndex(p, 'Frame');
  if (block !== gl.INVALID_INDEX) gl.uniformBlockBinding(p, block, 0);
  gl.useProgram(p);
  gl.uniform1i(gl.getUniformLocation(p, 'u_shadow'), 0);
  gl.uniform1i(gl.getUniformLocation(p, 'u_shadow_hand'), 1);
  return p;
}

function fill(thing, from, to, use) {
  gl.bindBuffer(gl.ARRAY_BUFFER, thing.buffer);
  gl.bufferData(gl.ARRAY_BUFFER, words.subarray(from, to), use);
}

function layout(batch, mesh) {
  gl.bindVertexArray(batch.array);
  let index = 0;
  const at = (offset, size, type, unit) => {
    const each = index > 3;
    if (index % 4 === 0) gl.bindBuffer(gl.ARRAY_BUFFER, (each ? batch : mesh).buffer);
    gl.enableVertexAttribArray(index);
    gl.vertexAttribPointer(index, size, gl[type], unit, each ? 32 : 16, offset);
    gl.vertexAttribDivisor(index++, +each);
  };
  at(0, 3, 'SHORT', 0); // place, in 1/256 units
  at(8, 3, 'BYTE', 1); // normal
  at(11, 1, 'UNSIGNED_BYTE', 1); // sway
  at(12, 4, 'UNSIGNED_BYTE', 1); // colour, glow
  at(0, 3, 'FLOAT', 0); // for each copy: place
  at(12, 4, 'SHORT', 1); // turn
  at(20, 2, 'UNSIGNED_SHORT', 0); // size, in 1/4096
  at(24, 4, 'UNSIGNED_BYTE', 1); // tint
  at(28, 4, 'UNSIGNED_BYTE', 1); // phase, glow, frost, lift
  gl.bindVertexArray(null);
}

function shadowPass(map, size) {
  gl.activeTexture(gl.TEXTURE0 + map.unit);
  gl.bindFramebuffer(gl.FRAMEBUFFER, map.target);
  if (map.size !== size) {
    map.size = size;
    gl.bindTexture(gl.TEXTURE_2D, map.texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, size, size, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
    for (const [name, value] of Object.entries({
      MIN_FILTER: 'LINEAR', MAG_FILTER: 'LINEAR', WRAP_S: 'CLAMP_TO_EDGE', WRAP_T: 'CLAMP_TO_EDGE',
      COMPARE_MODE: 'COMPARE_REF_TO_TEXTURE', COMPARE_FUNC: 'LEQUAL',
    })) gl.texParameteri(gl.TEXTURE_2D, gl['TEXTURE_' + name], gl[value]);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, map.texture, 0);
    gl.drawBuffers([gl.NONE]);
  }
  gl.bindTexture(gl.TEXTURE_2D, null); // or it is read while written
  gl.viewport(0, 0, size, size);
}

function beginPass(target, size, clear, p) {
  if (target === W.PASS_SCREEN) {
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    for (const map of shadows) {
      gl.activeTexture(gl.TEXTURE0 + map.unit);
      gl.bindTexture(gl.TEXTURE_2D, map.texture);
    }
    gl.viewport(0, 0, view.width, view.height);
  } else shadowPass(shadows[target - 1], size);
  gl.depthMask(true);
  gl.clearColor(...floats.subarray(p + 3, p + 7));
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

// -- Sound: Web Audio
let audio, master, volume = 1;
const samples = [];
const voices = new Map();

function wakeSound() {
  if (!audio) {
    if (!window.AudioContext) return;
    try { navigator.audioSession.type = 'playback'; } catch {}
    audio = new AudioContext();
    master = audio.createGain();
    master.gain.value = volume;
    master.connect(audio.createDynamicsCompressor()).connect(audio.destination);
    audio.onstatechange = soundReady;
    soundReady();
  }
  if (audio.state !== 'running') audio.resume().catch(() => {});
}

const soundReady = () => audio?.state === 'running' && tell(W.IN_SOUND_READY);

function play(sample, voice, pitch, loudness, side, delay, loop) {
  if (!audio || audio.state !== 'running' || !samples[sample]) return;
  const source = audio.createBufferSource();
  source.buffer = samples[sample];
  source.playbackRate.value = pitch;
  source.loop = loop;
  const gain = audio.createGain();
  gain.gain.value = loudness;
  let end = source.connect(gain);
  if (side) {
    const pan = audio.createStereoPanner();
    pan.pan.value = side;
    end = gain.connect(pan);
  }
  end.connect(master);
  source.start(audio.currentTime + delay);
  if (!voice) return;
  hush(voice, 0.02);
  const v = { source, gain };
  voices.set(voice, v);
  source.onended = () => voices.get(voice) === v && voices.delete(voice);
}

const fade = (gain, to, seconds) => gain?.gain.setTargetAtTime(to, audio.currentTime, Math.max(0, seconds) / 3 + 0.001);
function hush(voice, seconds) {
  const v = voices.get(voice);
  if (!v) return;
  voices.delete(voice);
  fade(v.gain, 0, seconds);
  v.source.stop(audio.currentTime + Math.max(0, seconds) + 0.05);
}

function sound(op, p, size) {
  if (op === W.OUT_SAMPLE) {
    const made = new AudioBuffer({ length: Math.max(1, size - 2), sampleRate: words[p + 1] });
    made.copyToChannel(floats.subarray(p + 2, p + size), 0);
    samples[words[p]] = made;
  } else if (op === W.OUT_PLAY) {
    play(words[p], words[p + 1], ...floats.subarray(p + 2, p + 6), !!words[p + 6]);
  } else if (op === W.OUT_STOP) {
    hush(words[p], floats[p + 1]);
  } else {
    if (!words[p]) volume = floats[p + 1];
    fade(words[p] ? voices.get(words[p])?.gain : master, floats[p + 1], floats[p + 2]);
  }
}

// -- Page and saves
const labels = [];

function region(index, html) {
  const place = regions[index], at = document.activeElement;
  const focused = place.contains(at) && at.id;
  place.innerHTML = html;
  if (focused) $(focused)?.focus();
}

function label(slot) {
  return (labels[slot] ??= Object.assign($('labels').appendChild(document.createElement('span')), { style: 'opacity:0' }));
}

const shelf = asks('selftest') ? 'mc-test' : 'mc'; // not a player's
const held = {}; // storage refused
const stored = (slot) => { try { return held[slot] ?? (localStorage.getItem(shelf + slot) || '').replace(/\s/g, ''); } catch { return ''; } };
const saved = () => stored(0) || stored(1);
const both = () => stored(0) + ' ' + stored(1);
let known, visit;
const outdated = () => saved() && both() !== known; // by another tab
let gone; // a newer build is there
function reopen() {
  if (held[0] || held[1]) return; // or lose them
  if (gone) sessionStorage.gone = build;
  visit ? (location.hash = visit) : location.reload();
}

function save(slot, text) {
  if (slot < 2 && outdated()) return save(3, text), reopen();
  try {
    localStorage.setItem(shelf + slot, text);
    delete held[slot];
  } catch {
    if (slot > 1) return;
    held[slot] = text;
    tell(W.IN_SAVE_FAILED);
  }
  if (slot < 2) { known = both(); visit = ''; }
}
const copy = (text) => navigator.clipboard?.writeText(text).catch(() => {});
const link = (text) => (text[0] === '#' ? location.origin + location.pathname + text : text);

// -- Carrying out the list
const read = (from, size) => decoder.decode(bytes.subarray(from, from + size));
const text = (at) => read((at + 1) * 4, words[at]); // [bytes, text..]

function carryOut(count) {
  const end = outbox / 4 + count;
  for (let i = outbox / 4; i < end; i += 1 + (words[i] >>> 8)) {
    const op = words[i] & 255, p = i + 1, size = words[i] >>> 8;
    if (op < W.OUT_SHARPNESS && (!gl || gl.isContextLost())) continue;
    switch (op) {
      case W.OUT_MESH: {
        const mesh = (meshes[words[p]] ??= { buffer: gl.createBuffer() });
        fill(mesh, p + 1, p + size, gl.STATIC_DRAW);
        mesh.corners = (size - 1) / W.VERTEX_WORDS;
        break;
      }
      case W.OUT_MESH_FREE: drop(meshes, words[p]); break;
      case W.OUT_BATCH: {
        const mesh = meshes[words[p + 1]];
        const batch = (batches[words[p]] ??= { buffer: gl.createBuffer(), array: gl.createVertexArray() });
        fill(batch, p + 2, p + size, gl.DYNAMIC_DRAW);
        batch.count = (size - 2) / W.INSTANCE_WORDS;
        if (mesh && batch.mesh !== mesh) layout(batch, (batch.mesh = mesh));
        break;
      }
      case W.OUT_BATCH_FREE: drop(batches, words[p]); break;
      case W.OUT_PROGRAM: {
        const first = (p + 3) * 4, second = first + ((words[p + 1] + 3) & ~3); // whole words
        programs[words[p]] = compile(read(first, words[p + 1]), read(second, words[p + 2]));
        break;
      }
      case W.OUT_UNIFORMS: gl.bufferSubData(gl.UNIFORM_BUFFER, 0, floats.subarray(p, p + size)); break;
      case W.OUT_PASS: beginPass(words[p], words[p + 1], words[p + 2], p); break;
      case W.OUT_STATE: drawState(words[p]); break;
      case W.OUT_DRAW: {
        const batch = batches[words[p + 1]];
        if (!batch?.mesh || !programs[words[p]]) break;
        gl.useProgram(programs[words[p]]);
        gl.bindVertexArray(batch.array);
        gl.drawArraysInstanced(gl.TRIANGLES, 0, batch.mesh.corners, batch.count);
        break;
      }
      case W.OUT_SHARPNESS: sharpness = Math.min(3, Math.max(0.5, floats[p] || 1)); break;

      case W.OUT_SAMPLE: case W.OUT_PLAY: case W.OUT_STOP: case W.OUT_LOUDNESS:
        try { sound(op, p, size); } catch {}
        break;

      case W.OUT_REGION: region(words[p], text(p + 1)); break;
      case W.OUT_LABEL_TEXT: label(words[p]).textContent = text(p + 1); break;
      case W.OUT_LABEL_AT: {
        const s = label(words[p]).style;
        s.transform = `translate(${floats[p + 1]}px,${floats[p + 2]}px) translate(-50%,-50%) scale(${floats[p + 4]})`;
        s.opacity = floats[p + 3];
        break;
      }
      case W.OUT_FOCUS: $(text(p))?.focus(); break;
      case W.OUT_COPY: copy(link(text(p))); break;
      case W.OUT_PICTURE:
        view.toBlob((b) => {
          const download = 'my-town.jpg', files = [new File([b], download, { type: b.type })];
          if (navigator.maxTouchPoints && navigator.canShare?.({ files })) navigator.share({ files }).catch(() => {});
          else Object.assign(document.createElement('a'), { href: URL.createObjectURL(b), download }).click();
        }, 'image/jpeg');
        break;
      case W.OUT_VIBRATE: navigator.vibrate?.(words[p]); break;
      case W.OUT_CANVAS: view.hidden = !words[p]; break;

      case W.OUT_SAVE: save(words[p], text(p + 1)); break;
      case W.OUT_FORGET: save(0, ''); save(1, ''); break;
      case W.OUT_REPORT:
        $('report').textContent += text(p) + '\n';
        fetch('report?' + encodeURIComponent($('report').textContent)).catch(() => {}); // for ./mc selftest
        break;
      case W.OUT_LOSE_GRAPHICS: {
        const lose = gl?.getExtension('WEBGL_lose_context');
        lose?.loseContext();
        setTimeout(() => lose?.restoreContext(), 50);
      }
    }
  }
}

// -- Running
function look() {
  const b = game.memory.buffer;
  if (words?.buffer === b) return;
  words = new Uint32Array(b); floats = new Float32Array(b); bytes = new Uint8Array(b);
}

function lend(size) {
  const at = game.blood_alloc(size, 16) >>> 0;
  if (!at) throw Error('out of memory');
  return at;
}

function give([late, file]) {
  try {
    new WebAssembly.Instance(late, { g: game });
    const at = lend(file.length);
    look();
    bytes.set(file, at);
    game.mc_pack(state, at, file.length);
    game.blood_free(at, file.length);
  } catch (error) {
    files = [];
    packs.pop();
    console.error(error);
  }
}

function start(extra) {
  game = new WebAssembly.Instance(program, {}).exports;
  game.__wasm_call_ctors?.();
  visit ??= location.hash.slice(1);
  known = both();
  const saves = encoder.encode([stored(0), stored(1), visit, stored(2), stored(3)].join('\n'));
  if (location.hash) history.replaceState(0, '', location.search || '.');
  const at = lend(saves.length);
  inbox = lend(INBOX_EVENTS * W.EVENT_WORDS * 4);
  outbox = lend((room = ROOM) * 4);
  look();
  bytes.set(saves, at);
  waiting.length = 0;
  state = game.mc_boot(at, saves.length, flags() | extra);
  game.blood_free(at, saves.length);
  packs.forEach(give);
  for (const e of Object.values(regions)) e.innerHTML = '';
  labels.forEach((l) => (l.style.opacity = 0));
  view.hidden = false;
  measure();
  soundReady();
}

let spent = [0, 0];
function frame(now = clock()) {
  try {
    if (asks('selftest') || asks('bench')) tell(W.IN_TIMING, 0, spent[0], spent[1]);
    look();
    fit();
    const told = waiting.splice(0, INBOX_EVENTS);
    told.forEach((event, i) => words.set(event, inbox / 4 + i * W.EVENT_WORDS));
    recent.push(...told);
    recent.splice(0, recent.length - 50);
    const before = clock();
    let size = game.mc_frame(state, inbox, told.length * W.EVENT_WORDS, now, outbox, room);
    const between = clock();
    for (;; size = game.mc_take(state, outbox, room)) {
      const count = size & 0x7fffffff;
      if (count > room) {
        game.blood_free(outbox, room * 4);
        outbox = lend((room = count) * 4);
        continue;
      }
      look();
      carryOut(count);
      if (size >= 0) break;
    }
    spent = [between - before, clock() - between];
  } catch (error) {
    crashed(error);
  }
}

const crashes = [];
function crashed(error) {
  const now = clock();
  crashes.push(now);
  let trap;
  try { trap = [...new Uint32Array(game.memory.buffer, game.__blood_last_trap_ptr() >>> 0, 3)]; } catch {}
  report = JSON.stringify({ build, error: String(error?.stack || error), trap, events: recent });
  console.error(report);
  if (now - crashes.at(-3) < 6e4 || !(error instanceof WebAssembly.RuntimeError)) return trouble();
  try {
    voices.forEach((_, voice) => hush(voice, 0.1));
    if (gl) graphics();
    start(W.FLAG_RECOVERED);
  } catch { trouble(); }
}

let report = '';
function trouble() {
  stopped = true;
  $('trouble').hidden = false;
  $('trouble').onclick = (e) => ({
    again: () => location.reload(),
    list: () => (location.search = '?list'),
    link: () => copy(link('#' + saved())),
    report: () => copy(report),
  })[e.target.dataset.do]?.();
}

// A phone may keep a hidden tab's graphics.
const revive = () => setTimeout(() => {
  if (gl?.isContextLost() && !document.hidden && clock() > 2e4 && (saved() || visit)) reopen();
}, 3000);

function loop(now) {
  if (stopped) return;
  frame(now);
  requestAnimationFrame(loop);
}

const pause = (ms) => new Promise((go) => setTimeout(go, ms));

let coming;
const add = () => (coming ??= (async () => {
  try {
    const answer = await fetch(files[0], { signal: AbortSignal.timeout?.(6e4) });
    gone ||= answer.status === 404 && sessionStorage.gone !== build;
    const b = await answer.arrayBuffer();
    const pack = [await WebAssembly.compile(b), new Uint8Array(b)];
    files.shift();
    packs.push(pack);
    if (game) give(pack);
    return true;
  } catch {} finally { coming = null; }
})());

(async () => {
  try {
    const tag = document.querySelector('script[data-game]');
    const gameReq = fetch(tag.dataset.game, { mode: 'no-cors', credentials: 'include' });
    files = tag.dataset.extra.split(' ');
    const first = (saved() || location.hash) && add();
    const answer = await gameReq;
    if (!answer.ok) throw Error('download ' + answer.status);
    program = await WebAssembly.compileStreaming(answer);
    await Promise.race([first, pause(2e4)]);
    graphics();
    on('webglcontextlost', (e) => { e.preventDefault(); revive(); });
    on('webglcontextrestored', () => { graphics(true); tell(W.IN_GRAPHICS_LOST); });
    start(0);
    if (packs[0] && game.mc_wants(state) > 1) await Promise.race([add(), pause(2e4)]);
    listen();
    $('wait').hidden = true;
    requestAnimationFrame(loop);
    for (let wait = 500; files[0] && !stopped; await pause(wait)) {
      if (game.mc_wants(state) <= packs.length || await add()) continue;
      wait = Math.min(3e4, wait * 2);
      if (gone && clock() - recent.at(-1)?.[6] / 10 > 3e4) reopen();
    }
  } catch (error) {
    report = String(error?.stack || error);
    console.error(report);
    trouble();
  }
})();
