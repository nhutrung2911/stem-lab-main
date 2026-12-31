"use client";

import { useCallback, useState } from "react";
import { SimulationShell, ParamSlider, SafetyBanner } from "@/components/simulations/common";
import Scene3D from "./Scene3D";

const ACTIVITIES = [
  { id: "bang-nhau", title: "Tam giác bằng nhau", description: "Dựng hai tam giác từ cùng dữ kiện rồi đặt chồng lên nhau." },
  { id: "dong-quy", title: "Bốn đường đồng quy", description: "Kéo đỉnh A, B, C và bật từng tâm G, I, O, H." },
];
const CASES = {
  ccc: { name: "c.c.c", fields: { a: "BC (cm)", b: "CA (cm)", c: "AB (cm)" } },
  cgc: { name: "c.g.c", fields: { c: "AB (cm)", goc: "Góc B (°)", a: "BC (cm)" } },
  gcg: { name: "g.c.g", fields: { goc: "Góc B (°)", a: "BC (cm)", gocC: "Góc C (°)" } },
};
const CENTERS = {
  G: { name: "Trọng tâm (3 trung tuyến)", color: "#dc2626" },
  I: { name: "Tâm nội tiếp (3 phân giác)", color: "#16a34a" },
  O: { name: "Tâm ngoại tiếp (3 trung trực)", color: "#7c3aed" },
  H: { name: "Trực tâm (3 đường cao)", color: "#ea580c" },
};
const PRESETS = {
  "Nhọn": { A: [-0.5, 2.4], B: [-3, -1.8], C: [3, -1.8] },
  "Vuông": { A: [-2.5, 2], B: [-2.5, -1.8], C: [3, -1.8] },
  "Tù": { A: [-2.5, 0.6], B: [-1, -1.6], C: [3.2, -1.6] },
  "Đều": { A: [0, 2.4], B: [-2.771, -2.4], C: [2.771, -2.4] },
};
const VIEW = { target: [0, 0, 0], direction: [0, 0, 1], size: [13, 9] };
const rad = (d) => (d * Math.PI) / 180;

// Trả về [B, C, A] hoặc null nếu không dựng được
function solve(kind, { a, b, c, goc, gocC }) {
  if (kind === "ccc") {
    if (a + b <= c || a + c <= b || b + c <= a) return null;
    const x = (c * c + a * a - b * b) / (2 * a);
    return [[0, 0], [a, 0], [x, Math.sqrt(c * c - x * x)]];
  }
  if (kind === "cgc") return [[0, 0], [a, 0], [c * Math.cos(rad(goc)), c * Math.sin(rad(goc))]];
  if (goc + gocC >= 180) return null;
  const ab = (a * Math.sin(rad(gocC))) / Math.sin(rad(goc + gocC));
  return [[0, 0], [a, 0], [ab * Math.cos(rad(goc)), ab * Math.sin(rad(goc))]];
}

function centers({ A, B, C }) {
  const len = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  const [a, b, c] = [len(B, C), len(C, A), len(A, B)];
  const d = 2 * (A[0] * (B[1] - C[1]) + B[0] * (C[1] - A[1]) + C[0] * (A[1] - B[1]));
  if (Math.abs(d) < 0.5) return null; // ba điểm gần thẳng hàng
  const sq = (p) => p[0] * p[0] + p[1] * p[1];
  const O = [
    (sq(A) * (B[1] - C[1]) + sq(B) * (C[1] - A[1]) + sq(C) * (A[1] - B[1])) / d,
    (sq(A) * (C[0] - B[0]) + sq(B) * (A[0] - C[0]) + sq(C) * (B[0] - A[0])) / d,
  ];
  const mix = (wa, wb, wc) => [0, 1].map((i) => (wa * A[i] + wb * B[i] + wc * C[i]) / (wa + wb + wc));
  return { G: mix(1, 1, 1), I: mix(a, b, c), O, H: [0, 1].map((i) => A[i] + B[i] + C[i] - 2 * O[i]) };
}

const v = (p, z = 0) => [p[0], p[1], z];

function triangle(THREE, kit, points, color, z) {
  const group = new THREE.Group();
  const shape = new THREE.Shape(points.map((p) => new THREE.Vector2(...p)));
  group.add(kit.mesh(new THREE.ShapeGeometry(shape), color, [0, 0, z], 0.55));
  points.forEach((p, i) => group.add(kit.rod(v(p, z), v(points[(i + 1) % 3], z), color, 0.05)));
  return group;
}

function buildCongruent(THREE, kit, points, overlay) {
  const root = new THREE.Group();
  if (!points) return root;
  const cx = points.reduce((s, p) => s + p[0], 0) / 3;
  const cy = points.reduce((s, p) => s + p[1], 0) / 3;
  const scale = Math.min(1, 5 / Math.max(...points.flat().map(Math.abs)));
  const centered = points.map(([x, y]) => [(x - cx) * scale, (y - cy) * scale]);
  [["#2563eb", -3.3, ["B", "C", "A"], 0], ["#f97316", 3.3, ["E", "F", "D"], 0.25]].forEach(([color, x, names, z], k) => {
    const group = triangle(THREE, kit, centered, color, z);
    centered.forEach((p, i) => group.add(kit.label(names[i], v([p[0] * 1.2, p[1] * 1.2], z + 0.1), color, 0.45)));
    group.position.x = x * (1 - overlay);
    if (k) group.rotation.z = (1 - overlay) * 2.2; // tam giác thứ hai bắt đầu ở tư thế xoay
    root.add(group);
  });
  return root;
}

function buildCenters(THREE, kit, tri, shown) {
  const root = new THREE.Group();
  const names = ["A", "B", "C"];
  const points = names.map((n) => tri[n]);
  root.add(triangle(THREE, kit, points, "#60a5fa", -0.05));
  names.forEach((n) => {
    const handle = kit.mesh(new THREE.SphereGeometry(0.22, 20, 16), "#1e293b", v(tri[n]));
    handle.name = n;
    root.add(handle, kit.label(n, v([tri[n][0], tri[n][1] + 0.55], 0.2)));
  });
  const all = centers(tri);
  if (!all) return root;
  Object.entries(CENTERS).forEach(([key, { color }], index) => {
    if (!shown[key]) return;
    const P = all[key];
    points.forEach((vertex, i) => {
      const q = points[(i + 1) % 3];
      const r = points[(i + 2) % 3];
      const u = [r[0] - q[0], r[1] - q[1]];
      const L = Math.hypot(...u);
      let foot;
      if (key === "G" || key === "O") foot = [(q[0] + r[0]) / 2, (q[1] + r[1]) / 2];
      else {
        // phân giác chia cạnh đối theo tỉ số hai cạnh kề; đường cao là hình chiếu vuông góc
        const t =
          key === "I"
            ? Math.hypot(vertex[0] - q[0], vertex[1] - q[1]) /
              (Math.hypot(vertex[0] - q[0], vertex[1] - q[1]) + Math.hypot(vertex[0] - r[0], vertex[1] - r[1]))
            : ((vertex[0] - q[0]) * u[0] + (vertex[1] - q[1]) * u[1]) / (L * L);
        foot = [q[0] + u[0] * t, q[1] + u[1] * t];
      }
      const from = key === "O" ? foot : vertex;
      const to = key === "O" ? P : foot;
      const z = 0.05 + index * 0.03;
      root.add(kit.rod(v(from, z), v(to, z), color, 0.02));
      if (key === "H") root.add(kit.dashed(v(vertex, z), v(P, z), color), kit.dashed(v(q, z), v(foot, z), color));
    });
    root.add(kit.mesh(new THREE.SphereGeometry(0.15, 16, 12), color, v(P, 0.25)));
    root.add(kit.label(key, v([P[0] + (index % 2 ? 0.45 : -0.45), P[1] + (index < 2 ? 0.35 : -0.35)], 0.3), color, 0.4));
  });
  return root;
}

export default function Toan7TamGiacSim({ experiment, backHref }) {
  const [activity, setActivity] = useState("bang-nhau");
  const [kind, setKind] = useState("ccc");
  const [data, setData] = useState({ a: 6, b: 5, c: 4, goc: 60, gocC: 50 });
  const [overlay, setOverlay] = useState(0);
  const [tri, setTri] = useState(PRESETS["Nhọn"]);
  const [shown, setShown] = useState({ G: true, I: false, O: false, H: false });
  const isCongruent = activity === "bang-nhau";

  const build = useCallback(
    (THREE, kit) =>
      isCongruent ? buildCongruent(THREE, kit, solve(kind, data), overlay / 100) : buildCenters(THREE, kit, tri, shown),
    [isCongruent, kind, data, overlay, tri, shown],
  );
  const clamp = (n) => Math.min(4, Math.max(-4, Math.round(n * 10) / 10));
  const drag = isCongruent
    ? undefined
    : { name: ["A", "B", "C"], onDrag: (p, name) => setTri((old) => ({ ...old, [name]: [clamp(p.x), clamp(p.y)] })) };
  const solvable = solve(kind, data);

  return (
    <SimulationShell
      title={experiment.title}
      subtitle={experiment.description}
      badge="Toán 7"
      backHref={backHref}
      activities={ACTIVITIES}
      activeActivityId={activity}
      onActivityChange={setActivity}
      onReset={() => {
        setOverlay(0);
        setTri(PRESETS["Nhọn"]);
        setShown({ G: true, I: false, O: false, H: false });
      }}
      controls={
        isCongruent ? (
          <>
            <div className="flex gap-2">
              {Object.entries(CASES).map(([id, { name }]) => (
                <button key={id} type="button" aria-pressed={kind === id} onClick={() => { setKind(id); setOverlay(0); }} className={`flex-1 cursor-pointer rounded-lg border px-2 py-1.5 text-xs font-bold ${kind === id ? "border-primary bg-primary text-white" : "border-border bg-surface"}`}>
                  {name}
                </button>
              ))}
            </div>
            {Object.entries(CASES[kind].fields).map(([key, label]) => {
              const angle = key.startsWith("goc");
              return (
                <ParamSlider key={key} label={label} value={data[key]} min={angle ? 20 : 2} max={angle ? 120 : 8} step={angle ? 5 : 0.5} onChange={(x) => setData((old) => ({ ...old, [key]: x }))} />
              );
            })}
            <ParamSlider label="Đặt chồng lên nhau" value={overlay} min={0} max={100} step={5} unit="%" onChange={setOverlay} />
          </>
        ) : (
          <>
            <div className="flex gap-2">
              {Object.keys(PRESETS).map((name) => (
                <button key={name} type="button" onClick={() => setTri(PRESETS[name])} className="flex-1 cursor-pointer rounded-lg border border-border bg-surface px-2 py-1.5 text-xs font-bold">
                  {name}
                </button>
              ))}
            </div>
            {Object.entries(CENTERS).map(([key, { name, color }]) => (
              <label key={key} className="flex items-center gap-2 text-xs font-semibold" style={{ color }}>
                <input type="checkbox" checked={shown[key]} onChange={(e) => setShown((old) => ({ ...old, [key]: e.target.checked }))} />
                {key}: {name}
              </label>
            ))}
          </>
        )
      }
      bottomPanel={
        <SafetyBanner variant="info">
          {isCongruent
            ? solvable
              ? `Hai tam giác ABC và DEF có cùng dữ kiện ${CASES[kind].name} nên chồng khít lên nhau: △ABC = △DEF.`
              : "Không dựng được tam giác với dữ kiện này."
            : centers(tri)
              ? "G, I, O, H nói chung là 4 điểm phân biệt; chúng chỉ trùng nhau khi tam giác đều. Kéo các đỉnh màu đen để thử."
              : "Ba điểm gần thẳng hàng, không tạo thành tam giác."}
        </SafetyBanner>
      }
    >
      <Scene3D build={build} view={VIEW} drag={drag} label="Mô hình 3D tam giác" />
    </SimulationShell>
  );
}
