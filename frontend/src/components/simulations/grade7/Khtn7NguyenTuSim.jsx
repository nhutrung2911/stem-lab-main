"use client";

import { useCallback, useState } from "react";
import {
  MeasurementTable,
  MetricCard,
  MetricGrid,
  SafetyBanner,
  SimulationShell,
} from "@/components/simulations/common";
import Scene3D from "./Scene3D";

// [kí hiệu, tên, số neutron của đồng vị phổ biến nhất]
const ELEMENTS = [
  ["H", "Hydrogen", 0], ["He", "Helium", 2], ["Li", "Lithium", 4], ["Be", "Beryllium", 5],
  ["B", "Boron", 6], ["C", "Carbon", 6], ["N", "Nitrogen", 7], ["O", "Oxygen", 8],
  ["F", "Fluorine", 10], ["Ne", "Neon", 10], ["Na", "Sodium", 12], ["Mg", "Magnesium", 12],
  ["Al", "Aluminium", 14], ["Si", "Silicon", 14], ["P", "Phosphorus", 16], ["S", "Sulfur", 16],
  ["Cl", "Chlorine", 18], ["Ar", "Argon", 22], ["K", "Potassium", 20], ["Ca", "Calcium", 20],
];

const PARTICLES = [
  { key: "p", label: "Proton (+1)", max: 20, color: "#ef4444" },
  { key: "n", label: "Neutron (0)", max: 22, color: "#94a3b8" },
  { key: "e", label: "Electron (−1)", max: 20, color: "#2563eb" },
];

const shellsOf = (e) =>
  [
    Math.min(e, 2),
    Math.min(Math.max(e - 2, 0), 8),
    Math.min(Math.max(e - 10, 0), 8),
    Math.max(e - 18, 0),
  ].filter((count) => count > 0);

function buildAtom(THREE, p, n, e) {
  const root = new THREE.Group();
  const ball = new THREE.SphereGeometry(1, 24, 18);
  const material = Object.fromEntries(
    PARTICLES.map((x) => [
      x.key,
      new THREE.MeshPhysicalMaterial({
        color: x.color,
        roughness: 0.16,
        metalness: 0.12,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        emissive: x.key === "e" ? "#1d4ed8" : "#000000",
        emissiveIntensity: x.key === "e" ? 0.35 : 0,
      }),
    ])
  );
  const add = (key, radius, position) => {
    const mesh = new THREE.Mesh(ball, material[key]);
    mesh.scale.setScalar(radius);
    mesh.position.copy(position);
    mesh.castShadow = true;
    root.add(mesh);
  };

  const total = p + n;
  let protons = 0;
  for (let i = 0; i < total; i++) {
    const isProton = Math.floor(((i + 1) * p) / total) > protons;
    if (isProton) protons++;
    const y = 1 - (2 * (i + 0.5)) / total;
    const angle = i * 2.39996;
    const r = Math.sqrt(1 - y * y);
    const distance =
      total === 1 ? 0 : 0.42 * Math.cbrt(total) * Math.cbrt((i + 1) / total);
    add(
      isProton ? "p" : "n",
      0.34,
      new THREE.Vector3(Math.cos(angle) * r, y, Math.sin(angle) * r).multiplyScalar(
        distance
      )
    );
  }

  shellsOf(e).forEach((count, k) => {
    const radius = 2.6 + k * 1.25;
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(radius, 0.025, 10, 96),
      new THREE.MeshStandardMaterial({ color: "#64748b", roughness: 0.4 })
    );
    ring.rotation.x = Math.PI / 2;
    root.add(ring);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + k * 0.4;
      add(
        "e",
        0.22,
        new THREE.Vector3(Math.cos(angle) * radius, 0, Math.sin(angle) * radius)
      );
    }
  });

  return root;
}

const VIEW = { target: [0, 0, 0], direction: [0, 1.1, 1], size: [14, 10] };

function AtomStage({ p, n, e, onDropParticle }) {
  const build = useCallback((THREE) => buildAtom(THREE, p, n, e), [p, n, e]);

  return (
    <div
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => {
        event.preventDefault();
        onDropParticle(event.dataTransfer.getData("text/plain"));
      }}
      className="space-y-2"
    >
      <Scene3D
        build={build}
        view={VIEW}
        label={`Mô hình 3D: ${p} proton, ${n} neutron, ${e} electron`}
      />
      <p className="text-center text-xs text-text-muted">
        Đỏ: proton (+1) • Xám: neutron (0) • Xanh dương: electron (−1). Có thể kéo thả hạt trực tiếp vào khung 3D.
      </p>
    </div>
  );
}

const START = { p: 6, n: 6, e: 6 };

export default function Khtn7NguyenTuSim({ experiment, backHref }) {
  const [atom, setAtom] = useState(START);
  const [rows, setRows] = useState([]);
  const { p, n, e } = atom;
  const element = ELEMENTS[p - 1];
  const charge = p - e;

  const change = (key, delta) => {
    const particle = PARTICLES.find((x) => x.key === key);
    if (!particle) return;
    setAtom((old) => ({
      ...old,
      [key]: Math.min(particle.max, Math.max(0, old[key] + delta)),
    }));
  };

  const state = !p
    ? "Chưa có proton nên chưa xác định được nguyên tố."
    : charge === 0
      ? "Nguyên tử trung hòa về điện (số p = số e)."
      : `Đây là ion ${charge > 0 ? "dương" : "âm"} vì số p khác số e.`;

  const handleRecord = () => {
    if (!p) return;
    setRows((prev) => [
      {
        id: Date.now(),
        element: `${element[0]} – ${element[1]} (Z = ${p})`,
        counts: `${p}p / ${n}n / ${e}e`,
        shells: shellsOf(e).join(" / ") || "0",
        mass: `${p + n} amu`,
      },
      ...prev,
    ]);
  };

  return (
    <SimulationShell
      title={experiment.title}
      subtitle="Phòng thí nghiệm Nguyên tử 3D: lắp ráp hạt nhân (proton, neutron) và phân bố lớp vỏ electron cho 20 nguyên tố đầu (Z ≤ 20) theo mô hình trực quan Rutherford – Bohr."
      badge="KHTN 7 • Nguyên tử 3D"
      backHref={backHref}
      onRecord={handleRecord}
      onReset={() => setAtom(START)}
      safetyNote={experiment.safetyNote}
      safetyVariant="info"
      metrics={
        <MetricGrid columns={4}>
          <MetricCard
            label="Nguyên tố"
            symbol={element?.[0]}
            value={element?.[1] ?? "—"}
            tone="primary"
            subtext={p ? `Số hiệu Z = ${p}` : undefined}
          />
          <MetricCard
            label="Điện tích hạt nhân"
            value={p ? `+${p}` : "0"}
            tone="rose"
          />
          <MetricCard
            label="Khối lượng xấp xỉ"
            value={p + n}
            unit="amu"
            tone="violet"
            subtext="≈ số p + số n"
          />
          <MetricCard
            label="Electron theo lớp"
            value={shellsOf(e).join(" / ") || "0"}
            tone="sky"
          />
        </MetricGrid>
      }
      controlsTitle="Các hạt cấu tạo nguyên tử"
      controls={
        <>
          <p className="text-xs text-text-muted">
            Kéo thả hạt vào khung 3D hoặc bấm + / − để thay đổi số hạt.
          </p>
          {PARTICLES.map((particle) => (
            <div
              key={particle.key}
              className="flex items-center gap-2 rounded-xl border border-border/80 bg-background/70 p-2"
            >
              <span
                draggable
                onDragStart={(event) =>
                  event.dataTransfer.setData("text/plain", particle.key)
                }
                className="h-7 w-7 shrink-0 cursor-grab rounded-full"
                style={{ background: particle.color }}
                title={`Kéo ${particle.label} vào mô hình`}
              />
              <span className="flex-1 text-xs font-semibold">
                {particle.label}: {atom[particle.key]}
              </span>
              {[-1, 1].map((delta) => (
                <button
                  key={delta}
                  type="button"
                  onClick={() => change(particle.key, delta)}
                  aria-label={`${delta > 0 ? "Thêm" : "Bớt"} ${particle.label}`}
                  className="h-7 w-7 cursor-pointer rounded-lg border border-border bg-surface text-sm font-bold"
                >
                  {delta > 0 ? "+" : "−"}
                </button>
              ))}
            </div>
          ))}
          <div>
            <label className="block text-xs font-bold text-text-primary">
              Chọn nhanh nguyên tố (Z = 1 ÷ 20)
            </label>
            <select
              value={p || ""}
              onChange={(event) => {
                const z = Number(event.target.value);
                if (z) setAtom({ p: z, n: ELEMENTS[z - 1][2], e: z });
              }}
              className="mt-1.5 w-full rounded-xl border border-border bg-background px-3 py-2 text-xs font-semibold text-text-primary"
            >
              <option value="">—</option>
              {ELEMENTS.map(([symbol, name], i) => (
                <option key={symbol} value={i + 1}>
                  {i + 1}. {symbol} – {name}
                </option>
              ))}
            </select>
          </div>
        </>
      }
      bottomPanel={
        <div className="space-y-4">
          <SafetyBanner variant="info" title="Trạng thái điện tích">
            {state}
          </SafetyBanner>
          <MeasurementTable
            columns={[
              { key: "element", label: "Nguyên tố" },
              { key: "counts", label: "Hạt (p / n / e)", align: "center" },
              { key: "shells", label: "Phân bố lớp e", align: "center" },
              { key: "mass", label: "Khối lượng", align: "right" },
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
      <AtomStage p={p} n={n} e={e} onDropParticle={(key) => change(key, 1)} />
    </SimulationShell>
  );
}
