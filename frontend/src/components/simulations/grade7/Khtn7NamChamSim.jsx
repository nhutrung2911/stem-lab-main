"use client";

import { useCallback, useState } from "react";
import { SimulationShell, ParamSlider, MetricCard, MetricGrid, MeasurementTable } from "@/components/simulations/common";
import Scene3D from "./Scene3D";

const VIEW = { target: [0, 0, 0], direction: [0, 1.4, 1], size: [13, 8] };

// Chiều từ trường trên mặt phẳng ngang: đi ra từ cực N (+), đi vào cực S (−)
function field(x, z, north) {
  let bx = 0;
  let bz = 0;
  [[north, 1], [-north, -1]].forEach(([px, q]) => {
    const r3 = Math.max(0.2, Math.hypot(x - px, z) ** 3);
    bx += (q * (x - px)) / r3;
    bz += (q * z) / r3;
  });
  return Math.atan2(bz, bx);
}

// Kim la bàn: đầu đỏ (cực N của kim) chỉ theo chiều đường sức từ
function compass(THREE, kit, x, z, angle) {
  const group = new THREE.Group();
  group.add(kit.mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.08, 24), "#e2e8f0"));
  [["#dc2626", 1], ["#2563eb", -1]].forEach(([color, sign]) => {
    const tip = kit.mesh(new THREE.ConeGeometry(0.13, 0.42, 4), color, [sign * 0.21, 0.14, 0]);
    tip.rotation.z = -sign * (Math.PI / 2);
    group.add(tip);
  });
  group.position.set(x, 0.1, z);
  group.rotation.y = -angle;
  return group;
}

function barMagnet(THREE, kit) {
  const group = new THREE.Group();
  group.add(
    kit.mesh(new THREE.BoxGeometry(1.8, 0.6, 1), "#dc2626", [0.9, 0.3, 0]),
    kit.mesh(new THREE.BoxGeometry(1.8, 0.6, 1), "#2563eb", [-0.9, 0.3, 0]),
    kit.label("N", [1.3, 1.6, 0]),
    kit.label("S", [-1.3, 1.6, 0]),
  );
  return group;
}

function buildFilings(THREE, kit, shake, showCompass, angle) {
  const root = new THREE.Group();
  root.add(kit.mesh(new THREE.BoxGeometry(12, 0.05, 8), "#f8fafc", [0, -0.05, 0]), barMagnet(THREE, kit));
  const geometry = new THREE.BoxGeometry(0.22, 0.04, 0.045);
  const filings = new THREE.InstancedMesh(geometry, new THREE.MeshLambertMaterial({ color: "#1e293b" }), 1200);
  const dummy = new THREE.Object3D();
  let count = 0;
  for (let i = 0; i < 40; i++)
    for (let j = 0; j < 30; j++) {
      // Nhiễu tất định để hình không nhảy giữa các lần vẽ
      const noise = Math.sin(i * 12.9898 + j * 78.233) * 43758.5453;
      const r = noise - Math.floor(noise);
      const x = -5.8 + i * 0.297 + (r - 0.5) * 0.15;
      const z = -3.8 + j * 0.262 + (((r * 7) % 1) - 0.5) * 0.15;
      if (Math.abs(x) < 1.95 && Math.abs(z) < 0.65) continue;
      const random = r * Math.PI * 2;
      const delta = Math.atan2(Math.sin(field(x, z, 1.5) - random), Math.cos(field(x, z, 1.5) - random));
      dummy.position.set(x, 0.02, z);
      dummy.rotation.y = -(random + delta * shake);
      dummy.updateMatrix();
      filings.setMatrixAt(count++, dummy.matrix);
    }
  filings.count = count;
  root.add(filings);
  if (showCompass) {
    const rad = (angle * Math.PI) / 180;
    const x = 3.6 * Math.cos(rad);
    const z = 2.4 * Math.sin(rad);
    root.add(compass(THREE, kit, x, z, field(x, z, 1.5)));
  }
  return root;
}

function buildCoil(THREE, kit, turns, strength, reversed, clips) {
  const root = new THREE.Group();
  root.add(kit.rod([-2.6, 0, 0], [2.6, 0, 0], "#64748b", 0.35));
  const rings = turns / 2; // mỗi vòng vẽ đại diện cho 2 vòng dây
  for (let i = 0; i < rings; i++) {
    const ring = kit.mesh(new THREE.TorusGeometry(0.55, 0.05, 8, 32), "#c2410c", [-1.8 + (3.6 * i) / Math.max(1, rings - 1), 0, 0]);
    ring.rotation.y = Math.PI / 2;
    root.add(ring);
  }
  // Kẹp giấy treo thành chuỗi ở hai đầu lõi sắt
  for (let i = 0; i < clips; i++) {
    const column = i % 3;
    const clip = kit.mesh(new THREE.TorusGeometry(0.2, 0.035, 6, 20), "#475569", [2.75 + column * 0.12, -0.45 - Math.floor(i / 3) * 0.36, (column - 1) * 0.42]);
    clip.scale.x = 0.6;
    root.add(clip);
  }
  const north = reversed ? -1 : 1;
  if (strength > 0) {
    root.add(kit.label(north > 0 ? "S" : "N", [-2.8, 1.1, 0]), kit.label(north > 0 ? "N" : "S", [2.8, 1.1, 0]));
  }
  root.add(compass(THREE, kit, 4.6, 0, strength > 0 ? (north > 0 ? 0 : Math.PI) : -Math.PI / 2));
  root.add(kit.rod([-1.8, -0.55, 0], [-1.8, -2, 1.5], "#c2410c"), kit.rod([1.8, -0.55, 0], [1.8, -2, 1.5], "#c2410c"));
  root.add(kit.mesh(new THREE.BoxGeometry(2.2, 0.8, 0.8), "#334155", [0, -2, 1.5]));
  root.add(kit.rod([-1.8, -2, 1.5], [1.8, -2, 1.5], "#c2410c"));
  root.add(kit.label(reversed ? "−   pin   +" : "+   pin   −", [0, -2.9, 1.5]));
  return root;
}

export default function Khtn7NamChamSim({ experiment, backHref }) {
  const activities = experiment.activities.map((a, i) => ({ ...a, shortTitle: ["Từ phổ và la bàn", "Nam châm điện"][i] }));
  const [activity, setActivity] = useState(activities[0].id);
  const [shake, setShake] = useState(0);
  const [showCompass, setShowCompass] = useState(true);
  const [angle, setAngle] = useState(45);
  const [turns, setTurns] = useState(20);
  const [current, setCurrent] = useState(1);
  const [closed, setClosed] = useState(false);
  const [reversed, setReversed] = useState(false);
  const [rows, setRows] = useState([]);

  const isCoil = activity === activities[1].id;
  const strength = closed ? current : 0;
  const clips = Math.round((turns * strength) / 5);

  const build = useCallback(
    (THREE, kit) =>
      isCoil
        ? buildCoil(THREE, kit, turns, strength, reversed, clips)
        : buildFilings(THREE, kit, shake / 100, showCompass, angle),
    [isCoil, turns, strength, reversed, clips, shake, showCompass, angle],
  );

  const toggle = (label, checked, onChange) => (
    <label className="flex items-center gap-2 text-xs font-semibold">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      {label}
    </label>
  );

  return (
    <SimulationShell
      title={experiment.title}
      subtitle={experiment.description}
      badge="KHTN 7"
      backHref={backHref}
      activities={activities}
      activeActivityId={activity}
      onActivityChange={setActivity}
      onRecord={isCoil ? () => setRows((r) => [...r, { id: (r.at(-1)?.id ?? 0) + 1, turns, current: strength, clips }]) : undefined}
      onReset={() => {
        setShake(0);
        setClosed(false);
        setReversed(false);
        setRows([]);
      }}
      safetyNote={experiment.safetyNote}
      controls={
        isCoil ? (
          <>
            {toggle("Đóng khóa K", closed, setClosed)}
            {toggle("Đảo cực pin", reversed, setReversed)}
            <ParamSlider label="Số vòng dây" symbol="n" value={turns} min={10} max={50} step={10} unit="vòng" onChange={setTurns} />
            <ParamSlider label="Cường độ dòng điện (biến trở)" symbol="I" value={current} min={0.5} max={2} step={0.5} unit="A" onChange={setCurrent} />
          </>
        ) : (
          <>
            <ParamSlider label="Gõ nhẹ tấm nhựa" value={shake} min={0} max={100} step={10} unit="%" onChange={setShake} />
            {toggle("Đặt kim la bàn", showCompass, setShowCompass)}
            <ParamSlider label="Vị trí la bàn quanh nam châm" value={angle} min={0} max={360} step={15} unit="°" onChange={setAngle} disabled={!showCompass} />
          </>
        )
      }
      metrics={
        isCoil && (
          <MetricGrid columns={3}>
            <MetricCard label="Dòng điện" symbol="I" value={strength} unit="A" tone="sky" />
            <MetricCard label="Số vòng" symbol="n" value={turns} tone="orange" />
            <MetricCard label="Kẹp giấy hút được" value={clips} tone="primary" subtext="Số liệu mô hình, để so sánh" />
          </MetricGrid>
        )
      }
      bottomPanel={
        isCoil && (
          <MeasurementTable
            columns={[
              { key: "turns", label: "Số vòng" },
              { key: "current", label: "I", unit: "A" },
              { key: "clips", label: "Số kẹp" },
            ]}
            rows={rows}
            onClear={() => setRows([])}
          />
        )
      }
    >
      <Scene3D build={build} view={VIEW} label="Mô hình 3D nam châm" />
    </SimulationShell>
  );
}
