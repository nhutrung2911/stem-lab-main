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

const ACTIVITIES = [
  {
    id: "lien-ket-ion",
    title: "Hoạt động 1: Sự hình thành liên kết ion (NaCl, MgO)",
    description:
      "Quan sát kim loại nhường electron, phi kim nhận electron tạo ion trái dấu hút nhau và chuyển sang chế độ mạng tinh thể ion ở thể rắn.",
  },
  {
    id: "lien-ket-cong-hoa-tri",
    title: "Hoạt động 2: Sự hình thành liên kết cộng hóa trị",
    description:
      "Quan sát các nguyên tử phi kim góp chung một hoặc nhiều cặp electron tạo phân tử H₂, O₂, H₂O, CO₂.",
  },
  {
    id: "quy-tac-hoa-tri",
    title: "Hoạt động 3: Vận dụng quy tắc hóa trị lập công thức hóa học",
    description:
      "Ghép hai nguyên tố kim loại và phi kim theo quy tắc hóa trị a·x = b·y để lập công thức hóa học đúng.",
  },
];

const ION = {
  NaCl: { metal: "Na", other: "Cl", give: 1, have: 7, ions: ["Na⁺", "Cl⁻"] },
  MgO: { metal: "Mg", other: "O", give: 2, have: 6, ions: ["Mg²⁺", "O²⁻"] },
};

const COVALENT = {
  "H₂": {
    atoms: [
      ["H", 1, -0.8, 0],
      ["H", 1, 0.8, 0],
    ],
    bonds: [[0, 1, 1]],
    kind: "Đơn chất • Liên kết đơn",
  },
  "O₂": {
    atoms: [
      ["O", 6, -1.1, 0],
      ["O", 6, 1.1, 0],
    ],
    bonds: [[0, 1, 2]],
    kind: "Đơn chất • Liên kết đôi",
  },
  "H₂O": {
    atoms: [
      ["O", 6, 0, 0.5],
      ["H", 1, -1.6, -0.75],
      ["H", 1, 1.6, -0.75],
    ],
    bonds: [
      [0, 1, 1],
      [0, 2, 1],
    ],
    kind: "Hợp chất • 2 liên kết đơn",
  },
  "CO₂": {
    atoms: [
      ["C", 4, 0, 0],
      ["O", 6, -2.3, 0],
      ["O", 6, 2.3, 0],
    ],
    bonds: [
      [0, 1, 2],
      [0, 2, 2],
    ],
    kind: "Hợp chất • 2 liên kết đôi",
  },
};

const METALS = { Na: 1, K: 1, Mg: 2, Ca: 2, Al: 3 };
const NONMETALS = { Cl: 1, O: 2, S: 2 };
const COLORS = {
  Na: "#a855f7",
  Mg: "#14b8a6",
  Cl: "#22c55e",
  O: "#ef4444",
  H: "#e2e8f0",
  C: "#475569",
  K: "#8b5cf6",
  Ca: "#0d9488",
  Al: "#94a3b8",
  S: "#eab308",
};
const VIEW = { target: [0, 0, 0], direction: [0, 0.35, 1], size: [11, 7] };
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const sub = (n) => (n > 1 ? "₀₁₂₃₄₅₆"[n] : "");

function atomAt(THREE, kit, group, symbol, position, radius, ringRadius) {
  group.add(
    kit.mesh(new THREE.SphereGeometry(radius, 24, 18), COLORS[symbol], position)
  );
  group.add(
    kit.label(symbol, [position[0], position[1] + radius + 0.4, position[2]])
  );
  if (ringRadius) {
    const ring = kit.mesh(
      new THREE.TorusGeometry(ringRadius, 0.02, 8, 64),
      "#94a3b8",
      position
    );
    group.add(ring);
  }
}

const electron = (THREE, kit, color) =>
  kit.mesh(new THREE.SphereGeometry(0.13, 14, 12), color);
const onRing = (center, radius, angle) => [
  center + radius * Math.cos(angle),
  radius * Math.sin(angle),
  0,
];

function buildIon(THREE, kit, key, t) {
  const { metal, other, give, have, ions } = ION[key];
  const root = new THREE.Group();
  const move = Math.min(1, t / 0.6);
  const pull = Math.max(0, (t - 0.6) / 0.4);
  const x = 3.2 - pull * 1.2;
  atomAt(THREE, kit, root, metal, [-x, 0, 0], 0.55, move < 1 ? 1.25 : 0);
  root.add(
    kit.mesh(new THREE.TorusGeometry(0.85, 0.02, 8, 64), "#94a3b8", [-x, 0, 0])
  );
  for (let i = 0; i < 8; i++) {
    const e = electron(THREE, kit, "#2563eb");
    e.position.set(...onRing(-x, 0.85, (i / 8) * Math.PI * 2));
    root.add(e);
  }
  atomAt(THREE, kit, root, other, [x, 0, 0], 0.65, 1.3);
  for (let i = 0; i < have; i++) {
    const e = electron(THREE, kit, "#2563eb");
    e.position.set(...onRing(x, 1.3, (i / 8) * Math.PI * 2));
    root.add(e);
  }
  for (let i = 0; i < give; i++) {
    const from = onRing(-x, 1.25, i * 0.7);
    const to = onRing(x, 1.3, ((have + i) / 8) * Math.PI * 2);
    const e = electron(THREE, kit, "#f97316");
    e.position.set(
      from[0] + (to[0] - from[0]) * move,
      from[1] + (to[1] - from[1]) * move + Math.sin(move * Math.PI) * 1.6,
      0
    );
    root.add(e);
  }
  if (move === 1) {
    root.add(
      kit.label(ions[0], [-x, -1.9, 0], "#7c3aed", 0.7),
      kit.label(ions[1], [x, -1.9, 0], "#15803d", 0.7)
    );
  }
  return root;
}

function buildLattice(THREE, kit, key) {
  const { ions, metal, other } = ION[key];
  const root = new THREE.Group();
  for (let i = -1; i <= 1; i++) {
    for (let j = -1; j <= 1; j++) {
      for (let k = -1; k <= 1; k++) {
        const isMetal = (i + j + k) % 2 !== 0;
        const p = [i * 1.6, j * 1.6, k * 1.6];
        root.add(
          kit.mesh(
            new THREE.SphereGeometry(isMetal ? 0.42 : 0.6, 24, 18),
            COLORS[isMetal ? metal : other],
            p
          )
        );
        [
          [1.6, 0, 0],
          [0, 1.6, 0],
          [0, 0, 1.6],
        ].forEach((d, axis) => {
          if ([i, j, k][axis] < 1) {
            root.add(
              kit.rod(p, [p[0] + d[0], p[1] + d[1], p[2] + d[2]], "#cbd5e1", 0.04)
            );
          }
        });
      }
    }
  }
  root.add(kit.label(`Mạng tinh thể ion: ${ions.join(" và ")}`, [0, 3.2, 0]));
  return root;
}

function buildCovalent(THREE, kit, key, t) {
  const { atoms, bonds } = COVALENT[key];
  const root = new THREE.Group();
  const spread = 1 + (1 - t) * 0.8;
  const positions = atoms.map(([, , x, y]) => [x * spread, y * spread, 0]);
  atoms.forEach(([symbol, outer], i) => {
    const radius = symbol === "H" ? 0.35 : 0.55;
    atomAt(THREE, kit, root, symbol, positions[i], radius);
    const mine = bonds.filter((b) => b[0] === i || b[1] === i);
    const lone = outer - mine.reduce((s, b) => s + b[2], 0);
    const bondAngles = mine.map(([a, b]) => {
      const j = a === i ? b : a;
      return Math.atan2(
        positions[j][1] - positions[i][1],
        positions[j][0] - positions[i][0]
      );
    });
    const free = Array.from({ length: 12 }, (_, k) => (k * Math.PI) / 6)
      .map((angle) => ({
        angle,
        gap: Math.min(...bondAngles.map((b) => 1 - Math.cos(angle - b))),
      }))
      .sort((a, b) => b.gap - a.gap);
    const slots = [];
    free.forEach(({ angle }) => {
      if (
        slots.length < lone / 2 &&
        slots.every((s) => Math.cos(angle - s) < 0.4)
      ) {
        slots.push(angle);
      }
    });
    for (let k = 0; k < lone; k++) {
      const angle = slots[Math.floor(k / 2)] + (k % 2 ? 0.17 : -0.17);
      const e = electron(THREE, kit, "#2563eb");
      e.position.set(
        positions[i][0] + Math.cos(angle) * (radius + 0.3),
        positions[i][1] + Math.sin(angle) * (radius + 0.3),
        0
      );
      root.add(e);
    }
  });
  bonds.forEach(([a, b, pairs]) => {
    const [p, q] = [positions[a], positions[b]];
    const length = Math.hypot(q[0] - p[0], q[1] - p[1]);
    const u = [(q[0] - p[0]) / length, (q[1] - p[1]) / length];
    for (let k = 0; k < pairs; k++) {
      [a, b].forEach((owner, side) => {
        const start = positions[owner];
        const sign = side ? -1 : 1;
        const offset = (k - (pairs - 1) / 2) * 0.36;
        const from = [
          start[0] + u[0] * sign * 0.75,
          start[1] + u[1] * sign * 0.75,
        ];
        const to = [
          (p[0] + q[0]) / 2 - u[0] * sign * 0.14,
          (p[1] + q[1]) / 2 - u[1] * sign * 0.14,
        ];
        const e = electron(THREE, kit, "#f97316");
        e.position.set(
          from[0] + (to[0] - from[0]) * t - u[1] * offset,
          from[1] + (to[1] - from[1]) * t + u[0] * offset,
          0
        );
        root.add(e);
      });
    }
    if (t === 1) root.add(kit.rod(p, q, "#94a3b8", 0.05, 0.5));
  });
  return root;
}

function buildFormula(THREE, kit, metal, other, x, y) {
  const root = new THREE.Group();
  const row = (symbol, count, valence, height) => {
    for (let i = 0; i < count; i++) {
      const px = (i - (count - 1) / 2) * 2.2;
      root.add(
        kit.mesh(new THREE.SphereGeometry(0.65, 24, 18), COLORS[symbol], [
          px,
          height,
          0,
        ])
      );
      root.add(kit.label(symbol, [px, height + Math.sign(height), 0]));
      for (let k = 0; k < valence; k++) {
        const dx = (k - (valence - 1) / 2) * 0.4;
        root.add(
          kit.rod(
            [px + dx, height, 0],
            [px + dx, height - Math.sign(height) * 1.3, 0],
            "#f97316",
            0.08
          )
        );
      }
    }
  };
  row(metal, x, METALS[metal], 1.6);
  row(other, y, NONMETALS[other], -1.6);
  return root;
}

export default function Khtn7PhanTuSim({ experiment, backHref }) {
  const [activityId, setActivityId] = useState("lien-ket-ion");
  const [ion, setIon] = useState("NaCl");
  const [molecule, setMolecule] = useState("H₂O");
  const [progress, setProgress] = useState(0);
  const [lattice, setLattice] = useState(false);
  const [metal, setMetal] = useState("Al");
  const [other, setOther] = useState("O");
  const [rows, setRows] = useState([]);

  const a = METALS[metal];
  const b = NONMETALS[other];
  const x = b / gcd(a, b);
  const y = a / gcd(a, b);
  const formula = `${metal}${sub(x)}${other}${sub(y)}`;

  const build = useCallback(
    (THREE, kit) => {
      if (activityId === "quy-tac-hoa-tri") {
        return buildFormula(THREE, kit, metal, other, x, y);
      }
      if (activityId === "lien-ket-cong-hoa-tri") {
        return buildCovalent(THREE, kit, molecule, progress / 100);
      }
      return lattice
        ? buildLattice(THREE, kit, ion)
        : buildIon(THREE, kit, ion, progress / 100);
    },
    [activityId, ion, molecule, progress, lattice, metal, other, x, y]
  );

  const handleRecord = () => {
    if (activityId === "lien-ket-ion") {
      const meta = ION[ion];
      setRows((prev) => [
        {
          id: Date.now(),
          type: "Liên kết ion",
          substance: ion,
          detail: `${meta.metal} nhường ${meta.give}e → ${meta.ions.join(" & ")}`,
        },
        ...prev,
      ]);
    } else if (activityId === "lien-ket-cong-hoa-tri") {
      setRows((prev) => [
        {
          id: Date.now(),
          type: "Liên kết cộng hóa trị",
          substance: molecule,
          detail: COVALENT[molecule].kind,
        },
        ...prev,
      ]);
    } else {
      setRows((prev) => [
        {
          id: Date.now(),
          type: "Quy tắc hóa trị",
          substance: formula,
          detail: `${x} × ${a} = ${y} × ${b} = ${x * a}`,
        },
        ...prev,
      ]);
    }
  };

  const select = (label, value, options, onChange) => (
    <div>
      <label className="block text-xs font-bold text-text-primary">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
          setProgress(0);
        }}
        className="mt-1.5 w-full rounded-xl border border-border bg-background px-3 py-2 text-xs font-semibold text-text-primary"
      >
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
  );

  return (
    <SimulationShell
      title={experiment.title}
      subtitle="Phòng thí nghiệm Liên kết hóa học 3D: phân biệt trực quan cơ chế nhường – nhận electron (liên kết ion), góp chung electron (cộng hóa trị) và quy tắc hóa trị."
      badge="KHTN 7 • Liên kết 3D"
      backHref={backHref}
      activities={ACTIVITIES}
      activeActivityId={activityId}
      onActivityChange={(id) => {
        setActivityId(id);
        setProgress(0);
      }}
      onRecord={handleRecord}
      onReset={() => {
        setProgress(0);
        setLattice(false);
      }}
      safetyNote={experiment.safetyNote}
      controls={
        activityId === "quy-tac-hoa-tri" ? (
          <>
            {select("Nguyên tố kim loại", metal, Object.keys(METALS), setMetal)}
            {select("Nguyên tố phi kim", other, Object.keys(NONMETALS), setOther)}
          </>
        ) : (
          <>
            {activityId === "lien-ket-ion"
              ? select("Hợp chất ion", ion, Object.keys(ION), setIon)
              : select("Phân tử cộng hóa trị", molecule, Object.keys(COVALENT), setMolecule)}
            <ParamSlider
              label="Tiến trình hình thành liên kết"
              value={progress}
              min={0}
              max={100}
              step={5}
              unit="%"
              onChange={setProgress}
              disabled={activityId === "lien-ket-ion" && lattice}
            />
            {activityId === "lien-ket-ion" && (
              <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-border bg-background px-3 py-2 text-xs font-semibold text-text-primary">
                <input
                  type="checkbox"
                  checked={lattice}
                  onChange={(e) => setLattice(e.target.checked)}
                  className="accent-primary"
                />
                Xem mạng tinh thể ion 3D (thể rắn)
              </label>
            )}
          </>
        )
      }
      metrics={
        activityId === "quy-tac-hoa-tri" ? (
          <MetricGrid columns={3}>
            <MetricCard
              label={`Hóa trị ${metal}`}
              value={a}
              tone="violet"
              subtext={`${x} nguyên tử × ${a} = ${x * a}`}
            />
            <MetricCard
              label={`Hóa trị ${other}`}
              value={b}
              tone="primary"
              subtext={`${y} nguyên tử × ${b} = ${y * b}`}
            />
            <MetricCard label="Công thức hóa học" value={formula} tone="orange" />
          </MetricGrid>
        ) : activityId === "lien-ket-ion" ? (
          <MetricGrid columns={3}>
            <MetricCard label="Hợp chất ion" value={ion} tone="violet" />
            <MetricCard
              label="Cơ chế liên kết"
              value={`Nhường – nhận ${ION[ion].give}e`}
              tone="orange"
            />
            <MetricCard
              label="Cặp ion tạo thành"
              value={ION[ion].ions.join(" và ")}
              tone="primary"
            />
          </MetricGrid>
        ) : (
          <MetricGrid columns={3}>
            <MetricCard label="Phân tử" value={molecule} tone="sky" />
            <MetricCard
              label="Phân loại"
              value={COVALENT[molecule].kind}
              tone="primary"
            />
            <MetricCard
              label="Cơ chế"
              value="Góp chung cặp e"
              tone="orange"
            />
          </MetricGrid>
        )
      }
      bottomPanel={
        <div className="space-y-4">
          <SafetyBanner variant="info" title="Bản chất liên kết hóa học">
            {activityId === "lien-ket-ion"
              ? "Hợp chất ion tồn tại ở dạng mạng tinh thể gồm nhiều ion trái dấu xen kẽ hút nhau, không phải phân tử dùng chung electron. Electron màu cam là electron được chuyển đi."
              : activityId === "lien-ket-cong-hoa-tri"
                ? "Electron màu cam là cặp electron góp chung giữa hai nguyên tử phi kim; màu xanh là electron lớp ngoài không tham gia liên kết."
                : "Mỗi thanh cam ứng với một đơn vị hóa trị. Tổng hóa trị của hai nguyên tố phải bằng nhau: a·x = b·y."}
          </SafetyBanner>
          <MeasurementTable
            columns={[
              { key: "type", label: "Nội dung" },
              { key: "substance", label: "Chất / Công thức", align: "center" },
              { key: "detail", label: "Cơ chế / Quy tắc" },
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
      <Scene3D build={build} view={VIEW} label="Mô hình 3D liên kết hóa học" />
    </SimulationShell>
  );
}
