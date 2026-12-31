"use client";

import { useCallback, useState } from "react";
import {
  MeasurementTable,
  MetricCard,
  MetricGrid,
  ParamSlider,
  SafetyBanner,
  SimulationShell,
} from "@/components/simulations/common";
import Scene3D from "./Scene3D";

const CASES = {
  ccc: { name: "c.c.c", fields: { a: "BC (cm)", b: "CA (cm)", c: "AB (cm)" } },
  cgc: { name: "c.g.c", fields: { c: "AB (cm)", goc: "Góc B (°)", a: "BC (cm)" } },
  gcg: {
    name: "g.c.g",
    fields: { goc: "Góc B (°)", a: "BC (cm)", gocC: "Góc C (°)" },
  },
};
const CENTERS = {
  G: { name: "Trọng tâm (3 trung tuyến)", color: "#dc2626" },
  I: { name: "Tâm nội tiếp (3 phân giác)", color: "#16a34a" },
  O: { name: "Tâm ngoại tiếp (3 trung trực)", color: "#7c3aed" },
  H: { name: "Trực tâm (3 đường cao)", color: "#ea580c" },
};
const PRESETS = {
  Nhọn: { A: [-0.5, 2.4], B: [-3, -1.8], C: [3, -1.8] },
  Vuông: { A: [-2.5, 2], B: [-2.5, -1.8], C: [3, -1.8] },
  Tù: { A: [-2.5, 0.6], B: [-1, -1.6], C: [3.2, -1.6] },
  Đều: { A: [0, 2.4], B: [-2.771, -2.4], C: [2.771, -2.4] },
};
const VIEW = { target: [0, 0, 0], direction: [0, 0, 1], size: [13, 9] };
const rad = (d) => (d * Math.PI) / 180;

function solve(kind, { a, b, c, goc, gocC }) {
  if (kind === "ccc") {
    if (a + b <= c || a + c <= b || b + c <= a) return null;
    const x = (c * c + a * a - b * b) / (2 * a);
    return [
      [0, 0],
      [a, 0],
      [x, Math.sqrt(c * c - x * x)],
    ];
  }
  if (kind === "cgc") {
    return [
      [0, 0],
      [a, 0],
      [c * Math.cos(rad(goc)), c * Math.sin(rad(goc))],
    ];
  }
  if (goc + gocC >= 180) return null;
  const ab = (a * Math.sin(rad(gocC))) / Math.sin(rad(goc + gocC));
  return [
    [0, 0],
    [a, 0],
    [ab * Math.cos(rad(goc)), ab * Math.sin(rad(goc))],
  ];
}

function centers({ A, B, C }) {
  const len = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  const [a, b, c] = [len(B, C), len(C, A), len(A, B)];
  const d =
    2 * (A[0] * (B[1] - C[1]) + B[0] * (C[1] - A[1]) + C[0] * (A[1] - B[1]));
  if (Math.abs(d) < 0.5) return null;
  const sq = (p) => p[0] * p[0] + p[1] * p[1];
  const O = [
    (sq(A) * (B[1] - C[1]) + sq(B) * (C[1] - A[1]) + sq(C) * (A[1] - B[1])) / d,
    (sq(A) * (C[0] - B[0]) + sq(B) * (A[0] - C[0]) + sq(C) * (B[0] - A[0])) / d,
  ];
  const mix = (wa, wb, wc) =>
    [0, 1].map((i) => (wa * A[i] + wb * B[i] + wc * C[i]) / (wa + wb + wc));
  return {
    G: mix(1, 1, 1),
    I: mix(a, b, c),
    O,
    H: [0, 1].map((i) => A[i] + B[i] + C[i] - 2 * O[i]),
  };
}

const v = (p, z = 0) => [p[0], p[1], z];

function triangle(THREE, kit, points, color, z) {
  const group = new THREE.Group();
  const shape = new THREE.Shape(points.map((p) => new THREE.Vector2(...p)));
  group.add(kit.mesh(new THREE.ShapeGeometry(shape), color, [0, 0, z], 0.55));
  points.forEach((p, i) =>
    group.add(kit.rod(v(p, z), v(points[(i + 1) % 3], z), color, 0.05))
  );
  return group;
}

function buildCongruent(THREE, kit, points, overlay) {
  const root = new THREE.Group();
  if (!points) return root;
  const cx = points.reduce((s, p) => s + p[0], 0) / 3;
  const cy = points.reduce((s, p) => s + p[1], 0) / 3;
  const scale = Math.min(1, 5 / Math.max(...points.flat().map(Math.abs)));
  const centered = points.map(([x, y]) => [(x - cx) * scale, (y - cy) * scale]);
  [
    ["#2563eb", -3.3, ["B", "C", "A"], 0],
    ["#f97316", 3.3, ["E", "F", "D"], 0.25],
  ].forEach(([color, x, names, z], k) => {
    const group = triangle(THREE, kit, centered, color, z);
    centered.forEach((p, i) =>
      group.add(
        kit.label(names[i], v([p[0] * 1.2, p[1] * 1.2], z + 0.1), color, 0.45)
      )
    );
    group.position.x = x * (1 - overlay);
    if (k) group.rotation.z = (1 - overlay) * 2.2;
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
    const handle = kit.mesh(
      new THREE.SphereGeometry(0.22, 20, 16),
      "#1e293b",
      v(tri[n])
    );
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
      if (key === "G" || key === "O") {
        foot = [(q[0] + r[0]) / 2, (q[1] + r[1]) / 2];
      } else {
        const t =
          key === "I"
            ? Math.hypot(vertex[0] - q[0], vertex[1] - q[1]) /
              (Math.hypot(vertex[0] - q[0], vertex[1] - q[1]) +
                Math.hypot(vertex[0] - r[0], vertex[1] - r[1]))
            : ((vertex[0] - q[0]) * u[0] + (vertex[1] - q[1]) * u[1]) / (L * L);
        foot = [q[0] + u[0] * t, q[1] + u[1] * t];
      }
      const from = key === "O" ? foot : vertex;
      const to = key === "O" ? P : foot;
      const z = 0.05 + index * 0.03;
      root.add(kit.rod(v(from, z), v(to, z), color, 0.02));
      if (key === "H") {
        root.add(
          kit.dashed(v(vertex, z), v(P, z), color),
          kit.dashed(v(q, z), v(foot, z), color)
        );
      }
    });
    root.add(kit.mesh(new THREE.SphereGeometry(0.15, 16, 12), color, v(P, 0.25)));
    root.add(
      kit.label(
        key,
        v(
          [P[0] + (index % 2 ? 0.45 : -0.45), P[1] + (index < 2 ? 0.35 : -0.35)],
          0.3
        ),
        color,
        0.4
      )
    );
  });
  return root;
}

export default function Toan7TamGiacSim({ experiment, backHref }) {
  const firstActId = experiment.activities?.[0]?.id || "tam-giac-bang-nhau";
  const [activityId, setActivityId] = useState(firstActId);
  const [kind, setKind] = useState("ccc");
  const [data, setData] = useState({ a: 6, b: 5, c: 4, goc: 60, gocC: 50 });
  const [overlay, setOverlay] = useState(0);
  const [tri, setTri] = useState(PRESETS["Nhọn"]);
  const [presetName, setPresetName] = useState("Nhọn");
  const [shown, setShown] = useState({ G: true, I: false, O: false, H: false });
  const [rows, setRows] = useState([]);

  const isCongruent = activityId === firstActId;
  const build = useCallback(
    (THREE, kit) =>
      isCongruent
        ? buildCongruent(THREE, kit, solve(kind, data), overlay / 100)
        : buildCenters(THREE, kit, tri, shown),
    [isCongruent, kind, data, overlay, tri, shown]
  );

  const clamp = (n) => Math.min(4, Math.max(-4, Math.round(n * 10) / 10));
  const drag = isCongruent
    ? undefined
    : {
        name: ["A", "B", "C"],
        onDrag: (p, name) => {
          setPresetName("Tùy chỉnh");
          setTri((old) => ({ ...old, [name]: [clamp(p.x), clamp(p.y)] }));
        },
      };

  const solvable = solve(kind, data);
  const activeCenters = Object.keys(shown).filter((k) => shown[k]);
  const allCenters = centers(tri);

  const handleRecord = () => {
    if (isCongruent) {
      setRows((prev) => [
        {
          id: Date.now(),
          mode: `Tam giác bằng nhau (${CASES[kind].name})`,
          detail: solvable ? `Chồng khít ${overlay}%` : "Không dựng được",
          conclusion: solvable ? "△ABC = △DEF" : "Vi phạm điều kiện dựng tam giác",
        },
        ...prev,
      ]);
    } else {
      setRows((prev) => [
        {
          id: Date.now(),
          mode: `Bốn tâm (Tam giác ${presetName})`,
          detail: `Đang bật: ${activeCenters.join(", ") || "Không"}`,
          conclusion:
            presetName === "Đều"
              ? "G, I, O, H trùng nhau tại 1 điểm"
              : "Các tâm nói chung phân biệt",
        },
        ...prev,
      ]);
    }
  };

  return (
    <SimulationShell
      title={experiment.title}
      subtitle="Phòng thí nghiệm Hình học động 3D: kiểm chứng các trường hợp bằng nhau của tam giác và kéo thả đỉnh A, B, C để phân biệt 4 tâm đồng quy G, I, O, H."
      badge="Toán 7 • Hình học 3D"
      backHref={backHref}
      activities={experiment.activities}
      activeActivityId={activityId}
      onActivityChange={setActivityId}
      onRecord={handleRecord}
      onReset={() => {
        setOverlay(0);
        setTri(PRESETS["Nhọn"]);
        setPresetName("Nhọn");
        setShown({ G: true, I: false, O: false, H: false });
      }}
      controls={
        isCongruent ? (
          <>
            <div>
              <label className="block text-xs font-bold text-text-primary">
                Trường hợp bằng nhau
              </label>
              <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                {Object.entries(CASES).map(([id, { name }]) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={kind === id}
                    onClick={() => {
                      setKind(id);
                      setOverlay(0);
                    }}
                    className={`cursor-pointer rounded-xl border py-2 text-xs font-bold ${
                      kind === id
                        ? "border-primary bg-primary text-white"
                        : "border-border bg-background text-text-secondary"
                    }`}
                  >
                    {name}
                  </button>
                ))}
              </div>
            </div>
            {Object.entries(CASES[kind].fields).map(([key, label]) => {
              const angle = key.startsWith("goc");
              return (
                <ParamSlider
                  key={key}
                  label={label}
                  value={data[key]}
                  min={angle ? 20 : 2}
                  max={angle ? 120 : 8}
                  step={angle ? 5 : 0.5}
                  onChange={(x) => setData((old) => ({ ...old, [key]: x }))}
                />
              );
            })}
            <ParamSlider
              label="Di chuyển chồng khít hai tam giác"
              value={overlay}
              min={0}
              max={100}
              step={5}
              unit="%"
              onChange={setOverlay}
            />
          </>
        ) : (
          <>
            <div>
              <label className="block text-xs font-bold text-text-primary">
                Mẫu tam giác nhanh (hoặc kéo đỉnh A, B, C)
              </label>
              <div className="mt-1.5 grid grid-cols-4 gap-1.5">
                {Object.keys(PRESETS).map((name) => (
                  <button
                    key={name}
                    type="button"
                    onClick={() => {
                      setTri(PRESETS[name]);
                      setPresetName(name);
                    }}
                    className={`cursor-pointer rounded-xl border py-1.5 text-xs font-bold ${
                      presetName === name
                        ? "border-primary bg-primary text-white"
                        : "border-border bg-background text-text-secondary"
                    }`}
                  >
                    {name}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-1.5">
              {Object.entries(CENTERS).map(([key, { name, color }]) => (
                <label
                  key={key}
                  className="flex cursor-pointer items-center gap-2 rounded-xl border border-border bg-background px-3 py-2 text-xs font-semibold"
                  style={{ color }}
                >
                  <input
                    type="checkbox"
                    checked={shown[key]}
                    onChange={(e) =>
                      setShown((old) => ({ ...old, [key]: e.target.checked }))
                    }
                    className="accent-primary"
                  />
                  {key}: {name}
                </label>
              ))}
            </div>
          </>
        )
      }
      metrics={
        isCongruent ? (
          <MetricGrid columns={3}>
            <MetricCard
              label="Trường hợp khảo sát"
              value={CASES[kind].name}
              tone="violet"
            />
            <MetricCard
              label="Khả năng dựng hình"
              value={solvable ? "Dựng được ✓" : "Không dựng được"}
              tone={solvable ? "primary" : "rose"}
            />
            <MetricCard
              label="Độ chồng khít"
              value={`${overlay}%`}
              tone="orange"
            />
          </MetricGrid>
        ) : (
          <MetricGrid columns={3}>
            <MetricCard
              label="Dạng tam giác"
              value={presetName}
              tone="sky"
            />
            <MetricCard
              label="Số tâm đang hiển thị"
              value={`${activeCenters.length} / 4`}
              subtext={activeCenters.join(", ") || "Chưa chọn"}
              tone="violet"
            />
            <MetricCard
              label="Nhận xét đồng quy"
              value={
                !allCenters
                  ? "Thẳng hàng"
                  : presetName === "Đều"
                    ? "Trùng 1 điểm"
                    : "4 tâm phân biệt"
              }
              tone="primary"
            />
          </MetricGrid>
        )
      }
      bottomPanel={
        <div className="space-y-4">
          <SafetyBanner variant="info" title="Lưu ý hình học">
            {isCongruent
              ? solvable
                ? `Hai tam giác ABC và DEF có cùng dữ kiện ${CASES[kind].name} nên chồng khít lên nhau: △ABC = △DEF.`
                : "Không dựng được tam giác với bộ dữ kiện này (vi phạm bất đẳng thức tam giác hoặc tổng hai góc ≥ 180°)."
              : allCenters
                ? "Trọng tâm G, tâm nội tiếp I, tâm ngoại tiếp O và trực tâm H nói chung là 4 điểm phân biệt (chỉ trùng nhau khi tam giác đều). Hãy kéo trực tiếp 3 đỉnh màu đen A, B, C để kiểm chứng."
                : "Ba điểm đang gần thẳng hàng nên không tạo thành tam giác."}
          </SafetyBanner>
          <MeasurementTable
            columns={[
              { key: "mode", label: "Hoạt động" },
              { key: "detail", label: "Thiết lập" },
              { key: "conclusion", label: "Kết luận" },
            ]}
            rows={rows}
            onRemoveRow={(id) =>
              setRows((prev) => prev.filter((r) => r.id !== id))
            }
            onClear={() => setRows([])}
          />
        </div>
      }
    >
      <Scene3D build={build} view={VIEW} drag={drag} label="Mô hình 3D tam giác" />
    </SimulationShell>
  );
}
