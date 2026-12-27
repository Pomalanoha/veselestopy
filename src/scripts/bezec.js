/**
 * Veselé stopy – animovaný běžec v existujícím SVG.
 * Použití: const removeRunner = mountRunner(svg)
 * Při opuštění stránky nebo odpojení komponenty zavolej removeRunner().
 * Kód používá pouze standardní rozhraní prohlížeče.
 */

const radians = Math.PI / 180;
const turn = Math.PI * 2;
const stride = 244; // cm za dvojkrok
const segmentLength = 42.75; // stehno i bérec, v cm
const toeOff = 0.32;
const cadence = 172; // kroků za minutu před zpomalením
const { sin, cos } = Math;

function cycle(value) {
  return value - Math.floor(value);
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

// Plynulé spojení klíčových poloh. Třetí číslo určuje volitelnou tečnu.
// V obratu se pohyb na okamžik zastaví, mezi polohami nepřestřeluje.
function curve(keys) {
  const slopes = keys.slice(1).map(([time, value], i) =>
    (value - keys[i][1]) / (time - keys[i][0])
  );
  const speeds = keys.map(([, , speed], i) => {
    if (speed !== undefined) return speed;
    const before = slopes[i - 1];
    const after = slopes[i];
    return before * after > 0 ? 2 * before * after / (before + after) : 0;
  });

  return time => {
    let i = 0;
    while (i < keys.length - 2 && time > keys[i + 1][0]) i++;
    const [start, a] = keys[i];
    const [end, b] = keys[i + 1];
    const duration = end - start;
    const u = clamp((time - start) / duration, 0, 1);
    const blend = u * u * (3 - 2 * u);
    const tangent = (1 - u) * speeds[i] - u * speeds[i + 1];
    return a + (b - a) * blend + duration * u * (1 - u) * tangent;
  };
}

// Výška pánve se opakuje dvakrát za cyklus. Sklon boty je v radiánech.
const height = curve([
  [0, 90.35, -44], [0.04, 88.4], [0.08, 87], [0.12, 86.2],
  [0.153, 85.95], [0.18, 86.08], [0.215, 86.65], [0.25, 87.6],
  [0.29, 89.2], [0.32, 90.4], [0.367, 91.98], [0.412, 92.55],
  [0.455, 91.98], [0.5, 90.35, -44]
]);

const pitch = curve([
  [0, -0.10, 2.1], [0.045, 0], [0.145, 0], [0.18, 0.03],
  [0.21, 0.098], [0.23, 0.175], [0.25, 0.29], [0.28, 0.54],
  [0.30, 0.75], [0.32, 0.99, 11.3], [0.35, 1.25], [0.41, 1.45],
  [0.485, 1.53], [0.56, 1.48], [0.64, 1.24], [0.73, 0.86],
  [0.8, 0.47], [0.88, 0.032], [0.935, -0.134], [0.958, -0.156],
  [1, -0.10, 2.1]
]);

function hipX(phase) {
  return 1.3 * cos(turn * (phase + 0.03));
}

// V opoře se podrážka odvaluje přes patu a špičku. Z polohy kotníku
// dopočítáme koleno tak, aby chodidlo při přenosu váhy neklouzalo.
function stance(phase) {
  const angle = pitch(phase);
  const [pivot, center, radius] = angle < 0 ? [-3, 4.5, 4] : [13, 2, 6.5];
  const roll = pivot * (1 - cos(angle)) + radius * angle + center * sin(angle);
  const x = 23.5 - stride * phase + roll;
  const y = 8.5 + pivot * sin(angle) + center * (cos(angle) - 1);
  const dx = x - hipX(phase);
  const dy = height(phase) - y;
  const axis = Math.atan2(dx, dy);
  const bend = Math.acos(clamp(Math.hypot(dx, dy) / (2 * segmentLength), 0, 1));
  return [axis + bend, axis - bend];
}

// Úhly končetin jsou ve stupních. Polohy v okamžiku odrazu a došlapu
// navazují na výpočet opory i při opakování celé smyčky.
const [leaveThigh, leaveShin] = stance(toeOff);
const [landThigh, landShin] = stance(0);
const thigh = curve([
  [0.32, leaveThigh / radians, 27], [0.36, -12], [0.41, -10.7], [0.46, -6.8],
  [0.50, -1.7], [0.55, 7.3], [0.60, 17.4], [0.65, 27.7],
  [0.70, 36.1], [0.75, 41.2], [0.79, 42.4], [0.84, 40.5],
  [0.89, 36.3], [0.94, 29.4], [0.978, 24.6], [0.991, 23.87],
  [1, landThigh / radians, 81]
]);

const shin = curve([
  [0.32, leaveShin / radians, -125], [0.36, -54.4], [0.41, -72.8], [0.46, -88.2],
  [0.51, -96], [0.548, -97.8], [0.60, -92.1], [0.65, -79],
  [0.70, -63.7], [0.75, -47.6], [0.80, -31.2], [0.85, -13.6],
  [0.9, 2.0], [0.947, 9.6], [0.971, 9], [1, landShin / radians, -224]
]);

const upperArm = curve([
  [0, -41, 145], [0.08, -25], [0.16, -6], [0.24, 10],
  [0.32, 19], [0.38, 20.5], [0.46, 15], [0.53, 4],
  [0.62, -14], [0.71, -34], [0.79, -48], [0.865, -53],
  [0.93, -49], [1, -41, 145]
]);

const forearm = curve([
  [0, -15, 182], [0.09, 3], [0.18, 20], [0.27, 34],
  [0.35, 46], [0.407, 49], [0.47, 45], [0.55, 32],
  [0.65, 11], [0.74, -11], [0.84, -27], [0.885, -29],
  [0.93, -26], [1, -15, 182]
]);

const svgNamespace = 'http://www.w3.org/2000/svg';

function add(parent, name, attributes = {}) {
  const node = document.createElementNS(svgNamespace, name);
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
  parent.appendChild(node);
  return node;
}

function path(parent, fill, d) {
  add(parent, 'path', { fill, d });
}

function ellipse(parent, fill, cx, cy, rx, ry) {
  return add(parent, 'ellipse', { fill, cx, cy, rx, ry });
}

// Matice drží kresbu v místních souřadnicích kloubu. Všechny tvary
// vznikají jen při inicializaci, při běhu měníme pouze jejich polohy.
function place(node, x, y, angle, scale = 1) {
  const a = scale * cos(angle);
  const b = scale * sin(angle);
  node.setAttribute('transform', 'matrix(' + [a, b, -b, a, x, y].join(' ') + ')');
}

function makeLeg(parent, far) {
  const tights = far ? '#425785' : '#223662';
  const shorts = far ? '#2e426e' : '#142649';
  const calf = add(parent, 'g');
  path(calf, tights,
    'M-5.3 -2 Q-4.9 0 -6.65 8 Q-7.45 15 -5.3 22 C-3.7 28 -3.4 34 -3.7 42 Q.4 44 3.3 42 L3.7 32 Q4.7 22 5.25 14 L5.55 5 C6 -.7 5 -4.8 1.4 -5.4 Q-3.3 -6.4 -5.3 -2Z');
  path(calf, far ? '#a7b9e6' : '#f2f6ff',
    'M-3.92 35.1 Q-.8 36.2 3.66 35.1 L3.45 42.8 L-4 42.8Z');
  const upper = add(parent, 'g');
  path(upper, tights,
    'M-9.6 2 C-10 14 -6.5 27 -5.2 42 Q-4.8 48 1 48 Q6.1 47.8 5.8 41 C6.4 33 10.1 27 9.7 14 L8.6 1Z');
  path(upper, shorts,
    'M-10.6 -2 Q-12.5 3.2 -11.1 11.6 L-10.6 20 Q-.3 23.1 10.9 19.7 Q10.4 15 10.2 8 Q9.9 -3.8 7.2 -6Z');
  const shoe = add(parent, 'g');
  path(shoe, far ? '#405687' : '#172956',
    'M-6.7 4.5 Q-7.9 1.4 -6.5 -2.6 L-5 -3.2 Q-1.6 -.2 2.4 -2.5 L4 -3.6 Q8.7 .6 13.2 1 L17 1.5 Q19.4 2.1 19.5 3.8 Q17.8 7 11 7.3 L-3.1 7.1 Z');
  path(shoe, far ? '#aabde8' : '#f9fbff',
    'M-7 4.5 Q-3.8 5.3 2 5.2 L11 5.1 Q16.2 5 19.5 2 A6.5 6.5 0 0 1 13 8.5 H-3 A4 4 0 0 1 -7 4.5Z');
  path(shoe, far ? '#8f94bc' : '#ff8560',
    'M-6.6 -.6 L-2.9 .1 L-1.2 4.9 L-6.8 4.5Z');

  return phase => {
    const [thighAngle, shinAngle] = phase <= toeOff
      ? stance(phase)
      : [thigh(phase) * radians, shin(phase) * radians];
    const x = hipX(phase);
    const y = -height(phase % 0.5);
    const kneeX = x + segmentLength * sin(thighAngle);
    const kneeY = y + segmentLength * cos(thighAngle);
    const ankleX = kneeX + segmentLength * sin(shinAngle);
    const ankleY = kneeY + segmentLength * cos(shinAngle);

    place(upper, x, y, -thighAngle);
    place(calf, kneeX, kneeY, -shinAngle);
    place(shoe, ankleX, ankleY, pitch(phase));
  };
}

function makeArm(parent, far) {
  const skin = far ? '#ba6150' : '#f7ad82';
  const upper = add(parent, 'g');
  path(upper, skin,
    'M-5.8 8 Q-6.9 15 -4.4 25.8 C-4.4 31 -4.9 33.6 -.6 34.1 Q3.3 34.6 4.25 28.8 L5.55 20 Q6.25 12 6.2 8Z');
  path(upper, far ? '#cf5944' : '#ff8660',
    'M-7.9 2.3 C-8.25 -4.4 -5.3 -7.5 -.4 -7.5 Q6.8 -7.6 7.5 .8 L7.8 13.6 Q-.5 16 -8.3 13.5Z');
  const lower = add(parent, 'g');
  path(lower, skin,
    'M-3.7 -1.7 Q-2.7 -4.2 2 -4.45 Q8.1 -5.1 15 -3.7 L26.6 -2.55 L26.6 2.3 Q17.1 3.6 9.4 4.35 Q2.5 5.1 -1.3 3.8 Q-5.6 2.6 -3.7 -1.7Z');
  if (!far) {
    path(lower, '#162950',
      'M21.2 -3.8 L24.9 -3.4 L25 3.1 L21.2 3.55Z');
    ellipse(lower, '#162950', 23.2, -1.5, 2.85, 2.8);
    ellipse(lower, '#78a1f2', 23.2, -1.5, 1.6, 1.55);
  }
  const hand = add(parent, 'g');
  path(hand, skin,
    'M-1.4 -2.4 L3 -4.3 Q5 -5.8 7.1 -5 L8.7 -3.9 L11 -3.3 Q12.75 -2 12 .2 L10.9 2.6 Q9.8 4.5 7.1 4 L3.75 3.8 L-1 2.1Z');

  return (phase, shoulderX, shoulderY) => {
    const armAngle = upperArm(phase) * radians;
    const wristAngle = forearm(phase) * radians;
    const twist = cos(turn * (phase - 0.37));
    const x = shoulderX + 2.55 * twist;
    const y = shoulderY + 0.6 * twist;
    const elbowX = x + 30.3 * sin(armAngle);
    const elbowY = y + 30.3 * cos(armAngle);
    const wristX = elbowX + 25.8 * cos(wristAngle);
    const wristY = elbowY - 25.8 * sin(wristAngle);

    place(upper, x, y, -armAngle);
    place(lower, elbowX, elbowY, -wristAngle);
    place(hand, wristX, wristY, -wristAngle * 0.78 - 0.18);
  };
}

function makeFigure(parent) {
  const shadow = ellipse(parent, '#122a7b', 0, 0.6, 32, 2.4);
  const farArm = makeArm(parent, true);
  const farLeg = makeLeg(parent, true);
  const pelvis = ellipse(parent, '#172a51', -0.6, 0, 11.5, 10.8);
  const nearLeg = makeLeg(parent, false);
  const head = add(parent, 'g');
  path(head, '#df805b',
    'M-6.8 -.5 Q-5.1 6 -10.6 11 L-1.4 17 L3.4 4.5Z');
  path(head, '#f7ad82',
    'M-8 -7 Q-3 -13 7 -9 L8.4 -5.6 L8.6 -1.4 L11.1 2.3 Q11.4 3.3 9.1 3.55 L8.3 6.8 Q8.3 10.2 4.9 10.2 Q-.2 9 -3.8 6 L-7.5 1Z');
  path(head, '#192b52',
    'M-9.2 -6 Q-10.8 .2 -7 4.8 L-4.4 5.8 L-2.1 1.2 L-.25 -1.5 L1.7 -1 L2 -5Z');
  path(head, '#182d56',
    'M-2.4 -2.5 L9.8 -3 L9.4 -.8 Q9.2 2.2 5.3 1.7 L3 -.3 L-2.6 -.65Z');
  ellipse(head, '#ee966b', -2.15, 0.84, 1.86, 2.65);
  path(head, '#244eb5',
    'M-10.9 -3.3 Q-11.7 -13.1 -.7 -13.3 Q7.6 -13.4 9.5 -6.2 L16.3 -5.7 Q19.25 -5.1 18.5 -4.1 L7.6 -4.3 Q-2.8 -5.4 -10.9 -3.3Z');
  path(head, '#426de3',
    'M-5.8 -12.4 Q5.6 -16 9.5 -6.2 L-.2 -6.35 Q-1.4 -11 -5.8 -12.4Z');
  const shirt = add(parent, 'g');
  path(shirt, '#ed6e4d',
    'M-12.4 -3.8 C-10 -16 -12.9 -38 -11.6 -48.6 Q-10.6 -59.3 -.35 -62.9 Q3.1 -57.7 10.3 -59.75 C16.2 -49.1 15.9 -42.1 13.5 -34.4 Q10.3 -24.4 12.1 -11.5 L11.4 -5.3 Q.25 -1.4 -12.4 -3.8Z');
  path(shirt, '#fb8059',
    'M-.35 -62.9 Q3.1 -57.7 10.3 -59.75 C16.2 -49.1 15.9 -42.1 13.5 -34.4 Q10.3 -24.4 12.1 -11.5 L11.4 -5.3 L-5.6 -3.2 Q-2.1 -11.3 -6.8 -32.1 Q-9.7 -46.6 -.35 -62.9Z');
  path(shirt, '#cc5846',
    'M-11.5 -26 L-6.2 -10 L-9.6 -11.9 L-7 -3.1 L-13 -3.8Z');
  const nearArm = makeArm(parent, false);

  return phase => {
    const opposite = cycle(phase + 0.5);
    const hipY = -height(phase % 0.5);
    const compression = clamp((92.55 + hipY) / 6.6, 0, 1);
    const pulse = sin(2 * turn * (phase - 0.08));
    const lean = (9.4 + 0.82 * pulse) * radians;
    const shoulderX = 54 * sin(lean);
    const shoulderY = hipY - 54 * cos(lean);

    shadow.setAttribute('rx', 32 + compression * 6);
    shadow.setAttribute('opacity', 0.128 + 0.13 * compression);
    pelvis.setAttribute('cy', hipY);
    place(head, shoulderX + 6.6, shoulderY - 15.35 + 0.46 * pulse, (-1 + 0.85 * pulse) * radians);
    place(shirt, 0, hipY, lean);
    farArm(opposite, shoulderX, shoulderY);
    farLeg(opposite);
    nearLeg(phase);
    nearArm(phase, shoulderX, shoulderY);
  };
}

// Horní bílá čára určuje průběh dráhy. Transformace zahrnuje posun
// samotné čáry i ořez ilustrace (preserveAspectRatio="xMaxYMax slice").
function measureRoute(svg, guide, laneOffset, margin) {
  const box = svg.getBoundingClientRect();
  const sceneMatrix = svg.getScreenCTM();
  const guideMatrix = guide.getScreenCTM();
  const length = guide.getTotalLength();
  if (!box.width || !box.height || !sceneMatrix || !guideMatrix || !length) return null;

  const inverse = sceneMatrix.inverse();
  const toScene = inverse.multiply(guideMatrix);
  const left = new DOMPoint(box.left, box.top).matrixTransform(inverse).x;
  const bottomRight = new DOMPoint(box.right, box.bottom).matrixTransform(inverse);

  // Vzorky pořídíme při změně rozměrů. Při animaci pak nečteme layout stránky.
  const count = Math.ceil(length / 3);
  const points = [];
  for (let i = 0; i <= count; i++) {
    const point = guide.getPointAtLength(length * i / count).matrixTransform(toScene);
    point.y += laneOffset;
    const previous = points[i - 1];
    const distance = previous
      ? previous.distance + Math.hypot(point.x - previous.x, point.y - previous.y)
      : 0;
    points.push({ x: point.x, y: point.y, distance });
  }

  // Trasa na Veselých stopách vede zleva doprava. Přesahy za kraj
  // ilustrace umožní doběhnout celou postavou mimo obraz před návratem.
  function segment(value, axis) {
    let low = 0;
    let high = points.length - 1;
    while (high - low > 1) {
      const middle = Math.floor((low + high) / 2);
      if (points[middle][axis] <= value) low = middle;
      else high = middle;
    }
    return [points[low], points[high]];
  }

  function distanceAt(x) {
    const [a, b] = segment(x, 'x');
    return a.distance + (x - a.x) * (b.distance - a.distance) / (b.x - a.x);
  }

  // Na velké obrazovce část prvního pruhu začíná pod spodním okrajem.
  // Vynecháme skrytý úsek, jinak by se běžec vracel do záběru několik sekund.
  const firstVisible = points.find(point => point.y <= bottomRight.y);
  if (!firstVisible) return null;
  const leftEdge = distanceAt(left) - margin;
  const start = firstVisible.distance > 0
    ? Math.max(leftEdge, firstVisible.distance)
    : leftEdge;
  const end = distanceAt(bottomRight.x) + margin;
  const travel = end - start;
  return {
    travel,
    bottom: bottomRight.y,
    positionAt(x) {
      return clamp((distanceAt(x) - start) / travel, 0, 1);
    },
    at(position) {
      const distance = start + travel * position;
      const [a, b] = segment(distance, 'distance');
      const fraction = (distance - a.distance) / (b.distance - a.distance);
      return {
        x: a.x + (b.x - a.x) * fraction,
        y: a.y + (b.y - a.y) * fraction,
        angle: Math.atan2(b.y - a.y, b.x - a.x)
      };
    }
  };
}

const instances = new WeakMap();

/**
 * Vložení do SVG úvodní krajiny. Výška a vzdálenost od první bílé
 * čáry jsou v jednotkách původního viewBoxu 1440 × 360. Ve stejných
 * jednotkách je i startX, místo startu a statické polohy při omezeném pohybu.
 * @param {SVGSVGElement} svg
 * @param {{speed?: number, runnerHeight?: number, laneOffset?: number, startX?: number}} [options]
 * @returns {() => void} Odpojení animace a vrácení původní vrstvy.
 */
export function mountRunner(svg, { speed = 0.31, runnerHeight = 98, laneOffset = 8, startX = 1060 } = {}) {
  const guide = svg.querySelector('path[data-vs-lane]')
    ?? svg.querySelector('path[transform="translate(0 6)"]');
  if (!guide) throw new Error('Označ první bílou čáru dráhy atributem data-vs-lane.');
  if (!Number.isFinite(speed) || speed < 0 || !Number.isFinite(runnerHeight)
      || runnerHeight <= 0 || !Number.isFinite(laneOffset) || !Number.isFinite(startX)) {
    throw new RangeError('Zkontroluj rychlost, výšku běžce, posun na dráze a místo startu.');
  }
  instances.get(svg)?.();

  const original = svg.querySelector('g.runner');
  const previousDisplay = original?.style.display;
  const layer = add(svg, 'g', {
    'data-vs-runner': '',
    'aria-hidden': 'true',
    'pointer-events': 'none',
    stroke: 'none',
    visibility: 'hidden'
  });
  const pose = makeFigure(layer);
  const scale = runnerHeight / 174;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let route;
  let position;
  let phase = 0.395;
  let visible = true;
  let disposed = false;
  let frameId;
  let lastTime;

  function draw() {
    const point = route.at(position);
    place(layer, point.x, point.y, point.angle, scale);
    // V levém dolním rohu se dráha vynořuje zpod okraje obrázku.
    layer.setAttribute('opacity', clamp((route.bottom - point.y) / 8, 0, 1));
    pose(phase);
  }

  function tick(now) {
    const elapsed = lastTime === undefined ? 0 : Math.min(50, now - lastTime);
    lastTime = now;
    // Tatáž změna fáze řídí krok i posun po dráze.
    const delta = elapsed * cadence * speed / 120000;
    phase = cycle(phase + delta);
    position = cycle(position + delta * stride * scale / route.travel);
    draw();
    frameId = requestAnimationFrame(tick);
  }

  function sync() {
    cancelAnimationFrame(frameId);
    lastTime = undefined;
    if (disposed || !route || !visible || document.hidden) return;
    if (reduced.matches || speed === 0) {
      position = route.positionAt(startX);
      phase = 0.395;
    }
    draw();
    layer.setAttribute('visibility', 'visible');
    if (original) original.style.display = 'none';
    if (!reduced.matches && speed > 0) frameId = requestAnimationFrame(tick);
  }

  function resize() {
    if (disposed) return;
    route = measureRoute(svg, guide, laneOffset, 70 * scale);
    if (route) position ??= route.positionAt(startX);
    sync();
  }

  const sizeObserver = new ResizeObserver(resize);
  const viewportObserver = new IntersectionObserver(entries => {
    visible = entries[entries.length - 1].isIntersecting;
    sync();
  });
  sizeObserver.observe(svg);
  viewportObserver.observe(svg);
  document.addEventListener('visibilitychange', sync);
  reduced.addEventListener('change', sync);
  resize();

  function destroy() {
    if (disposed) return;
    disposed = true;
    cancelAnimationFrame(frameId);
    sizeObserver.disconnect();
    viewportObserver.disconnect();
    document.removeEventListener('visibilitychange', sync);
    reduced.removeEventListener('change', sync);
    layer.remove();
    if (original) original.style.display = previousDisplay;
    instances.delete(svg);
  }
  instances.set(svg, destroy);
  return destroy;
}
