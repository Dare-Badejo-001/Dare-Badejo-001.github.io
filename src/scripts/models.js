// Six small models for the home page. All numbers are made up for illustration.
const $ = (i) => document.getElementById(i);
const cdf = (z) => {
  const t = 1 / (1 + 0.2316419 * Math.abs(z)),
    p =
      0.3989423 *
      Math.exp((-z * z) / 2) *
      t *
      (0.3193815 +
        t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  return z > 0 ? 1 - p : p;
};
const inv = (p) => {
  let a = -4,
    b = 4;
  for (let i = 0; i < 40; i++) {
    const m = (a + b) / 2;
    cdf(m) < p ? (a = m) : (b = m);
  }
  return (a + b) / 2;
};
function draw() {
  const s = +$("u").value,
    c = +$("c").value,
    q = 100 + s * inv(c / (c + 1)),
    X = (v) => 10 + v * 2,
    H = (v) =>
      160 -
      125 *
        Math.min(1, Math.pow(10 / s, 0.55)) *
        Math.exp(-((v - 100) ** 2) / (2 * s * s));
  let d = "";
  for (let v = 0; v <= 200; v += 2)
    d += (v ? "L" : "M") + X(v) + " " + H(v).toFixed(1);
  $("curve").setAttribute("d", d);
  $("area").setAttribute("d", d + "L410 160L10 160Z");
  $("plan").setAttribute("d", `M${X(q)} 24V160`);
  $("planT").setAttribute("x", X(q));
  $("uO").textContent = "give or take " + s;
  $("cO").textContent =
    c === 1 ? "same as making one too many" : c + " times making one too many";
  const e = Math.round(q - 100);
  $("ans").innerHTML =
    `Make <b>${Math.round(q)} units</b>. ` +
    (e
      ? `The extra ${e} ${e === 1 ? "is" : "are"} protection against running short.`
      : "With both mistakes costing the same, plan for the average.");
}
$("u").oninput = $("c").oninput = draw;
draw();

const NS = "http://www.w3.org/2000/svg",
  still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const P = [
    ["Plant A", 60],
    ["Plant B", 50],
    ["Plant C", 45],
  ],
  M = [
    ["North", 35],
    ["East", 30],
    ["South", 30],
    ["West", 25],
  ],
  lv = [1, 1, 1];
const pos = [
  [60, 60],
  [60, 165],
  [60, 270],
  [280, 105],
  [280, 225],
  [490, 42],
  [490, 124],
  [490, 206],
  [490, 288],
];
const arcs = [
  [0, 3, 2],
  [0, 4, 5],
  [1, 3, 3],
  [1, 4, 3],
  [2, 3, 6],
  [2, 4, 2],
  [3, 5, 2],
  [3, 6, 3],
  [3, 7, 5],
  [3, 8, 6],
  [4, 5, 6],
  [4, 6, 4],
  [4, 7, 2],
  [4, 8, 2],
];
function solve() {
  const E = [],
    add = (a, b, c, w) => {
      E.push([a, b, c, w], [b, a, 0, -w]);
    };
  P.forEach((p, i) => add(9, i, p[1] * lv[i], 0));
  arcs.forEach(([a, b, w]) => add(a, b, 999, w));
  M.forEach((m, i) => add(5 + i, 10, m[1], 0));
  let tot = 0,
    cost = 0;
  for (;;) {
    const d = Array(11).fill(1e9),
      pr = [];
    d[9] = 0;
    for (let k = 0; k < 11; k++)
      E.forEach((e, i) => {
        if (e[2] > 1e-9 && d[e[0]] + e[3] < d[e[1]]) {
          d[e[1]] = d[e[0]] + e[3];
          pr[e[1]] = i;
        }
      });
    if (d[10] > 1e8) break;
    let f = 1e9;
    for (let v = 10; v !== 9; v = E[pr[v]][0]) f = Math.min(f, E[pr[v]][2]);
    for (let v = 10; v !== 9; v = E[pr[v]][0]) {
      E[pr[v]][2] -= f;
      E[pr[v] ^ 1][2] += f;
    }
    tot += f;
    cost += f * d[10];
  }
  return {
    tot,
    cost,
    fl: arcs.map((_, i) => E[2 * (3 + i) + 1][2]),
    got: M.map((_, i) => E[2 * (17 + i) + 1][2]),
  };
}
let base;
function net() {
  const R = solve();
  base ??= R.cost;
  $("netE").innerHTML = arcs
    .map(([a, b], i) => {
      const [x, y] = pos[a],
        [u, v] = pos[b],
        p = `M${x} ${y}C${(x + u) / 2} ${y} ${(x + u) / 2} ${v} ${u} ${v}`,
        f = R.fl[i];
      return (
        `<path d="${p}" fill="none" stroke="#1D5FB8" stroke-opacity=".16" stroke-width="1.5"/>` +
        (f > 0.5
          ? `<path d="${p}" fill="none" stroke="#0F9D78" stroke-opacity=".35" stroke-width="${3 + f / 4}"/><path class="flow" d="${p}" stroke-width="3"/>`
          : "")
      );
    })
    .join("");
  $("netN").innerHTML = pos
    .map(([x, y], i) => {
      if (i < 3)
        return `<rect x="${x - 19}" y="${y - 19}" width="38" height="38" rx="9" fill="${["#8795A3", "#C0620A", "#1D5FB8"][lv[i] * 2]}"/><text x="${x}" y="${y + 36}" text-anchor="middle">${P[i][0]}</text>`;
      if (i < 5)
        return `<circle cx="${x}" cy="${y}" r="17" fill="#fff" stroke="#1D5FB8" stroke-width="4"/><text x="${x}" y="${y + 36}" text-anchor="middle">Hub ${i - 2}</text>`;
      const k = i - 5,
        q = R.got[k] / M[k][1];
      return `<circle cx="${x}" cy="${y}" r="17" fill="${q > 0.99 ? "#0F9D78" : "#fff"}" stroke="${q > 0.99 ? "#0F9D78" : "#B3431E"}" stroke-width="4"/><text x="${x}" y="${y + 33}" text-anchor="middle">${M[k][0]} ${Math.round(q * 100)}%</text>`;
    })
    .join("");
  $("plants").innerHTML = "";
  P.forEach((p, i) => {
    const b = document.createElement("button");
    b.textContent = p[0] + ": " + { 1: "full", 0.5: "half", 0: "shut" }[lv[i]];
    b.onclick = () => {
      lv[i] = lv[i] === 1 ? 0.5 : lv[i] === 0.5 ? 0 : 1;
      net();
      $("plants").children[i].focus();
    };
    $("plants").append(b);
  });
  const sv = Math.round(R.tot / 1.2),
    u = Math.round((R.cost / R.tot / (base / 120)) * 100 - 100);
  $("netO").textContent = lv.every((x) => x === 1)
    ? "All plants running. Every market is fully supplied."
    : R.tot
      ? `${sv}% of demand is met. Shipping each unit costs ${u === 0 ? "the same as" : Math.abs(u) + "% " + (u > 0 ? "more" : "less") + " than"} before.`
      : "No plant is running, so nothing ships.";
}
net();
const J = [
    [8, 2, 2],
    [6, 7, 2],
    [6, 7, 2],
    [2, 8, 8],
    [7, 4, 7],
  ],
  col = ["#1D5FB8", "#0B7F61", "#B0570A", "#B0447E", "#4B6478"];
const plan = (o) => {
  const t = [0, 0, 0],
    S = [];
  o.forEach((j) => {
    let e = 0;
    J[j].forEach((d, m) => {
      const a = Math.max(t[m], e);
      S.push([j, m, a, d]);
      e = t[m] = a + d;
    });
  });
  return { S, end: t[2] };
};
const perm = (a) =>
  a.length < 2
    ? [a]
    : a.flatMap((x, i) =>
        perm([...a.slice(0, i), ...a.slice(i + 1)]).map((r) => [x, ...r]),
      );
const asIs = plan([0, 1, 2, 3, 4]),
  best = perm([0, 1, 2, 3, 4])
    .map(plan)
    .reduce((a, b) => (b.end < a.end ? b : a)),
  K = (460 - 84) / asIs.end,
  G = $("gantt");
G.insertAdjacentHTML(
  "beforeend",
  [0, 1, 2]
    .map(
      (m) =>
        `<text x="0" y="${44 + m * 52}">Machine ${m + 1}</text><path d="M78 ${64 + m * 52}H456" stroke="#3A5068" stroke-opacity=".25"/>`,
    )
    .join("") +
    asIs.S.map(
      ([j, m, , d]) =>
        `<g class="job" data-k="${j}${m}"><rect y="${20 + m * 52}" width="${d * K - 2}" height="38" rx="7" fill="${col[j]}"/><text x="${(d * K) / 2 - 1}" y="${44 + m * 52}" text-anchor="middle">${"ABCDE"[j]}</text></g>`,
    ).join("") +
    '<path id="endL" stroke="#B3431E" stroke-width="2.5"/>',
);
function gantt(b) {
  const p = b ? best : asIs;
  p.S.forEach(
    ([j, m, a]) =>
      (G.querySelector(`[data-k="${j}${m}"]`).style.transform =
        `translateX(${78 + a * K}px)`),
  );
  $("endL").setAttribute("d", `M${78 + p.end * K} 10V178`);
  $("s0").setAttribute("aria-pressed", !b);
  $("s1").setAttribute("aria-pressed", b);
  $("gO").textContent = b
    ? `Finished in ${best.end} hours, ${asIs.end - best.end} sooner, with the same machines and orders.`
    : `Finished in ${asIs.end} hours.`;
}
$("s0").onclick = () => gantt(false);
$("s1").onclick = () => gantt(true);
gantt(false);
const cv = $("hill"),
  cx = cv.getContext("2d"),
  W = 640,
  H = 360,
  f = (x, y) =>
    1 +
    0.35 * ((x - 0.5) ** 2 + (y - 0.5) ** 2) -
    0.85 * Math.exp(-((x - 0.72) ** 2 / 0.045 + (y - 0.36) ** 2 / 0.07)) -
    0.55 * Math.exp(-((x - 0.24) ** 2 / 0.03 + (y - 0.66) ** 2 / 0.06));
const img = cx.createImageData(W, H),
  mix = (a, b, t) => a + (b - a) * t;
for (let j = 0; j < H; j++)
  for (let i = 0; i < W; i++) {
    const v = Math.max(0, Math.min(1, (f(i / W, j / H) - 0.17) / 1)),
      l = v * 15,
      edge = l % 1 < 0.07,
      t = Math.floor(l) / 15,
      k = 4 * (j * W + i),
      c =
        t < 0.5
          ? [mix(11, 28, t * 2), mix(52, 130, t * 2), mix(96, 138, t * 2)]
          : [
              mix(28, 226, t * 2 - 1),
              mix(130, 240, t * 2 - 1),
              mix(138, 240, t * 2 - 1),
            ];
    for (let z = 0; z < 3; z++)
      img.data[k + z] = edge ? mix(c[z], 255, 0.45) : c[z];
    img.data[k + 3] = 255;
  }
let run = 0;
function descend(x, y) {
  const id = ++run,
    pts = [[x, y]];
  for (let k = 0; k < 900; k++) {
    const h = 0.001,
      gx = (f(x + h, y) - f(x - h, y)) / (2 * h),
      gy = (f(x, y + h) - f(x, y - h)) / (2 * h);
    x = Math.max(0, Math.min(1, x - 0.004 * gx));
    y = Math.max(0, Math.min(1, y - 0.004 * gy));
    pts.push([x, y]);
  }
  const good = x > 0.5,
    step = (n) => {
      if (id !== run) return;
      n = Math.min(n, pts.length - 1);
      cx.putImageData(img, 0, 0);
      cx.lineWidth = 5;
      cx.lineJoin = "round";
      cx.strokeStyle = "#FFB938";
      cx.beginPath();
      pts
        .slice(0, n + 1)
        .forEach(([a, b], i) =>
          i ? cx.lineTo(a * W, b * H) : cx.moveTo(a * W, b * H),
        );
      cx.stroke();
      const dot = ([a, b], r, c) => {
        cx.beginPath();
        cx.arc(a * W, b * H, r, 0, 7);
        cx.fillStyle = c;
        cx.fill();
        cx.lineWidth = 3;
        cx.strokeStyle = "#0B2239";
        cx.stroke();
      };
      dot(pts[0], 7, "#fff");
      dot(pts[n], 11, "#FFB938");
      if (n < pts.length - 1) requestAnimationFrame(() => step(n + 9));
      else
        $("hO").textContent = good
          ? "Found the best valley."
          : "Stuck in the lesser valley. A single search is not enough, so good solvers try many starts.";
    };
  $("hO").textContent = "Searching…";
  step(still ? 1e9 : 0);
}
cv.onclick = (e) => {
  const b = cv.getBoundingClientRect();
  descend((e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height);
};
const SC = ["#1D5FB8", "#0F9D78", "#C0620A", "#B0447E"],
  SN = ["Materials", "Making", "Transport", "End of life"],
  LD = {
    Climate: [
      [34, 22, 8, 16],
      [20, 30, 9, 6],
      [26, 14, 24, 9],
    ],
    Water: [
      [12, 16, 3, 5],
      [38, 24, 3, 7],
      [24, 13, 4, 6],
    ],
    Cost: [
      [18, 20, 6, 8],
      [27, 26, 7, 5],
      [17, 12, 13, 4],
    ],
  };
$("lkey").innerHTML = SN.map(
  (n, i) => `<span><i style="background:${SC[i]}"></i>${n}</span>`,
).join("");
$("lca").insertAdjacentHTML(
  "beforeend",
  '<path d="M80 6V176" stroke="#3A5068" stroke-opacity=".5"/>' +
    [0, 1, 2]
      .map(
        (o) =>
          `<text x="0" y="${38 + o * 60}">Option ${"ABC"[o]}</text>` +
          SN.map(
            (n, k) =>
              `<rect data-r="${o}${k}" y="${16 + o * 60}" height="36" rx="4" fill="${SC[k]}"><title></title></rect>`,
          ).join("") +
          `<text data-t="${o}" y="${38 + o * 60}"></text>`,
      )
      .join(""),
);
function lca(m) {
  const D = LD[m],
    T = D.map((a) => a.reduce((x, y) => x + y)),
    w = T.indexOf(Math.min(...T));
  D.forEach((a, o) => {
    let x = 82;
    a.forEach((v, k) => {
      const e = $("lca").querySelector(`[data-r="${o}${k}"]`);
      e.setAttribute("x", x);
      e.setAttribute("width", v * 4 - 2);
      e.style.x = x + "px";
      e.style.width = v * 4 - 2 + "px";
      e.firstChild.textContent = `Option ${"ABC"[o]}, ${SN[k].toLowerCase()}: ${v}`;
      x += v * 4;
    });
    const t = $("lca").querySelector(`[data-t="${o}"]`);
    t.setAttribute("x", x + 8);
    t.textContent = T[o];
    t.style.fontWeight = o === w ? 700 : 500;
  });
  $("lbtn").innerHTML = "";
  Object.keys(LD).forEach((k) => {
    const b = document.createElement("button");
    b.textContent = k;
    b.setAttribute("aria-pressed", k === m);
    b.onclick = () => {
      lca(k);
      [...$("lbtn").children].find((z) => z.textContent === k).focus();
    };
    $("lbtn").append(b);
  });
  $("lO").textContent =
    `Option ${"ABC"[w]} is best on ${m.toLowerCase()}. No option wins on everything, so the choice depends on what matters most.`;
}
lca("Climate");
function loop() {
  const c = +$("cr").value / 100,
    y = +$("ry").value / 100,
    A = [1, 1, c, c * y],
    W = (v) => 2 + v * 17,
    pt = [
      [95, 52],
      [365, 52],
      [365, 162],
      [95, 162],
    ],
    nm = ["Make", "Use", "Collect", "Recycle"],
    sg = ["M95 52H365", "M365 52V162", "M365 162H95", "M95 162V52"],
    fl = [1, c, c, c * y];
  $("loop").lastElementChild.tagName === "g" &&
    $("loop").lastElementChild.remove();
  $("loop").insertAdjacentHTML(
    "beforeend",
    "<g>" +
      sg
        .map(
          (d, i) =>
            `<path d="${d}" stroke="#0F9D78" stroke-opacity=".45" stroke-width="${W(fl[i])}" fill="none"/><path class="drop" d="${d}" stroke="#0A6B52" stroke-width="2.5" stroke-dasharray="4 22" stroke-linecap="round" fill="none"/>`,
        )
        .join("") +
      `<path d="M365 52H448" stroke="#C0620A" stroke-opacity=".7" stroke-width="${W(1 - c)}"/><path d="M95 162H14" stroke="#C0620A" stroke-opacity=".7" stroke-width="${W(c - c * y)}"/><path d="M14 52H95" stroke="#1D5FB8" stroke-opacity=".7" stroke-width="${W(1 - c * y)}"/>` +
      pt
        .map(
          ([x, z], i) =>
            `<circle cx="${x}" cy="${z}" r="19" fill="#fff" stroke="#0B2239" stroke-width="3"/><text x="${x + (i % 3 ? -28 : 28)}" y="${z + (i < 2 ? 28 : -18)}" text-anchor="${i % 3 ? "end" : "start"}">${nm[i]}</text>`,
        )
        .join("") +
      `<text x="12" y="28">New plastic</text><text x="452" y="28" text-anchor="end">Lost</text><text x="12" y="194">Lost</text></g>`,
  );
  $("crO").textContent = Math.round(c * 100) + "%";
  $("ryO").textContent = Math.round(y * 100) + "%";
  $("cO2").textContent =
    `Each piece is used ${(1 / (1 - c * y)).toFixed(1)} times on average, and ${Math.round((1 - c * y) * 100)}% of production still needs new plastic.`;
}
$("cr").oninput = $("ry").oninput = loop;
loop();
const starts = [
  [0.08, 0.2],
  [0.95, 0.9],
  [0.4, 0.95],
  [0.45, 0.08],
  [0.06, 0.92],
];
let sI = 0;
$("go").onclick = () => {
  descend(...starts[sI++ % 5]);
};
$("go").click();
