'use strict';

// Original canvas illustrations. These are decorative sketches, not simulation output.

function drawGravity(canvas) {
  const c = canvas.getContext('2d');
  const tau = 2 * Math.PI;
  const ink = '#222520';
  const rust = '#b64a26';
  const paper = '#faf9f4';

  let seed = 31576;
  const random = () => (((seed = (Math.imul(1664525, seed) + 1013904223) >>> 0)) / 4294967296);

  c.scale(2, 2);

  const dot = (x, y, r, color) => {
    c.beginPath();
    c.arc(x, y, r, 0, tau);
    c.fillStyle = color;
    c.fill();
  };

  function trace(fn, start, end, n, color = ink, width = 1, dash = []) {
    c.beginPath();
    for (let j = 0; j <= n; j++) {
      const pt = fn(start + ((end - start) * j) / n);
      c.lineTo(...pt);
    }
    c.setLineDash(dash);
    c.lineWidth = width;
    c.strokeStyle = color;
    c.stroke();
    c.setLineDash([]);
  }

  function cross(x, y, w, color) {
    trace((a) => [x + w * a, y], -1, 1, 1, color);
    trace((a) => [x, y + w * a], -1, 1, 1, color);
  }

  function ellipse(cx, cy, rx, ry, angle) {
    return (a) => [
      cx + rx * Math.cos(a) * Math.cos(angle) - ry * Math.sin(a) * Math.sin(angle),
      cy + rx * Math.cos(a) * Math.sin(angle) + ry * Math.sin(a) * Math.cos(angle)
    ];
  }

  const cx = 405;
  const cy = 260;

  // Fine dust, drafting marks, and coordinate lines
  for (let i = 0; i < 1400; i++) {
    const a = random() * tau;
    const r = 100 + random() ** 1.7 * 267;
    const x = cx + r * Math.cos(a);
    const y = cy + r * Math.sin(a) * 0.77;
    dot(x, y, random() ** 3 * 1.35 + 0.25, random() < 0.09 ? rust : '#22252088');
  }

  const marks = [
    [133, 164, 6],
    [602, 111, 6],
    [682, 248, 5],
    [126, 404, 6],
    [514, 532, 5],
    [285, 81, 4],
    [448, 51, 3],
    [746, 339, 4]
  ];
  for (const [x, y, r] of marks) cross(x, y, r, ink);

  trace((y) => [cx, y], 32, 565, 1, ink, 0.8, [5, 6]);
  trace(ellipse(cx, cy, 221, 218, 0.22), 3.25, 6.83, 180, ink, 0.78, [4, 6]);
  trace(ellipse(cx, cy, 165, 165, 0.22), 2.4, 6.1, 180, '#655e5285', 0.8);

  const ring = ellipse(cx, cy, 254, 75, -0.44);
  trace(ring, Math.PI, tau, 150, rust, 1.5);
  dot(...ring(4.03), 4, rust);
  dot(...ring(5.75), 9, rust);

  // Oblique curvilinear coordinates on a depressed surface
  const project = (u, v) => {
    const x = 0.84 * u - 0.543 * v;
    const z = 0.543 * u + 0.84 * v;
    const r = Math.hypot(x, z);
    const depth = 1 + z / 2200;
    const pit = 171 / Math.pow(1 + (r / 98) ** 2, 1.14);
    return [cx + x * depth, 302 + 0.344 * z * depth + pit - 0.072 * x];
  };

  function grid() {
    c.save();
    const fade = c.createRadialGradient(406, 342, 130, 406, 342, 375);
    fade.addColorStop(0, '#171c19');
    fade.addColorStop(0.57, '#171c19cd');
    fade.addColorStop(0.85, '#171c1980');
    fade.addColorStop(1, '#171c1900');

    for (let i = -22; i <= 22; i++) {
      const u = i * 16;
      const extent = Math.sqrt(370 ** 2 - u ** 2);
      for (const perm of [false, true]) {
        trace(
          (x) => (perm ? project(u, x) : project(x, u)),
          -extent,
          extent,
          168,
          fade,
          i % 5 === 0 ? 1.12 : 0.84
        );
      }
    }

    for (let j = 0; j < 2300; j++) {
      const th = random() * tau;
      const r = 200 + Math.sqrt(random()) * 185;
      const [x, y] = project(r * Math.sin(th), r * Math.cos(th));
      dot(x, y, 0.2 + random() * 0.85, random() < 0.03 ? rust : '#2423216e');
    }
    c.restore();
  }
  grid();

  // Stippled ink sphere
  const radius = 102;
  dot(cx, cy, radius + 3, paper);
  dot(cx, cy, radius, ink);

  const shade = c.createRadialGradient(cx - 59, cy - 66, 4, cx - 43, cy - 46, 149);
  shade.addColorStop(0, '#5a5b54');
  shade.addColorStop(0.53, '#232520');
  shade.addColorStop(1, '#101210');
  dot(cx, cy, radius, shade);

  for (let i = 0; i < 37500; i++) {
    const a = random() * tau;
    const r = Math.sqrt(random());
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    const lum = (0.92 - 0.53 * x - 0.82 * y) * 0.44;
    dot(cx + x * radius, cy + y * radius, 0.22 + random() * 0.85, random() < lum * lum * 0.84 ? '#fcf9edcf' : '#0f110faa');
  }

  for (let i = 0; i < 9; i++) {
    trace(ellipse(cx, cy, 104 + i * 2.3, 104 + i * 2.25, 0.1), 2.4 + i * 0.1, 5.3 - random() * 0.48, 115, ink, 0.6);
  }

  trace(ring, 0, Math.PI, 160, paper, 3);
  trace(ring, 0, Math.PI, 160, rust, 1.55);
  dot(...ring(0.92), 5, rust);

  const back = ellipse(cx, cy, 186, 50, 0.58);
  trace(back, 0, 3.14, 160, paper, 2);
  trace(back, 0, 3.14, 160, ink, 0.85, [5, 4]);
  dot(...back(2.65), 4, ink);

  // Leader and typeset annotations
  trace((t) => [552 + t * 43, 193 - t * 62], 0, 1, 1, ink, 0.9);
  trace((t) => [595 + t * 74, 131], 0, 1, 1, ink, 0.9);
  dot(552, 193, 2.7, ink);

  c.font = 'italic 23px Georgia, serif';
  c.fillStyle = ink;
  c.fillText('r', 675, 136);
  c.font = 'italic 15px Georgia, serif';
  c.fillText('s', 685, 141);

  c.font = 'italic 22px Georgia, serif';
  c.fillStyle = rust;
  c.fillText('θ', 179, 245);

  c.fillStyle = ink;
  c.fillText('z', 415, 47);

  c.font = 'italic 24px Georgia, serif';
  c.fillText('r', 224, 532);
  c.font = 'italic 15px Georgia, serif';
  c.fillText('s', 234, 537);
  c.font = '22px Georgia, serif';
  c.fillText('=', 248, 533);
  c.font = 'italic 21px Georgia, serif';
  c.fillText('2GM', 272, 522);
  trace((a) => [270 + 52 * a, 527], 0, 1, 1, ink, 1);
  c.fillText('c²', 286, 547);
}

function drawField(canvas, id) {
  const c = canvas.getContext('2d');
  const tau = 2 * Math.PI;
  const ink = '#302f2b';
  const highlight = '#c45e37';
  const paper = '#faf9f4';

  c.scale(canvas.width / 230, canvas.height / 150);
  c.translate(115, 75);

  function line(fn, from, to, width = 0.75, color = ink, count = 105) {
    c.beginPath();
    for (let j = 0; j <= count; j++) {
      c.lineTo(...fn(from + ((to - from) * j) / count));
    }
    c.lineWidth = width;
    c.strokeStyle = color;
    c.stroke();
  }

  if (id === 0) {
    // Saddle surface (Mathematical Physics)
    const projection = (u, v) => [55 * u + 30 * v, 18 * v - 19 * u + 31 * (u * u - v * v)];
    for (let i = -10; i <= 10; i++) {
      line((x) => projection(x, i / 10), -1, 1, 0.74);
      line((x) => projection(i / 10, x), -1, 1, 0.74);
    }
  } else if (id === 1) {
    // Torus foliation (Theoretical Physics)
    c.rotate(-0.29);
    for (let i = 0; i < 46; i++) {
      const a = (tau * i) / 46;
      line((x) => [55 * Math.cos(a) + 24 * Math.cos(x + a), 37 * Math.sin(a) + 25 * Math.sin(x)], 0, tau, 0.73);
    }
  } else {
    // Lensed accretion disk (Black Hole Physics)
    c.rotate(-0.2);
    c.translate(0, -8);
    for (let i = 0; i <= 27; i++) {
      const r = 40 + 58 * (i / 27) ** 1.6;
      line(
        (a) => [
          r * Math.cos(a),
          r * 0.276 * Math.sin(a) - (21 + 18 * Math.exp(-0.07 * (r - 40))) * Math.pow(Math.min(0, Math.sin(a)), 6)
        ],
        0,
        tau,
        0.72,
        i === 3 ? highlight : ink,
        180
      );
    }
    c.fillStyle = paper;
    c.beginPath();
    c.arc(0, 0, 35, 0, tau);
    c.fill();

    for (let j = 0; j < 5; j++) {
      line((a) => [(35 - j * 1.6) * Math.cos(a), (35 - j * 1.6) * Math.sin(a)], 0.22, Math.PI - 0.22, 0.8);
    }
    for (let j = 0; j < 8; j++) {
      line((a) => [(38 + j * 5.7) * Math.cos(a), (10 + j * 1.7) * Math.sin(a)], 0, Math.PI, 0.9, highlight);
    }
  }
}
