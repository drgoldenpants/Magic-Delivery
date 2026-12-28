// The title picture moves: one shader bends and shifts the layers that tools/game/look_layers.py cut out of the picture. Everything repeats after 12 s.
// The girl is the start button: .btn.start lies on her outline; under the mouse (or with the keyboard on her) she glows.
// Without WebGL, or when the person wants little motion, the still picture stays and only the glow is left.
(() => {
  const $ = q => document.querySelector(q), game = $('.game'), box = $('.poster'), img = box.querySelector('img'), girl = $('.btn.start'), W = 1672, H = 941, LOOP = 12, N = 14;
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), touch = matchMedia('(hover: none), (pointer: coarse)');
  const view = { k: 1, x: 0, y: 0, w: 0, h: 0 }, pull = { x: 0, y: 0 }; // pull: px the player has drawn the picture aside
  // where the picture lies: like object-fit: cover, with the object-position of look.css
  function place() {
    img.style.objectPosition = ''; const w = box.clientWidth, h = box.clientHeight, k = Math.max(w / W, h / H), [a, b] = getComputedStyle(img).objectPosition.split(' ').map(v => parseFloat(v) / 100);
    if (!w || !h) return; const keep = (v, lo) => Math.max(lo, Math.min(0, v)), x0 = (w - W * k) * a, y0 = (h - H * k) * b;
    pull.x = keep(x0 + pull.x, w - W * k) - x0; pull.y = keep(y0 + pull.y, h - H * k) - y0; Object.assign(view, { w, h, k, x: x0 + pull.x, y: y0 + pull.y }); if (pull.x || pull.y) img.style.objectPosition = `${view.x}px ${view.y}px`;
    girl.style.cssText = `--px:${view.x}px;--py:${view.y}px;--pw:${W * k}px;--ph:${H * k}px`; glow.style.cssText = `object-position:0 0;left:${view.x}px;top:${view.y}px;width:${W * k}px;height:${H * k}px`;
  }
  const glow = new Image(); glow.className = 'shine'; glow.alt = ''; let want = 0, lit = 0, mx = 0, my = 0, cx = 0, cy = 0;
  const light = on => { want = on ? 1 : 0; box.classList.toggle('is-lit', on); };
  girl.addEventListener('pointerenter', () => light(true)); girl.addEventListener('pointerleave', () => light(girl.matches(':focus-visible')));
  girl.addEventListener('focus', () => { if (girl.matches(':focus-visible')) light(true); }); girl.addEventListener('blur', () => light(false));
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; } });
  place(); new ResizeObserver(place).observe(box);
  // the window shows only a part of the picture (upright phone): draw it aside with the finger; three seconds after that it glides back, so that she never gets lost
  let grip = null, dragged = false, back = 0, homing = 0;
  const room = () => view.w && (W * view.k > view.w * 1.08 || H * view.k > view.h * 1.08), startPage = () => game.dataset.state === 'start' && $('.counter').hidden;
  addEventListener('pointerdown', e => { dragged = false; if (!e.isPrimary || e.button > 0 || !startPage() || !room() || (e.target.closest('button') && e.target.closest('button') !== girl)) return; clearTimeout(back); cancelAnimationFrame(homing); grip = { id: e.pointerId, x: e.clientX, y: e.clientY }; });
  addEventListener('pointermove', e => { const g = grip; if (!g || e.pointerId !== g.id) return; if (!dragged && Math.hypot(e.clientX - g.x, e.clientY - g.y) < 10) return; dragged = true; pull.x += e.clientX - g.x; pull.y += e.clientY - g.y; g.x = e.clientX; g.y = e.clientY; place(); });
  const lift = e => { if (!grip || e.pointerId !== grip.id) return; grip = null; if (pull.x || pull.y) back = setTimeout(home, 3000); };
  addEventListener('pointerup', lift); addEventListener('pointercancel', lift);
  girl.addEventListener('dragstart', e => e.preventDefault());
  addEventListener('click', e => { if (dragged && girl.contains(e.target)) { e.stopImmediatePropagation(); e.preventDefault(); } dragged = false; }, true); // a drag that ends on her is no press
  function home() { const { x, y } = pull, t0 = performance.now(); const go = now => { const t = Math.max(0, Math.min(1, (now - t0) / 1400)), k = 1 - t * t * (3 - 2 * t); pull.x = x * k; pull.y = y * k; if (t >= 1) pull.x = pull.y = 0; place(); if (t < 1) homing = requestAnimationFrame(go); }; homing = requestAnimationFrame(go); }
  const still = () => { if (!glow.isConnected) { glow.src = 'img/title_glow.webp'; box.append(glow); } };
  const shown = () => /load|start/.test(game.dataset.state) && !document.hidden;

  const FRAG = `precision highp float;
uniform sampler2D back, cut, map, map2; uniform vec3 look; uniform float height, t, on, lit; uniform vec2 cam;
const float w = 6.2831853 / 12.; const vec2 P = vec2(${W}., ${H}.);
float S(float a, float b, float x) { return smoothstep(a, b, x); }
vec4 M(sampler2D s, vec2 p) { p = abs(p); return texture2D(s, (P - abs(P - p)) / P); } // beyond the edge the picture is mirrored
// a piece of title_cut.webp: at = its place there, r = its place in the picture
vec4 C(vec2 at, vec4 r, vec2 p) { vec2 q = p - r.xy; if (q.x < .5 || q.y < .5 || q.x > r.z - .5 || q.y > r.w - .5) return vec4(0.); return texture2D(cut, (q + at) / vec2(580., 516.)); }
vec4 over(vec4 a, vec4 b) { return b + a * (1. - b.a); }
mat2 turn(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
float blink(float a) { return S(a, a + .06, t) * (1. - S(a + .13, a + .22, t)); }
void main() {
  vec2 p = (vec2(gl_FragCoord.x, height - gl_FragCoord.y) - look.xy) / look.z;
  // ---- the land: near things shift more than far ones; the wind comes from the right, its gusts run to the left
  vec2 q = p + cam * M(map, p).b * S(0., 170., min(p.x, P.x - p.x)) * S(0., 60., min(p.y, P.y - p.y)); vec3 m = M(map, q).rgb; vec4 n = M(map2, q); float gust = .55 + .45 * sin(2. * w * t + q.x * .004);
  vec2 d = vec2(0.);
  d.x += m.r * (gust * (4. + 4.5 * sin(5. * w * t + q.x * .016 + q.y * .012)) + 1.3 * sin(11. * w * t + q.x * .06));
  d.y += m.r * gust * 1.2 * sin(5. * w * t + q.x * .02);
  d += m.g * (.5 + gust) * vec2(2. * sin(4. * w * t + q.x * .03 + q.y * .021), 1.3 * sin(5. * w * t + q.x * .022 - q.y * .034));
  float smoke = n.r * (1. - S(700., 720., q.x)), sky = n.r * S(700., 720., q.x);
  d += smoke * (1. - q.y / 170.) * vec2(6. * sin(4. * w * t + q.y * .055) + 3. * sin(7. * w * t + q.y * .1), 3. * sin(5. * w * t + q.y * .07));
  d += sky * vec2(9. * sin(w * t), 1.2 * sin(2. * w * t + q.x * .01));
  float hang = S(314., 392., q.y) * (1. - S(396., 432., q.y)) * S(1104., 1130., q.x) * (1. - S(1378., 1400., q.x));
  d += hang * gust * vec2(9. * sin(6. * w * t + q.x * .035 + q.y * .025) + 3. * sin(11. * w * t + q.x * .07), 4. * sin(7. * w * t + q.x * .06));
  float pool = 1. - S(.6, 1., length((q - vec2(972., 748.)) / vec2(82., 36.))); d.x += pool * 1.6 * sin(9. * w * t + q.y * .45);
  vec4 c = vec4(M(back, q + d * on).rgb, 1.);
  // ---- the mill's sails, one drawn four times
  vec2 hub = vec2(1040., 220.), v = p + cam * M(map, hub).b - hub;
  if (dot(v, v) < 11000.) { v = turn(-w * t) * v; float a = floor((atan(v.y, v.x) - 3.264) / 1.5707963); v = turn(a * 1.5707963) * v; vec4 s = C(vec2(400., 0.), vec4(975., 125., 72., 100.), hub + v); float r = length(v); s = over(s, vec4(.40, .36, .34, 1.) * (1. - S(4.5, 5.5, r))); c = over(c, s * (1. - n.g)); }
  // ---- the cat: tail, one ear, eyes
  q = p + cam * M(map, vec2(700., 738.)).b; d = vec2(0.);
  if (abs(q.x - 696.) < 60. && abs(q.y - 672.) < 80.) {
    float tail = S(682., 654., q.x) * S(700., 712., q.y) * (1. - S(730., 742., q.y)); d.x += tail * 4.5 * sin(3. * w * t); d.y += tail * 2. * sin(3. * w * t + 1.) - tail * 1.68;
    d.x += S(634., 606., q.y) * S(706., 700., q.x) * 3. * (blink(5.5) + blink(5.8)); d.y += S(740., 640., q.y) * .8 * sin(4. * w * t);
    q += d * on; vec4 s = C(vec2(280., 120.), vec4(645., 600., 102., 146.), q); vec4 e = C(vec2(400., 160.), vec4(690., 634., 38., 24.), q);
    float f = 1. - S(.7, 1., length((q - vec2(709.5, 645.5)) / vec2(18., 11.))); s = mix(s, vec4(e.rgb, 1.), e.a * f * s.a * max(blink(4.1), blink(9.4))); c = over(c, s); }
  // ---- the girl: she breathes, sways, waves; dress, hair and bow move in the wind; the hem only sideways
  q = p + cam * M(map, vec2(850., 712.)).b;
  if (abs(q.x - 860.) < 230. && abs(q.y - 475.) < 330.) {
    float up = clamp((715. - q.y) / 490., 0., 1.); q.x += on * up * up * 3.2 * sin(2. * w * t); q.y += on * S(0., .5, up) * 1.1 * sin(4. * w * t);
    float g = M(map2, q).b, shine = lit; c.rgb = mix(c.rgb, mix(vec3(1., .77, .30), vec3(1., .96, .82), S(.55, 1., g)), g * shine * .95);
    float free = 1. - S(874., 882., q.x - max(0., q.y - 240.) * .05);  // not the broom
    d = vec2(0.); float hem = S(450., 615., q.y) * (1. - S(628., 652., q.y)) * (1. - S(888., 906., q.x)); d.x += hem * gust * (2.5 + 4. * sin(5. * w * t + q.x * .018 + q.y * .012));
    float r = length((q - vec2(842., 330.)) / vec2(1., .9)); float hair = S(32., 56., r) * (1. - S(370., 378., q.y)) * S(797., 802., q.x) * free;
    d += hair * (.5 + gust) * vec2(2.2 * sin(6. * w * t + q.y * .06), 1.1 * sin(7. * w * t + q.x * .07)) * (1. - S(302., 292., q.y));
    float bow = S(8., 42., abs(q.x - 838.)) * (1. - S(292., 306., q.y)) * free * S(795., 800., q.x); d += bow * vec2(1.6 * sin(7. * w * t), 2.6 * sin(6. * w * t + q.x * .03));
    vec4 s = C(vec2(0.), vec4(725., 220., 270., 515.), q + d * on);
    float f = 1. - S(.72, 1., length((q - vec2(841., 333.)) / vec2(26., 13.))); vec4 e = C(vec2(400., 120.), vec4(815., 318., 56., 34.), q); s = mix(s, vec4(e.rgb, 1.), e.a * f * s.a * max(blink(2.4), max(blink(7.), blink(7.35))));
    vec2 el = vec2(767., 390.); float a = on * (.045 + .13 * sin(9. * w * t)) * (.35 + .65 * S(-.4, .5, sin(w * t + .6))); s = over(s, C(vec2(280., 0.), vec4(745., 300., 60., 112.), el + turn(a) * (q - el)));
    s.rgb = mix(s.rgb, (s.a - (s.a - s.rgb) * vec3(.91, .935, .97)), shine); c = over(c, s); }
  // ---- petals and leaves in the wind
  for (int i = 0; i < ${N}; i++) { float k = float(i), z = fract(k * .618 + .2), u = fract(k * .381 + (1. + floor(z * 1.99)) * t / 12.);
    vec2 o = vec2(1780. - u * 1900., 90. + fract(k * .737) * 760. + 34. * sin(u * 19. + k) + 60. * u) + cam * z; vec2 l = p - o; float R = 4.5 + 5. * z;
    if (dot(l, l) < R * R * 1.5) { l = turn(u * 26. + k) * l; l.y /= .25 + .3 * abs(sin(u * 33. + k * 2.)); float b = 1. - S(R - 1.5, R, length(l) + max(0., l.x) * .25);
      vec3 h = z < .4 ? vec3(.93, .30, .22) : z < .7 ? vec3(.62, .74, .28) : vec3(1., .95, .88); c = over(c, vec4(h * (.86 + .14 * S(0., 1., l.y)), 1.) * b * on); } }
  gl_FragColor = vec4(c.rgb, 1.);
}`;
  async function pic(url) {
    const r = await fetch(url); if (!r.ok) throw new Error(url); const b = await r.blob();
    try { return await createImageBitmap(b, { premultiplyAlpha: 'premultiply', colorSpaceConversion: 'none' }); } catch (e) { const i = new Image(), u = URL.createObjectURL(b); i.src = u; await i.decode(); URL.revokeObjectURL(u); return i; }
  }
  async function moving() {
    const cv = document.createElement('canvas'), gl = cv.getContext('webgl', { alpha: false, antialias: false, depth: false, powerPreference: 'low-power' }); if (!gl) throw new Error('no WebGL');
    if (gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT).precision < 20) throw new Error('coarse numbers');
    const pr = gl.createProgram(); for (const [k, s] of [[gl.VERTEX_SHADER, 'attribute vec2 a; void main() { gl_Position = vec4(a, 0., 1.); }'], [gl.FRAGMENT_SHADER, FRAG]]) { const h = gl.createShader(k); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(h)); gl.attachShader(pr, h); }
    gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error('link'); gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const a = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    const pics = await Promise.all(['back', 'cut', 'map', 'map2'].map(n => pic(`img/title_${n}.webp`))); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
    pics.forEach((p, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, p); for (const s of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, s, gl.CLAMP_TO_EDGE); for (const f of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, f, gl.LINEAR); gl.uniform1i(gl.getUniformLocation(pr, ['back', 'cut', 'map', 'map2'][i]), i); if (p.close) p.close(); });
    const U = n => gl.getUniformLocation(pr, n), u = { look: U('look'), height: U('height'), t: U('t'), on: U('on'), lit: U('lit'), cam: U('cam') };
    let fine = 1, last = 0, clock = 0, slow = 0, id = 0, dead = false, seen = false;
    // time runs on only while the page is seen; 30 pictures a second like the film; a slow machine gets a coarser picture
    function draw(now) {
      id = 0; if (dead) return; if (!shown()) { if (!/load|start/.test(game.dataset.state)) { clearTimeout(back); grip = null; } return; } // the film has the machine for itself; the last picture stays while it fades
      id = requestAnimationFrame(draw); if (now - last < 30) return;
      const dt = Math.min(.1, (now - last) / 1000); if (seen) { slow = now - last > 62 ? slow + 1 : Math.max(0, slow - 1); if (slow > 14 && fine > .4) { fine *= .75; slow = 0; } } last = now;
      if (api.at === null) clock += dt; const t = api.at === null ? clock : api.at, s = Math.min(devicePixelRatio || 1, 2, 1.35 / view.k) * (api.at === null ? fine : 1), w = Math.round(view.w * s), h = Math.round(view.h * s); if (!w || !h) return; if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
      const e = 1 - Math.exp(-dt * 9), goal = Math.max(want, touch.matches ? .42 + .34 * Math.sin(t * Math.PI / 1.5) : 0); lit += (goal - lit) * e; cx += (mx - cx) * dt * 3; cy += (my - cy) * dt * 3; const on = Math.min(1, t / 1.5), c = 2 * Math.PI / LOOP;
      gl.viewport(0, 0, w, h); gl.uniform3f(u.look, view.x * s, view.y * s, view.k * s); gl.uniform1f(u.height, h); gl.uniform1f(u.t, t % LOOP); gl.uniform1f(u.on, on); gl.uniform1f(u.lit, lit); gl.uniform2f(u.cam, on * (13 * Math.sin(c * t) + 12 * cx), on * (3.5 * Math.sin(2 * c * t) + 5 * cy));
      gl.drawArrays(gl.TRIANGLES, 0, 3); if (!seen) { seen = true; box.append(cv); requestAnimationFrame(() => cv.classList.add('is-on')); }
    }
    const wake = () => { if (!id && !dead && shown()) { last = performance.now() - 33; id = requestAnimationFrame(draw); } };
    new MutationObserver(wake).observe(game, { attributes: true, attributeFilter: ['data-state'] }); document.addEventListener('visibilitychange', wake);
    cv.addEventListener('webglcontextlost', () => { dead = true; cv.remove(); still(); }); wake(); api.canvas = cv; api.fine = () => fine;
  }
  const api = window.TitlePic = { at: null, light, view }; // at: seconds, holds the picture still there (for the tests)
  if (calm.matches) still(); else moving().catch(e => { console.warn('title picture stays still:', e.message); still(); });
})();
