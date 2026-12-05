// 과학 내신 대비 문제지의 그림(SVG). 학교 프린트 사진은 올리지 않고 새로 그린다. 흰 바탕이라 어두운 화면에서도 같게 보인다.
export type Fig = { type: 'svg'; svg: string };
const wrap = (w: number, h: number, body: string, max = w): Fig => ({ type: 'svg', svg:
  `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="문제 그림" style="width:100%;max-width:${max}px;height:auto;background:#fff;border-radius:10px" font-family="Pretendard,sans-serif" font-size="13" fill="#1f2937">` +
  `<defs><marker id="nsah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#1f2937"/></marker></defs>${body}</svg>` });
const t = (x: number, y: number, s: string, a = 'middle', extra = '') => `<text x="${x}" y="${y}" text-anchor="${a}" ${extra}>${s}</text>`;
const line = (x1: number, y1: number, x2: number, y2: number, extra = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#1f2937" stroke-width="1.6" ${extra}/>`;
const arrow = (x1: number, y1: number, x2: number, y2: number, w = 3) => line(x1, y1, x2, y2, `style="stroke-width:${w}" marker-end="url(#nsah)"`);
const rect = (x: number, y: number, w: number, h: number, fill = '#fff', extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="#374151" stroke-width="1.4" ${extra}/>`;
const circ = (x: number, y: number, r: number, fill = '#fff', extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="#374151" stroke-width="1.2" ${extra}/>`;
const path = (d: string, fill = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="#374151" stroke-width="1.6" ${extra}/>`;
const DASH = 'stroke-dasharray="4 4"';

// ── 힘 ──
export const oneArrow = (len: string) => wrap(300, 80, arrow(60, 50, 240, 50, 6) + line(60, 36, 240, 36, DASH) + t(150, 28, len) +
  t(285, 20, '동', 'end') + arrow(255, 15, 270, 15, 1.5) + t(252, 20, '', 'end'), 320);
export const blockForces = (left: number[], right: number[]) => {
  let b = rect(130, 20, 70, 80, '#9ca3af');
  left.forEach((n, i) => { const y = left.length === 1 ? 60 : 40 + i * 40; b += arrow(130, y, 130 - Math.max(35, n * 11), y) + t(130 - Math.max(35, n * 11), y - 7, `${n} N`, 'start'); });
  right.forEach((n, i) => { const y = right.length === 1 ? 60 : 40 + i * 40; b += arrow(200, y, 200 + Math.max(35, n * 11), y) + t(200 + Math.max(35, n * 11), y - 7, `${n} N`, 'end'); });
  return wrap(330, 120, b, 340);
};
export const eightForces = () => {
  let b = '';
  for (let i = 0; i <= 6; i++) b += `<path d="M${40 + i * 30} 30V210M40 ${30 + i * 30}H220" stroke="#d1d5db" fill="none"/>`;
  const ends: [string, number, number][] = [['A', 130, 60], ['B', 70, 60], ['C', 70, 120], ['D', 70, 180], ['E', 130, 180], ['F', 190, 180], ['G', 190, 120], ['H', 190, 60]];
  for (const [n, x, y] of ends) b += arrow(130, 120, x, y, 2.5) + t(x + (x - 130) * 0.25, y + (y - 120) * 0.25 + 5, n, 'middle', 'font-weight="700"');
  return wrap(260, 240, b + circ(130, 120, 4, '#111'), 260);
};
export const pushPull = (pull: number, push: number) => wrap(320, 120, rect(10, 90, 300, 14, '#d1d5db') + rect(90, 30, 80, 60, '#9ca3af') +
  arrow(80, 60, 135, 60) + t(108, 52, `${push} N`) + t(45, 64, '밀기 →') + arrow(170, 60, 260, 60) + t(215, 52, `${pull} N`) + t(290, 64, '당김'), 340);
const coil = (x: number, y0: number, y1: number) => { let d = `M${x} ${y0}`; const n = 9, s = (y1 - y0) / n; for (let i = 0; i < n; i++) d += ` L${x - 9} ${y0 + s * (i + 0.25)} L${x + 9} ${y0 + s * (i + 0.75)}`; return path(d + ` L${x} ${y1}`); };
// 그래프(늘어난 길이–탄성력) + 용수철. perN: 1 N 당 늘어난 길이(cm), l0: 처음 길이, l1: 추를 매단 길이
export const springFig = (perN: number, l0: number, l1: number) => {
  const X = (n: number) => 36 + n * 20, Y = (c: number) => 160 - c * 32;
  let b = '';
  for (let i = 1; i <= 4; i++) b += `<path d="M36 ${Y(i)}H196M${X(i * 2)} 160V${Y(4)}" stroke="#d1d5db" fill="none"/>` + t(28, Y(i) + 4, String(i), 'end') + t(X(i * 2), 176, String(i * 2));
  b += arrow(36, 160, 208, 160, 1.5) + arrow(36, 160, 36, 20, 1.5) + t(40, 14, '늘어난 길이(cm)', 'start') + t(196, 192, '탄성력(N)', 'end') + t(28, 176, '0', 'end') +
    line(36, 160, X(Math.min(8, 4 / perN)), Y(Math.min(4, 8 * perN)), 'style="stroke:#2563eb;stroke-width:2.5"');
  b += rect(220, 20, 130, 8, '#6b7280') + coil(250, 28, 28 + l0 * 14) + coil(310, 28, 28 + l1 * 14) + rect(297, 28 + l1 * 14, 26, 20, '#6b7280') +
    t(250, 28 + l0 * 14 + 18, `${l0} cm`) + t(334, 28 + l1 * 7, `${l1} cm`, 'start') + t(250, 190, '처음') + t(310, 190, '추 매닮');
  return wrap(375, 200, b, 380);
};
// ── 압력 ──
// kind: 'flat' 눕힘 · 'stack' 두 장 쌓음 · 'stand' 세움
const brick = (cx: number, kind: string) => {
  const one = (y: number) => rect(cx - 30, y, 60, 18, '#9ca3af');
  if (kind === 'flat') return one(62);
  if (kind === 'stack') return one(62) + one(44);
  return rect(cx - 9, 20, 18, 60, '#9ca3af');
};
export const bricks = (items: [string, string][]) => {
  const w = items.length * 90 + 10;
  let b = rect(8, 80, w - 16, 26, '#fde68a');
  items.forEach(([name, kind], i) => { const cx = 50 + i * 90; b += brick(cx, kind) + t(cx, 124, name); });
  return wrap(w, 132, b, w + 20);
};
const dots = (x: number, y: number, w: number, h: number, n: number, r = 4, arrows = false, len = 14) => {
  let b = ''; const cols = Math.ceil(Math.sqrt(n * w / h)), rows = Math.ceil(n / cols);
  for (let i = 0; i < n; i++) {
    const cx = x + (w / cols) * ((i % cols) + 0.5) + ((i * 7) % 5) - 2, cy = y + (h / rows) * (Math.floor(i / cols) + 0.5) + ((i * 11) % 7) - 3;
    const a = i * 2.4;
    b += circ(cx, cy, r, '#4b5563') + (arrows ? arrow(cx, cy, cx + Math.cos(a) * len, cy + Math.sin(a) * len, 1.2) : '');
  }
  return b;
};
const bottle = (x: number) => path(`M${x + 30} 20h20v16l16 22v82q0 8-8 8H${x + 22}q-8 0-8-8V58l16-22z`, '#eff6ff') + rect(x + 28, 10, 24, 12, '#374151');
export const beadBottles = () => wrap(260, 175, bottle(30) + dots(48, 78, 44, 72, 15, 3.5) + bottle(150) + dots(167, 72, 46, 80, 30, 3.5) + t(70, 168, '(가) 쇠구슬 15개') + t(190, 168, '(나) 쇠구슬 30개'), 300);
export const sodaBottles = () => wrap(280, 190, bottle(30) + bottle(160) + dots(48, 60, 44, 40, 14, 3) + dots(178, 60, 44, 40, 5, 3) +
  rect(45, 110, 50, 36, '#bae6fd') + rect(175, 110, 50, 36, '#bae6fd') + t(70, 166, '(가) 뚜껑 열지 않음') + t(200, 166, '(나) 열었다가 닫음'), 320);
export const balls = () => wrap(320, 160, path('M20 80q10-50 60-45q10 30 40 25q15 40-20 62q-60 20-80-42z', '#e5e7eb') + dots(35, 60, 60, 55, 6, 4, true) +
  arrow(140, 80, 180, 80) + t(160, 66, '공기 넣음') + circ(250, 80, 62, '#e5e7eb') + dots(205, 40, 90, 80, 18, 4, true), 340);
export const gasBox = () => wrap(180, 170, rect(15, 10, 150, 150, '#f9fafb') + dots(25, 20, 130, 130, 12, 6, true), 200);
// 압력–부피 반비례 그래프(점 3개)
export const pvGraph = (names: [string, string, string]) => {
  let b = arrow(40, 170, 250, 170, 1.5) + arrow(40, 170, 40, 15, 1.5) + t(32, 184, 'O', 'end') + t(245, 190, '압력(기압)', 'end') + t(46, 14, '부피(mL)', 'start');
  let d = '';
  for (let p = 1; p <= 6.01; p += 0.2) d += `${d ? 'L' : 'M'}${40 + p * 33} ${170 - 140 / p}`;
  b += path(d, 'none', 'style="stroke:#2563eb;stroke-width:2.5"');
  [1.2, 2.5, 5].forEach((p, i) => { b += circ(40 + p * 33, 170 - 140 / p, 4, '#111') + t(40 + p * 33 + 12, 170 - 140 / p - 4, names[i], 'start'); });
  return wrap(260, 200, b, 280);
};
const cyl = (x: number, y: number, h: number, weights: number, n: number, arrows = true, len = 14) => {
  let b = rect(x, 20, 80, 130, '#f9fafb') + rect(x, y - 8, 80, 8, '#6b7280');
  for (let i = 0; i < weights; i++) b += rect(x + 28, y - 8 - 16 * (i + 1), 24, 14, '#374151');
  return b + dots(x + 6, y + 4, 68, h - 8, n, 3.5, arrows, len);
};
// 압력 2P → P, 부피 V → 2V (그래프는 가로 부피, 세로 압력)
export const pvCylinders = () => {
  let b = arrow(30, 150, 180, 150, 1.5) + arrow(30, 150, 30, 20, 1.5) + t(175, 170, '부피', 'end') + t(36, 18, '압력', 'start') + t(22, 164, '0', 'end');
  let d = ''; for (let v = 0.75; v <= 2.7; v += 0.1) d += `${d ? 'L' : 'M'}${30 + v * 55} ${150 - 90 / v}`;
  b += path(d, 'none', 'style="stroke:#2563eb;stroke-width:2.5"') + path('M30 60H85V150M30 105H140V150', 'none', DASH) +
    circ(85, 60, 4, '#111') + circ(140, 105, 4, '#111') + t(24, 64, '2P', 'end') + t(24, 109, 'P', 'end') + t(85, 164, 'V') + t(140, 164, '2V');
  b += cyl(200, 100, 50, 2, 8) + cyl(300, 50, 100, 1, 8) + t(240, 168, '2P, V') + t(340, 168, 'P, 2V');
  return wrap(390, 178, b, 400);
};
export const heatCylinders = (label: string) => wrap(300, 175, cyl(20, 110, 40, 1, 7, true, 10) + arrow(120, 85, 180, 85) + t(150, 74, label) + cyl(195, 75, 75, 1, 7, true, 18) + t(60, 168, '(가)') + t(235, 168, '(나)'), 320);

// ── 태양계 ──
export const telescope = () => {
  const tag = (x: number, y: number, s: string, x2: number, y2: number) => line(x, y, x2, y2) + circ(x, y, 11, '#fff') + t(x, y + 4.5, s);
  const b = `<g transform="rotate(28 130 70)">${rect(50, 58, 160, 26, '#e5e7eb')}${rect(40, 55, 14, 32, '#9ca3af')}${rect(120, 38, 56, 12, '#9ca3af')}${line(132, 50, 132, 58)}${line(164, 50, 164, 58)}${rect(210, 64, 22, 14, '#374151')}</g>` +
    rect(112, 86, 26, 40, '#6b7280') + line(118, 112, 70, 150, 'style="stroke-width:4"') + circ(74, 147, 13, '#4b5563') +
    line(125, 126, 80, 230, 'style="stroke-width:5"') + line(125, 126, 128, 232, 'style="stroke-width:5"') + line(125, 126, 185, 230, 'style="stroke-width:5"') +
    tag(40, 20, '㉠', 66, 34) + tag(205, 28, '㉡', 163, 54) + tag(40, 100, '㉢', 112, 100) + tag(240, 130, '㉣', 215, 122) + tag(30, 175, '㉤', 66, 153) + tag(220, 200, '㉥', 170, 210);
  return wrap(270, 240, b, 280);
};
// 북극성 둘레 별의 일주 운동(같은 시간 동안 돈 각 θ)
export const polaris = () => {
  const cx = 150, cy = 30, P = (r: number, deg: number) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)];
  let b = rect(5, 5, 290, 215, '#111827');
  const arc = (r: number, a0: number, a1: number) => { const p = P(r, a0), q = P(r, a1); return `<path d="M${p[0]} ${p[1]}A${r} ${r} 0 0 1 ${q[0]} ${q[1]}" fill="none" stroke="#e5e7eb" stroke-width="2"/>`; };
  for (const r of [60, 95, 130]) b += arc(r, 50, 80) + arc(r, 100, 130);
  b += arc(165, 65, 115);
  const a = P(165, 115), c = P(165, 65);
  b += t(a[0] - 12, a[1], 'A', 'middle', 'fill="#fff" style="fill:#fff"') + t(c[0] + 12, c[1], 'B', 'middle', 'style="fill:#fff"');
  for (const d of [50, 80]) { const p = P(180, d); b += `<line x1="${cx}" y1="${cy}" x2="${p[0]}" y2="${p[1]}" stroke="#9ca3af" ${DASH}/>`; }
  const th = P(112, 65); b += t(th[0], th[1], 'θ', 'middle', 'style="fill:#fde68a;font-size:18px"');
  b += t(cx, cy - 6, '북극성', 'middle', 'style="fill:#fff"') + t(cx, cy + 9, '★', 'middle', 'style="fill:#fde68a"');
  return wrap(300, 225, b, 320);
};
// 여러 방향 하늘의 별 자취. kinds: 'N'(동심원) 'S'(옆으로 둥근 선) 'E'(오른쪽 위로) 'W'(오른쪽 아래로)
export const skyTrails = (kinds: string[]) => {
  const S = 'fill="none" stroke="#f3f4f6" stroke-width="1.6"';
  let b = '';
  kinds.forEach((k, i) => {
    const x = 6 + i * 114;
    b += rect(x, 6, 108, 108, '#111827');
    for (let j = 0; j < 4; j++) {
      if (k === 'N') b += `<circle cx="${x + 54}" cy="52" r="${10 + j * 11}" ${S} stroke-dasharray="${12 + j * 9} ${6 + j * 3}"/>`;
      if (k === 'S') b += `<path d="M${x + 8} ${52 + j * 15}Q${x + 54} ${8 + j * 15} ${x + 100} ${52 + j * 15}" ${S}/>`;
      if (k === 'E') b += `<path d="M${x + 8 + j * 14} ${62 + j * 6}l46 -46" ${S}/>`;
      if (k === 'W') b += `<path d="M${x + 12 + j * 14} ${14 + j * 6}l46 46" ${S}/>`;
    }
    b += rect(x, 98, 108, 16, '#374151') + t(x + 54, 130, 'ABC'[i]);
  });
  return wrap(6 + kinds.length * 114, 138, b, 380);
};
// 달 모양: new cres q1 gib full (오른쪽이 밝음), gibL q3 cresL (왼쪽이 밝음)
const moon = (x: number, y: number, r: number, k: string) => {
  const dark = circ(x, y, r, '#374151');
  if (k === 'new') return dark;
  if (k === 'full') return circ(x, y, r, '#fde68a');
  const left = /L$|^q3$/.test(k), base = k === 'q3' ? 'q1' : k.replace(/L$/, '');
  const rx = base === 'q1' ? 0.01 : base === 'cres' ? r * 0.6 : r * 0.6, sweep = base === 'gib' ? 1 : 0;
  const lit = `<path d="M${x} ${y - r}A${r} ${r} 0 0 1 ${x} ${y + r}A${rx} ${r} 0 0 ${sweep} ${x} ${y - r}Z" fill="#fde68a"/>`;
  return dark + (left ? `<g transform="translate(${2 * x} 0) scale(-1 1)">${lit}</g>` : lit);
};
export const moonRow = (items: [string, string][]) => {
  let b = '';
  items.forEach(([name, k], i) => { b += moon(35 + i * 66, 34, 28, k) + t(35 + i * 66, 82, name); });
  return wrap(items.length * 66 + 4, 90, b, items.length * 76);
};
// 달의 공전 궤도(북극 위에서 봄). sun: 'right' | 'left'. A 왼쪽, B 아래, C 오른쪽, D 위
export const moonOrbit = (sun: 'right' | 'left') => {
  const R = sun === 'right', cx = R ? 110 : 210, cy = 110;
  let b = circ(cx, cy, 75, 'none') + circ(cx, cy, 20, '#60a5fa') + t(cx, cy + 36, '지구');
  const sx = R ? 285 : 35;
  b += circ(sx, cy, 24, '#fbbf24') + t(sx, cy + 44, '태양') + arrow(R ? 255 : 65, cy, R ? 215 : 105, cy, 1.5) + t(R ? 235 : 85, cy - 8, '햇빛');
  const pos: [string, number, number, number, number][] = [['A', cx - 75, cy, -22, 5], ['B', cx, cy + 75, 0, 28], ['C', cx + 75, cy, 22, 5], ['D', cx, cy - 75, 0, -18]];
  for (const [n, x, y, dx, dy] of pos) b += moon(x, y, 12, R ? 'q1' : 'q3') + t(x + dx, y + dy, n, 'middle', 'font-weight="700"');
  return wrap(320, 220, b, 340);
};
export const lunarEclipse = () => wrap(360, 190, circ(45, 95, 34, '#fbbf24') + t(45, 100, '태양') +
  path('M180 75L350 20V170L180 115Z', '#d1d5db', 'style="stroke:none"') + path('M180 75L350 82V108L180 115Z', '#6b7280', 'style="stroke:none"') +
  path('M45 61L180 75L350 82M45 129L180 115L350 108M45 61L180 115L350 170M45 129L180 75L350 20', 'none', `${DASH} style="stroke-width:1"`) +
  circ(180, 95, 20, '#60a5fa') + t(180, 135, '지구') + circ(290, 80, 9, '#fde68a') + circ(290, 95, 9, '#fde68a') + circ(290, 50, 9, '#fde68a') +
  t(310, 80, '㉠', 'start') + t(310, 100, '㉡', 'start') + t(310, 52, '㉢', 'start') + t(345, 185, '짙은 회색: 본그림자 · 옅은 회색: 반그림자', 'end', 'font-size="11"'), 380);
// 황도 12궁(북극 위에서 봄). 달 표시는 그 달에 태양이 지나는 것처럼 보이는 별자리. marks: 지구 위치 {이름: 그 위치에서 태양이 보이는 달}
const ZOD = ['궁수', '염소', '물병', '물고기', '양', '황소', '쌍둥이', '게', '사자', '처녀', '천칭', '전갈'];
export const zodiac = (marks: Record<string, number>) => {
  const cx = 180, cy = 180, P = (r: number, m: number) => { const a = (200 + (m - 1) * 30) * Math.PI / 180; return [cx + r * Math.cos(a), cy - r * Math.sin(a)]; };
  let b = circ(cx, cy, 170, '#e0e7ff') + circ(cx, cy, 108, '#fff') + circ(cx, cy, 62, 'none', DASH) + circ(cx, cy, 18, '#fbbf24') + t(cx, cy + 34, '태양');
  ZOD.forEach((n, i) => { const [x, y] = P(139, i + 1); b += t(x, y - 3, `${i + 1}월`, 'middle', 'font-size="11"') + t(x, y + 12, n, 'middle', 'font-weight="700"'); });
  for (const [name, m] of Object.entries(marks)) { const [x, y] = P(62, m + 6); b += circ(x, y, 11, '#60a5fa') + t(x, y + 4.5, name, 'middle', 'font-weight="700"'); }
  b += `<path d="M${cx - 30} ${cy - 76}A82 82 0 0 0 ${cx - 76} ${cy - 30}" fill="none" stroke="#1f2937" stroke-width="2" marker-end="url(#nsah)"/>` + t(cx, cy - 88, '지구 공전 방향', 'middle', 'font-size="11"');
  return wrap(360, 360, b, 340);
};
export const sunParts = () => {
  const box = (i: number, name: string, body: string) => { const x = 6 + (i % 2) * 154, y = 6 + Math.floor(i / 2) * 136; return rect(x, y, 148, 130, '#111827') + `<g transform="translate(${x} ${y})">${body}</g>` + t(x + 134, y + 122, name, 'middle', 'style="fill:#fff;font-size:16px;font-weight:700"'); };
  let spots = ''; for (let i = 0; i < 28; i++) { const a = i * Math.PI / 14; spots += `<line x1="${74 + 22 * Math.cos(a)}" y1="${65 + 22 * Math.sin(a)}" x2="${74 + 44 * Math.cos(a)}" y2="${65 + 44 * Math.sin(a)}" stroke="#92400e" stroke-width="3"/>`; }
  return wrap(314, 278,
    box(0, 'A', '<path d="M0 130V80Q74 30 148 80V130Z" fill="#f59e0b"/><path d="M0 80Q74 30 148 80" fill="none" stroke="#ef4444" stroke-width="8"/>') +
    box(1, 'B', '<path d="M0 130V100Q74 70 148 100V130Z" fill="#f59e0b"/><path d="M45 88C30 20 120 15 100 88" fill="none" stroke="#ef4444" stroke-width="7"/>') +
    box(2, 'C', '<circle cx="74" cy="65" r="56" fill="#9ca3af" opacity=".35"/><circle cx="74" cy="65" r="45" fill="#e5e7eb" opacity=".7"/><circle cx="74" cy="65" r="30" fill="#030712"/>') +
    box(3, 'D', `<rect width="148" height="130" fill="#d97706"/>${spots}<circle cx="74" cy="65" r="22" fill="#1c1917"/>`), 320);
};
