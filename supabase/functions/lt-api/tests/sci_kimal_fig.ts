// 과학 기말 대비 문제지(sci_kimal.ts)의 그림(SVG). 모두 새로 그렸다. 흰 바탕이라 어두운 화면에서도 같게 보인다.
export type Fig = { type: 'svg'; svg: string };
const wrap = (w: number, h: number, body: string, max = w): Fig => ({ type: 'svg', svg:
  `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="문제 그림" style="width:100%;max-width:${max}px;height:auto;background:#fff;border-radius:10px" font-family="Pretendard,sans-serif" font-size="13" fill="#1f2937">` +
  `<defs><marker id="kkah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#1f2937"/></marker></defs>${body}</svg>` });
const t = (x: number, y: number, s: string, a = 'middle', extra = '') => `<text x="${x}" y="${y}" text-anchor="${a}" ${extra}>${s}</text>`;
const line = (x1: number, y1: number, x2: number, y2: number, extra = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#1f2937" stroke-width="1.6" ${extra}/>`;
const arrow = (x1: number, y1: number, x2: number, y2: number, w = 3, color = '#1f2937') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" marker-end="url(#kkah)"/>`;
const rect = (x: number, y: number, w: number, h: number, fill = '#fff', extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="#374151" stroke-width="1.4" ${extra}/>`;
const circ = (x: number, y: number, r: number, fill = '#fff', extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="#374151" stroke-width="1.2" ${extra}/>`;
const path = (d: string, fill = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="#374151" stroke-width="1.6" ${extra}/>`;
const DASH = 'stroke-dasharray="4 4"';
const tag = (x: number, y: number, s: string, x2: number, y2: number) => line(x, y, x2, y2, 'style="stroke-width:1"') + circ(x, y, 11, '#fff') + t(x, y + 4.5, s);
const coilV = (x: number, y0: number, y1: number, n = 8) => { let d = `M${x} ${y0}`; const s = (y1 - y0) / n; for (let i = 0; i < n; i++) d += ` L${x - 10} ${y0 + s * (i + 0.25)} L${x + 10} ${y0 + s * (i + 0.75)}`; return path(d + ` L${x} ${y1}`); };
const coilH = (y: number, x0: number, x1: number, n = 7) => { let d = `M${x0} ${y}`; const s = (x1 - x0) / n; for (let i = 0; i < n; i++) d += ` L${x0 + s * (i + 0.25)} ${y - 8} L${x0 + s * (i + 0.75)} ${y + 8}`; return path(d + ` L${x1} ${y}`); };
// 작은 난수(같은 그림이 늘 같게)
const rng = (seed: number) => () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };

// ── 힘 ──
// 공을 차는 모습: ㉠ 화살표 머리 · ㉡ 화살표 길이 · ㉢ 화살표가 시작하는 점
export const kickForce = () => wrap(300, 190,
  circ(70, 140, 17, '#fff', 'stroke-width="2"') + path('M60 134q10-8 20 0M60 146q10 8 20 0', 'none', 'stroke-width="1"') +
  line(10, 158, 290, 158, 'style="stroke:#9ca3af"') +
  arrow(84, 131, 224, 56, 4) + circ(84, 131, 4, '#111') +
  line(108, 152, 248, 77, 'style="stroke-width:1.2" marker-start="url(#kkah)" marker-end="url(#kkah)"') +
  tag(262, 36, '㉠', 230, 54) + tag(206, 140, '㉡', 180, 115) + tag(40, 108, '㉢', 80, 128), 320);
// 상자를 양쪽에서 미는 모습(왼쪽 사람 left N 은 오른쪽으로, 오른쪽 사람 right N 은 왼쪽으로)
export const twoPushers = (left: number, right: number) => wrap(320, 130,
  rect(112, 28, 96, 70, '#9ca3af') + line(10, 98, 310, 98, 'style="stroke:#9ca3af"') +
  arrow(30, 63, 108, 63, 5) + t(70, 52, `${left} N`) + t(34, 86, '사람 가', 'start', 'font-size="12"') +
  arrow(290, 63, 212, 63, 5) + t(250, 52, `${right} N`) + t(288, 86, '사람 나', 'end', 'font-size="12"') + t(160, 68, '상자'), 340);
// 용수철 위에 상자를 올리고 손으로 n N 으로 누르는 모습. ㉠ 위쪽 화살표 · ㉡ 아래쪽 화살표
export const pressedSpring = (n: number) => wrap(320, 190,
  rect(120, 56, 80, 36, '#9ca3af') + t(160, 79, '상자') + coilV(160, 92, 150, 7) + rect(110, 150, 100, 10, '#6b7280') +
  arrow(160, 8, 160, 52, 5) + t(176, 26, `손 ${n} N`, 'start') +
  arrow(250, 118, 250, 70, 4, '#2563eb') + t(250, 134, '㉠', 'middle', 'font-weight="700"') + arrow(290, 70, 290, 118, 4, '#dc2626') + t(290, 134, '㉡', 'middle', 'font-weight="700"'), 340);
// 용수철저울에 추를 매단 모습: 왼쪽은 공기 중(눈금 ?), 오른쪽은 물속(눈금 reading)
const scale = (x: number, label: string, y0 = 10) => rect(x - 15, y0, 30, 62, '#e5e7eb') + circ(x, y0 - 6, 6, '#fff') + t(x, y0 + 30, label, 'middle', 'font-size="12" font-weight="700"') + line(x, y0 + 62, x, y0 + 86);
export const scalesWater = (reading: string) => wrap(320, 200,
  scale(80, '? N') + rect(66, 98, 28, 26, '#6b7280') + t(80, 150, '공기 중') +
  scale(235, reading) + path('M180 96V176q0 8 8 8H282q8 0 8-8V96', '#dbeafe') + rect(222, 96 + 18, 26, 26, '#6b7280').replace('fill="#6b7280"', 'fill="#6b7280" fill-opacity=".95"') +
  line(180, 118, 290, 118, `${DASH} style="stroke:#2563eb;stroke-width:1.2"`) + t(235, 196, '물속(완전히 잠김)', 'middle', 'font-size="12"'), 340);
// 오른쪽으로 움직이며 용수철을 누르는 나무도막. ㉮ 왼쪽 · ㉯ 오른쪽 · ㉰ 아래쪽 · ㉱ 위쪽 (모두 도막 가운데에서 시작)
export const blockOnSpring = () => {
  const cx = 150, cy = 98, B = '#2563eb';
  return wrap(320, 180,
    line(10, 125, 300, 125, 'style="stroke:#6b7280;stroke-width:2"') + rect(105, 75, 90, 50, '#d1d5db') +
    coilH(112, 195, 266, 7) + rect(266, 62, 12, 63, '#9ca3af') +
    arrow(110, 28, 170, 28, 3) + t(176, 32, '운동 방향', 'start', 'font-size="12"') +
    arrow(cx, cy, cx - 70, cy, 3, B) + t(cx - 78, cy + 4, '㉮', 'end', 'font-weight="700"') +
    arrow(cx, cy, cx + 38, cy - 0.01, 3, B) + t(cx + 44, cy - 6, '㉯', 'start', 'font-weight="700"') +
    arrow(cx, cy, cx, cy + 58, 3, B) + t(cx + 8, cy + 72, '㉰', 'start', 'font-weight="700"') +
    arrow(cx, cy, cx, cy - 40, 3, B) + t(cx + 8, cy - 42, '㉱', 'start', 'font-weight="700"'), 340);
};
// 탁구공 세 장면: 공은 오른쪽으로 운동 중. kinds: 'fwd'(운동 방향과 같은 방향) 'oblique'(뒤쪽·아래쪽 비스듬히) 'perp'(운동 방향과 수직)
export const pingPong = (kinds: string[]) => {
  let b = '';
  kinds.forEach((k, i) => {
    const x = 6 + i * 106;
    b += rect(x, 6, 100, 150, '#f9fafb') + arrow(x + 16, 26, x + 76, 26, 3) + t(x + 50, 18, '운동 방향', 'middle', 'font-size="11"');
    b += circ(x + 56, 84, 13, '#e5e7eb', 'stroke-width="1.6"');
    if (k === 'fwd') b += arrow(x + 6, 84, x + 40, 84, 3, '#dc2626') + t(x + 22, 74, '힘', 'middle', 'font-size="12"');
    if (k === 'oblique') b += arrow(x + 92, 44, x + 66, 74, 3, '#dc2626') + t(x + 90, 62, '힘', 'start', 'font-size="12"');
    if (k === 'perp') b += arrow(x + 56, 138, x + 56, 102, 3, '#dc2626') + t(x + 66, 128, '힘', 'start', 'font-size="12"');
    b += t(x + 50, 150, `(${'가나다'[i]})`, 'middle', 'font-weight="700"');
  });
  return wrap(6 + kinds.length * 106, 162, b, 340);
};

// ── 행성 ──
// 태양 둘레 공전 궤도(왼쪽에 태양, 궤도는 오른쪽으로 뻗음). letters[i] = 안쪽에서 i+1 번째 궤도에 있는 행성의 기호
export const orbits = (letters: string[]) => {
  const cx = 34, cy = 100, R = [26, 44, 62, 80, 112, 142, 172, 202], size = [3.5, 5, 5.5, 4.5, 12, 10, 7, 7], ang = [60, -40, 35, -25, 18, -32, 14, -10];
  let b = rect(2, 2, 316, 196, '#0f172a', 'stroke="#0f172a"');
  R.forEach((r) => { b += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#94a3b8" stroke-width="1"/>`; });
  b += `<circle cx="${cx}" cy="${cy}" r="12" fill="#fbbf24"/>` + t(cx + 2, cy + 28, '태양', 'middle', 'style="fill:#fde68a;font-size:11px"');
  letters.forEach((L, i) => {
    const a = ang[i] * Math.PI / 180, x = cx + R[i] * Math.cos(a), y = cy - R[i] * Math.sin(a);
    b += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${size[i]}" fill="#e2e8f0"/>` + t(Math.round(x + size[i] + 8), Math.round(y + 4), L, 'middle', 'style="fill:#fff;font-weight:700;font-size:13px"');
  });
  return wrap(320, 200, b, 340);
};
// 반지름(가로)–위성 수(세로) 그래프: 집단 A(작고 위성 적음) · 집단 B(크고 위성 많음)
export const radiusMoons = () => wrap(300, 210,
  arrow(40, 180, 270, 180, 1.6) + arrow(40, 180, 40, 14, 1.6) + t(268, 198, '반지름', 'end') + t(46, 14, '위성 수', 'start') +
  circ(95, 138, 26, '#fff', 'stroke-width="1.8"') + t(95, 143, 'A', 'middle', 'font-weight="700"') +
  circ(205, 70, 44, '#9ca3af', 'stroke-width="1.8"') + t(205, 75, 'B', 'middle', 'font-weight="700"'), 320);

// ── 태양 ──
export const sunPhotos = () => {
  const r = rng(7);
  let g = '';
  for (let i = 0; i < 64; i++) { const x = 8 + (i % 8) * 17 + r() * 6, y = 8 + Math.floor(i / 8) * 17 + r() * 6; g += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(6 + r() * 3).toFixed(1)}" fill="#fcd34d" stroke="#92400e" stroke-width="1.6"/>`; }
  const spokes = Array.from({ length: 14 }, (_, i) => { const a = i * Math.PI / 7, L = 52 + (i % 3) * 8; return `<line x1="${(150 + 44 * Math.cos(a)).toFixed(1)}" y1="${(70 + 44 * Math.sin(a)).toFixed(1)}" x2="${(150 + L * Math.cos(a)).toFixed(1)}" y2="${(70 + L * Math.sin(a)).toFixed(1)}" stroke="#e5e7eb" stroke-width="6" stroke-linecap="round" opacity=".5"/>`; }).join('');
  return wrap(320, 170,
    rect(6, 6, 140, 130, '#7c2d12') + `<g transform="translate(6 6)" clip-path="url(#kkcl)"><clipPath id="kkcl"><rect width="140" height="130"/></clipPath>${g}</g>` + t(76, 156, '(가)') +
    rect(166, 6, 148, 130, '#0b1020') + `<defs><radialGradient id="kkco"><stop offset="55%" stop-color="#fff" stop-opacity=".95"/><stop offset="100%" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>` +
    `<g transform="translate(90 0)" clip-path="url(#kkcl2)"><clipPath id="kkcl2"><rect x="76" y="6" width="148" height="130"/></clipPath>${spokes}<circle cx="150" cy="70" r="60" fill="url(#kkco)"/><circle cx="150" cy="70" r="40" fill="#000"/></g>` + t(240, 156, '(나)'), 340);
};

// ── 망원경 → sci_naesin_fig.ts 의 telescope() 를 그대로 쓴다 ──

// ── 별 ──
// 해 진 직후 서쪽 하늘 세 장면(15일 간격, 같은 시각·같은 곳): 별자리 높이만 달라진다. heights: 장면마다 별자리 가운데의 y (작을수록 높음)
export const westSky = (heights: number[]) => {
  const P: [number, number][] = [[0, 0], [10, -9], [20, -13], [28, -23], [36, -31], [11, 11], [30, 7]], E: [number, number][] = [[0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6], [6, 2]];
  let b = '';
  heights.forEach((h, i) => {
    const x = 6 + i * 106, gx = x + 30;
    b += rect(x, 6, 100, 140, '#0f172a', 'stroke="#0f172a"') + `<rect x="${x}" y="116" width="100" height="30" fill="#334155"/>`;
    b += `<circle cx="${x + 86}" cy="116" r="9" fill="#fbbf24" opacity=".95"/><rect x="${x}" y="116" width="100" height="30" fill="#334155"/>` + t(x + 86, 132, '태양', 'middle', 'style="fill:#fde68a;font-size:10px"') + t(x + 26, 140, '서쪽 지평선', 'middle', 'style="fill:#cbd5e1;font-size:10px"');
    for (const [a, c] of E) b += `<line x1="${gx + P[a][0]}" y1="${h + P[a][1]}" x2="${gx + P[c][0]}" y2="${h + P[c][1]}" stroke="#94a3b8" stroke-width="1"/>`;
    for (const [px, py] of P) b += `<circle cx="${gx + px}" cy="${h + py}" r="2.4" fill="#fff"/>`;
    b += t(gx + 14, h + 26, '사자자리', 'middle', 'style="fill:#e2e8f0;font-size:11px"') + t(x + 50, 164, `(${'가나다'[i]})`, 'middle', 'font-weight="700"');
  });
  return wrap(6 + heights.length * 106, 172, b, 340);
};
// 북극성 둘레를 도는 별자리(W 모양) 두 위치 P(오른쪽) → Q(위쪽): 반시계로 90° 떨어져 있다
export const polarPQ = () => {
  const cx = 120, cy = 150, r = 96;
  const rot = (x: number, y: number, deg: number) => { const a = deg * Math.PI / 180; return [cx + (x - cx) * Math.cos(a) + (y - cy) * Math.sin(a), cy - (x - cx) * Math.sin(a) + (y - cy) * Math.cos(a)]; };
  const W: [number, number][] = [[-16, -6], [-8, 6], [0, -6], [8, 6], [16, -6]];
  const draw = (deg: number) => { const pts = W.map(([dx, dy]) => rot(cx + r + dx, cy + dy, deg)); let s = `<polyline points="${pts.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="#94a3b8" stroke-width="1"/>`; for (const p of pts) s += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="2.6" fill="#fff"/>`; return s; };
  let b = rect(2, 2, 296, 206, '#0f172a', 'stroke="#0f172a"');
  b += `<path d="M${cx + r} ${cy}A${r} ${r} 0 0 0 ${cx} ${cy - r}" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 4"/>`;
  b += draw(0) + draw(90);
  b += `<line x1="${cx}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="#e5e7eb" stroke-width="1"/><line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - r}" stroke="#e5e7eb" stroke-width="1"/>`;
  b += `<path d="M${cx + 14} ${cy}V${cy - 14}H${cx}" fill="none" stroke="#fde68a" stroke-width="1.4"/>` + t(cx + 26, cy - 22, '90°', 'start', 'style="fill:#fde68a;font-size:13px"');
  b += `<circle cx="${cx}" cy="${cy}" r="3.5" fill="#fde68a"/>` + t(cx - 6, cy + 18, '북극성', 'end', 'style="fill:#fff;font-size:12px"');
  b += t(cx + r + 14, cy + 28, 'P', 'middle', 'style="fill:#fff;font-weight:700;font-size:15px"') + t(cx - 22, cy - r - 4, 'Q', 'middle', 'style="fill:#fff;font-weight:700;font-size:15px"');
  return wrap(300, 210, b, 320);
};
// 흑점 수 그래프(약 11년 주기). A: 극대기 · B: 극소기
export const sunspotGraph = () => {
  const keys: [number, number][] = [[1995, 5], [2001, 170], [2008, 4], [2014, 115], [2020, 4], [2024, 150]];
  const X = (y: number) => 44 + (y - 1995) * 8.4, Y = (n: number) => 160 - n * 0.7;
  let d = '';
  for (let y = 1995; y <= 2024; y += 0.25) {
    let i = 0; while (i < keys.length - 2 && y > keys[i + 1][0]) i++;
    const [y0, n0] = keys[i], [y1, n1] = keys[i + 1], s = Math.min(1, Math.max(0, (y - y0) / (y1 - y0))), v = n0 + (n1 - n0) * (1 - Math.cos(Math.PI * s)) / 2;
    d += `${d ? 'L' : 'M'}${X(y).toFixed(1)} ${Y(v).toFixed(1)}`;
  }
  let b = arrow(44, 160, 296, 160, 1.5) + arrow(44, 160, 44, 14, 1.5) + t(36, 20, '흑점 수(개)', 'start', 'font-size="11"').replace('x="36"', 'x="50"') + t(294, 180, '연도', 'end', 'font-size="11"');
  for (const n of [100, 200]) b += `<path d="M44 ${Y(n)}H290" stroke="#e5e7eb" fill="none"/>` + t(38, Y(n) + 4, String(n), 'end', 'font-size="11"');
  for (const y of [2000, 2010, 2020]) b += t(X(y), 176, String(y), 'middle', 'font-size="11"') + line(X(y), 160, X(y), 164);
  b += path(d, 'none', 'style="stroke:#2563eb;stroke-width:2.5"');
  b += circ(X(2001), Y(170), 4, '#111') + t(X(2001), Y(170) - 8, 'A') + circ(X(2008), Y(4), 4, '#111') + t(X(2008), Y(4) - 8, 'B');
  return wrap(310, 192, b, 340);
};
