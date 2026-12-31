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

const VIEW = { target: [0, 0, 0], direction: [0, 1.4, 1], size: [13, 8] };

// Chiều từ trường trên mặt phẳng ngang: đi ra từ cực N (+), đi vào cực S (−)
function field(x, z, north) {
  let bx = 0;
  let bz = 0;
  [
    [north, 1],
    [-north, -1],
  ].forEach(([px, q]) => {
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
  [
    ["#dc2626", 1],
    ["#2563eb", -1],
  ].forEach(([color, sign]) => {
    const tip = kit.mesh(new THREE.ConeGeometry(0.13, 0.42, 4), color, [
      sign * 0.21,
      0.14,
      0,
    ]);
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
    kit.label("N", [1.3, 1.6, 0], "#dc2626"),
    kit.label("S", [-1.3, 1.6, 0], "#2563eb")
  );
  return group;
}

function buildFilings(THREE, kit, shake, showCompass, angle) {
  const root = new THREE.Group();
  root.add(
    kit.mesh(new THREE.BoxGeometry(12, 0.05, 8), "#f8fafc", [0, -0.05, 0]),
    barMagnet(THREE, kit)
  );
  const geometry = new THREE.BoxGeometry(0.22, 0.04, 0.045);
  const filings = new THREE.InstancedMesh(
    geometry,
    new THREE.MeshStandardMaterial({
      color: "#1e293b",
      metalness: 0.72,
      roughness: 0.32,
    }),
    1200
  );
  const dummy = new THREE.Object3D();
  let count = 0;
  for (let i = 0; i < 40; i++) {
    for (let j = 0; j < 30; j++) {
      const noise = Math.sin(i * 12.9898 + j * 78.233) * 43758.5453;
      const r = noise - Math.floor(noise);
      const x = -5.8 + i * 0.297 + (r - 0.5) * 0.15;
      const z = -3.8 + j * 0.262 + (((r * 7) % 1) - 0.5) * 0.15;
      if (Math.abs(x) < 1.95 && Math.abs(z) < 0.65) continue;
      const random = r * Math.PI * 2;
      const delta = Math.atan2(
        Math.sin(field(x, z, 1.5) - random),
        Math.cos(field(x, z, 1.5) - random)
      );
      dummy.position.set(x, 0.02, z);
      dummy.rotation.y = -(random + delta * shake);
      dummy.updateMatrix();
      filings.setMatrixAt(count++, dummy.matrix);
    }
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
  const rings = turns / 2;
  for (let i = 0; i < rings; i++) {
    const ring = kit.mesh(
      new THREE.TorusGeometry(0.55, 0.05, 10, 32),
      "#c2410c",
      [-1.8 + (3.6 * i) / Math.max(1, rings - 1), 0, 0]
    );
    ring.rotation.y = Math.PI / 2;
    root.add(ring);
  }
  for (let i = 0; i < clips; i++) {
    const column = i % 3;
    const clip = kit.mesh(
      new THREE.TorusGeometry(0.2, 0.035, 8, 20),
      "#475569",
      [
        2.75 + column * 0.12,
        -0.45 - Math.floor(i / 3) * 0.36,
        (column - 1) * 0.42,
      ]
    );
    clip.scale.x = 0.6;
    root.add(clip);
  }
  const north = reversed ? -1 : 1;
  if (strength > 0) {
    root.add(
      kit.label(north > 0 ? "S" : "N", [-2.8, 1.1, 0], north > 0 ? "#2563eb" : "#dc2626"),
      kit.label(north > 0 ? "N" : "S", [2.8, 1.1, 0], north > 0 ? "#dc2626" : "#2563eb")
    );
  }
  root.add(
    compass(
      THREE,
      kit,
      4.6,
      0,
      strength > 0 ? (north > 0 ? 0 : Math.PI) : -Math.PI / 2
    )
  );
  root.add(
    kit.rod([-1.8, -0.55, 0], [-1.8, -2, 1.5], "#c2410c"),
    kit.rod([1.8, -0.55, 0], [1.8, -2, 1.5], "#c2410c"),
    kit.mesh(new THREE.BoxGeometry(2.2, 0.8, 0.8), "#334155", [0, -2, 1.5]),
    kit.rod([-1.8, -2, 1.5], [1.8, -2, 1.5], "#c2410c"),
    kit.label(reversed ? "−   pin   +" : "+   pin   −", [0, -2.9, 1.5])
  );
  return root;
}

export default function Khtn7NamChamSim({ experiment, backHref }) {
  const activities = experiment.activities || [];
  const firstActId = activities[0]?.id || "tu-pho-duong-suc-tu";
  const [activityId, setActivityId] = useState(firstActId);
  const [shake, setShake] = useState(0);
  const [showCompass, setShowCompass] = useState(true);
  const [angle, setAngle] = useState(45);
  const [turns, setTurns] = useState(20);
  const [current, setCurrent] = useState(1);
  const [closed, setClosed] = useState(false);
  const [reversed, setReversed] = useState(false);
  const [rows, setRows] = useState([]);

  const isCoil = activityId !== firstActId;
  const strength = closed ? current : 0;
  const clips = Math.round((turns * strength) / 5);

  const build = useCallback(
    (THREE, kit) =>
      isCoil
        ? buildCoil(THREE, kit, turns, strength, reversed, clips)
        : buildFilings(THREE, kit, shake / 100, showCompass, angle),
    [isCoil, turns, strength, reversed, clips, shake, showCompass, angle]
  );

  const handleRecord = () => {
    if (isCoil) {
      setRows((prev) => [
        {
          id: Date.now(),
          mode: "Nam châm điện",
          config: `n = ${turns} vòng • I = ${strength} A (${reversed ? "đảo cực" : "thuận"})`,
          result: closed ? `Hút ${clips} kẹp giấy` : "Ngắt khóa K (mất từ tính)",
        },
        ...prev,
      ]);
    } else {
      setRows((prev) => [
        {
          id: Date.now(),
          mode: "Từ phổ & La bàn",
          config: `Gõ tấm nhựa ${shake}% • La bàn ${showCompass ? `${angle}°` : "tắt"}`,
          result:
            shake >= 60
              ? "Hiện rõ đường sức mau ở 2 cực, thưa ở xa"
              : "Mạt sắt chưa sắp xếp rõ",
        },
        ...prev,
      ]);
    }
  };

  return (
    <SimulationShell
      title={experiment.title}
      subtitle="Phòng thí nghiệm Từ trường 3D: rắc mạt sắt quan sát từ phổ, dùng kim la bàn xác định chiều đường sức từ và chế tạo nam châm điện lõi sắt non."
      badge="KHTN 7 • Từ trường 3D"
      backHref={backHref}
      activities={activities}
      activeActivityId={activityId}
      onActivityChange={setActivityId}
      onRecord={handleRecord}
      onReset={() => {
        setShake(0);
        setShowCompass(true);
        setAngle(45);
        setTurns(20);
        setCurrent(1);
        setClosed(false);
        setReversed(false);
      }}
      safetyNote={experiment.safetyNote}
      controls={
        isCoil ? (
          <>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setClosed((c) => !c)}
                className={`cursor-pointer rounded-xl border px-3 py-2 text-xs font-bold ${
                  closed
                    ? "border-primary bg-primary text-white"
                    : "border-border bg-background text-text-secondary"
                }`}
              >
                {closed ? "⚡ Khóa K: Đang đóng" : "Khóa K: Đang ngắt"}
              </button>
              <button
                type="button"
                onClick={() => setReversed((r) => !r)}
                className={`cursor-pointer rounded-xl border px-3 py-2 text-xs font-bold ${
                  reversed
                    ? "border-amber-400 bg-amber-50 text-amber-900"
                    : "border-border bg-background text-text-secondary"
                }`}
              >
                {reversed ? "⇄ Đã đảo cực pin" : "⇄ Đảo cực pin"}
              </button>
            </div>
            <ParamSlider
              label="Số vòng dây quấn"
              symbol="n"
              value={turns}
              min={10}
              max={50}
              step={10}
              unit="vòng"
              onChange={setTurns}
            />
            <ParamSlider
              label="Cường độ dòng điện (biến trở)"
              symbol="I"
              value={current}
              min={0.5}
              max={2}
              step={0.5}
              unit="A"
              onChange={setCurrent}
            />
          </>
        ) : (
          <>
            <ParamSlider
              label="Gõ nhẹ tấm nhựa chứa mạt sắt"
              value={shake}
              min={0}
              max={100}
              step={10}
              unit="%"
              onChange={setShake}
            />
            <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-border bg-background px-3 py-2 text-xs font-semibold text-text-primary">
              <input
                type="checkbox"
                checked={showCompass}
                onChange={(e) => setShowCompass(e.target.checked)}
                className="accent-primary"
              />
              Đặt kim la bàn xác định chiều đường sức từ
            </label>
            <ParamSlider
              label="Góc đặt la bàn quanh nam châm"
              value={angle}
              min={0}
              max={360}
              step={15}
              unit="°"
              onChange={setAngle}
              disabled={!showCompass}
            />
          </>
        )
      }
      metrics={
        isCoil ? (
          <MetricGrid columns={3}>
            <MetricCard
              label="Dòng điện qua cuộn dây"
              symbol="I"
              value={strength}
              unit="A"
              tone="sky"
            />
            <MetricCard
              label="Số vòng dây"
              symbol="n"
              value={turns}
              unit="vòng"
              tone="orange"
            />
            <MetricCard
              label="Kẹp giấy hút được"
              value={clips}
              tone="primary"
              subtext={closed ? "Tăng theo n và I" : "Ngắt điện -> mất từ tính"}
            />
          </MetricGrid>
        ) : (
          <MetricGrid columns={3}>
            <MetricCard
              label="Độ rõ từ phổ mạt sắt"
              value={`${shake}%`}
              subtext="Chỉ cho biết hình dạng"
              tone="sky"
            />
            <MetricCard
              label="Kim la bàn thử"
              value={showCompass ? `${angle}°` : "Đang ẩn"}
              subtext="Đầu đỏ chỉ chiều đường sức"
              tone="orange"
            />
            <MetricCard
              label="Quy ước chiều từ trường"
              value="Ra Bắc (N) → Vào Nam (S)"
              tone="primary"
            />
          </MetricGrid>
        )
      }
      bottomPanel={
        <div className="space-y-4">
          <SafetyBanner variant="info" title="Phân biệt vai trò dụng cụ">
            {isCoil
              ? "Nam châm điện lõi sắt non chỉ có từ tính khi có dòng điện chạy qua; thay đổi được độ mạnh lực từ (nhờ tăng n, I) và đảo được hai cực N–S khi đổi chiều dòng điện."
              : "Mạt sắt chỉ giúp quan sát hình dạng và độ mau/thưa của từ phổ, không xác định được chiều đường sức từ — bắt buộc phải dùng kim nam châm / la bàn."}
          </SafetyBanner>
          <MeasurementTable
            columns={[
              { key: "mode", label: "Hoạt động" },
              { key: "config", label: "Thiết lập" },
              { key: "result", label: "Kết quả quan sát" },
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
      <Scene3D build={build} view={VIEW} label="Mô hình 3D nam châm" />
    </SimulationShell>
  );
}
