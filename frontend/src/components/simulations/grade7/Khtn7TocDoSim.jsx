"use client";

import { useCallback, useEffect, useState } from "react";
import {
  MeasurementTable,
  MetricCard,
  MetricGrid,
  ParamSlider,
  SafetyBanner,
  SimulationShell,
} from "@/components/simulations/common";
import Scene3D from "./Scene3D";

const MOTIONS = {
  deu: "Chạy đều",
  "dung-yen": "Đứng yên",
  nghieng: "Trượt máng nghiêng",
};
const DURATION = 4; // giây
const ACCEL = 0.12; // m/s²
const VIEW = { target: [0, 0.6, 0], direction: [0.2, 0.55, 1], size: [13, 5] };

const distanceAt = (motion, v, t) =>
  motion === "deu" ? v * t : motion === "nghieng" ? 0.5 * ACCEL * t * t : 0.3;
const fmt = (n) => n.toLocaleString("vi-VN", { maximumFractionDigits: 2 });

function createAsphaltRoadTexture(THREE) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  // Nền nhựa đường asphalt tối màu
  ctx.fillStyle = "#262b33";
  ctx.fillRect(0, 0, 1024, 256);

  // Hạt sỏi nhựa đường tự nhiên (tất định để không nhấp nháy)
  for (let i = 0; i < 6500; i += 1) {
    const x = (i * 197 + (i % 13) * 31) % 1024;
    const y = (i * 89 + (i % 7) * 19) % 256;
    const shade = i % 3 === 0 ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.18)";
    ctx.fillStyle = shade;
    ctx.fillRect(x, y, 2, 2);
  }

  // Vệt bánh xe mờ nhẹ dọc làn đường
  ctx.fillStyle = "rgba(15, 23, 42, 0.22)";
  ctx.fillRect(0, 62, 1024, 24);
  ctx.fillRect(0, 170, 1024, 24);

  // Vạch biên trắng hai mép đường
  ctx.fillStyle = "#f1f5f9";
  ctx.fillRect(0, 18, 1024, 8);
  ctx.fillRect(0, 230, 1024, 8);

  // Vạch đứt vàng/trắng giữa tim đường
  ctx.fillStyle = "#facc15";
  for (let x = 24; x < 1024; x += 84) {
    ctx.fillRect(x, 123, 46, 10);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.repeat.set(3, 1);
  tex.anisotropy = 4;
  return tex;
}

function buildRealisticCar(THREE, kit) {
  const car = new THREE.Group();
  car.name = "car";

  // Dáng thân xe sedan thể thao bo khí động học (ExtrudeGeometry vát cạnh)
  const bodyShape = new THREE.Shape();
  bodyShape.moveTo(-0.72, 0.14);
  bodyShape.lineTo(0.76, 0.14);
  bodyShape.quadraticCurveTo(0.84, 0.16, 0.84, 0.26);
  bodyShape.lineTo(0.8, 0.38);
  bodyShape.quadraticCurveTo(0.62, 0.44, 0.4, 0.46);
  // Kính chắn gió trước & mui xe
  bodyShape.lineTo(0.18, 0.7);
  bodyShape.lineTo(-0.34, 0.7);
  // Kính hậu & đuôi cốp
  bodyShape.lineTo(-0.58, 0.48);
  bodyShape.lineTo(-0.76, 0.45);
  bodyShape.quadraticCurveTo(-0.82, 0.42, -0.82, 0.24);
  bodyShape.quadraticCurveTo(-0.82, 0.14, -0.72, 0.14);

  const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, {
    depth: 0.76,
    bevelEnabled: true,
    bevelThickness: 0.055,
    bevelSize: 0.04,
    bevelSegments: 3,
  });
  bodyGeo.translate(0, 0, -0.38);

  const paintMat = new THREE.MeshPhysicalMaterial({
    color: "#dc2626",
    metalness: 0.52,
    roughness: 0.18,
    clearcoat: 1.0,
    clearcoatRoughness: 0.07,
  });
  const bodyMesh = new THREE.Mesh(bodyGeo, paintMat);
  bodyMesh.castShadow = true;
  bodyMesh.receiveShadow = true;
  car.add(bodyMesh);

  // Khoang kính tối màu phản quang (kính chắn gió, kính hông, kính hậu)
  const cabinShape = new THREE.Shape();
  cabinShape.moveTo(-0.52, 0.48);
  cabinShape.lineTo(0.34, 0.48);
  cabinShape.lineTo(0.16, 0.67);
  cabinShape.lineTo(-0.32, 0.67);
  cabinShape.closePath();
  const cabinGeo = new THREE.ExtrudeGeometry(cabinShape, {
    depth: 0.79,
    bevelEnabled: false,
  });
  cabinGeo.translate(0, 0, -0.395);
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: "#0f172a",
    metalness: 0.25,
    roughness: 0.06,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
  });
  car.add(new THREE.Mesh(cabinGeo, glassMat));

  // Lưới tản nhiệt trước, cản sau, cánh gió đuôi & gương chiếu hậu
  car.add(
    kit.metal(new THREE.BoxGeometry(0.06, 0.14, 0.54), "#1e293b", [0.83, 0.26, 0], 0.35),
    kit.metal(new THREE.BoxGeometry(0.06, 0.12, 0.68), "#1e293b", [-0.82, 0.22, 0], 0.35),
    kit.metal(new THREE.BoxGeometry(0.14, 0.04, 0.78), "#1e293b", [-0.72, 0.52, 0], 0.25),
    kit.metal(new THREE.BoxGeometry(0.08, 0.07, 0.13), "#dc2626", [0.22, 0.48, 0.46], 0.2),
    kit.metal(new THREE.BoxGeometry(0.08, 0.07, 0.13), "#dc2626", [0.22, 0.48, -0.46], 0.2)
  );

  // Đèn pha LED trắng sáng phía trước + đèn hậu đỏ phía sau
  const headlightMat = new THREE.MeshBasicMaterial({ color: "#fef9c3" });
  const taillightMat = new THREE.MeshBasicMaterial({ color: "#ef4444" });
  [-0.27, 0.27].forEach((z) => {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.08, 0.16), headlightMat);
    hl.position.set(0.83, 0.35, z);
    car.add(hl);
    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.08, 0.18), taillightMat);
    tl.position.set(-0.82, 0.38, z);
    car.add(tl);
  });

  // 4 bánh xe (lốp cao su đen + mâm la-zăng hợp kim 5 chấu quay thật)
  const wheels = [];
  const tireMat = new THREE.MeshStandardMaterial({ color: "#0f172a", roughness: 0.85 });
  const rimMat = new THREE.MeshStandardMaterial({ color: "#e2e8f0", metalness: 0.9, roughness: 0.16 });
  [0.48, -0.48].forEach((wx) => {
    [-0.41, 0.41].forEach((wz) => {
      const wg = new THREE.Group();
      wg.position.set(wx, 0.2, wz);
      const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.14, 24), tireMat);
      tire.rotation.x = Math.PI / 2;
      tire.castShadow = true;
      wg.add(tire);

      const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.125, 0.15, 18), rimMat);
      rim.rotation.x = Math.PI / 2;
      wg.add(rim);

      // Thanh chấu để nhìn rõ bánh xe đang quay tròn khi xe chạy
      const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.032, 0.158), new THREE.MeshStandardMaterial({ color: "#334155", metalness: 0.8 }));
      wg.add(spoke);
      const spoke2 = spoke.clone();
      spoke2.rotation.z = Math.PI / 2;
      wg.add(spoke2);

      car.add(wg);
      wheels.push(wg);
    });
  });

  // Dịch trục để mũi xe khớp vạch xuất phát
  car.userData = { wheels, wheelRadius: 0.2 };
  return car;
}

function Graph({ motion, v, time }) {
  const X = (t) => 50 + (t / DURATION) * 500;
  const Y = (s) => 210 - (s / 4) * 190;
  const points = Array.from({ length: 41 }, (_, i) => (i / 40) * time)
    .map((t) => `${X(t)},${Y(distanceAt(motion, v, t))}`)
    .join(" ");
  return (
    <svg
      viewBox="0 0 580 250"
      className="w-full rounded-2xl border border-border/80 bg-surface"
      role="img"
      aria-label="Đồ thị quãng đường theo thời gian"
    >
      {[0, 1, 2, 3, 4].map((k) => (
        <g key={k} fontSize="12" fill="#64748b">
          <line x1="50" x2="550" y1={Y(k)} y2={Y(k)} stroke="#e2e8f0" />
          <text x="40" y={Y(k) + 4} textAnchor="end">
            {k}
          </text>
          <line x1={X(k)} x2={X(k)} y1="20" y2="210" stroke="#e2e8f0" />
          <text x={X(k)} y="228" textAnchor="middle">
            {k}
          </text>
        </g>
      ))}
      <polyline points={points} fill="none" stroke="#16a34a" strokeWidth="3" />
      <text x="14" y="16" fontSize="12">
        s (m)
      </text>
      <text x="555" y="244" fontSize="12" textAnchor="end">
        t (s)
      </text>
    </svg>
  );
}

export default function Khtn7TocDoSim({ experiment, backHref }) {
  const firstActId =
    experiment.activities?.[0]?.id || "do-toc-do-cong-quang-dien";
  const [activityId, setActivityId] = useState(firstActId);
  const [motion, setMotion] = useState("deu");
  const [v, setV] = useState(0.5);
  const [gap, setGap] = useState(60);
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);
  const [rows, setRows] = useState([]);

  const measuring = activityId === firstActId;
  const end = measuring ? (gap / 100 + 0.4) / v : DURATION;
  const measured =
    measuring && time >= (gap / 100 + 0.2) / v ? gap / 100 / v : null;

  useEffect(() => {
    if (!running) return undefined;
    let previous = performance.now();
    let frameId;
    const tick = (now) => {
      const dt = Math.min(0.1, (now - previous) / 1000);
      previous = now;
      setTime((t) => {
        const next = Math.min(end, t + dt);
        if (next >= end) {
          setRunning(false);
        }
        return next;
      });
      frameId = requestAnimationFrame(tick);
    };
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [running, end]);

  const restart = () => {
    setTime(0);
    setRunning(false);
  };

  const incline = !measuring && motion === "nghieng";
  const build = useCallback(
    (THREE, kit) => {
      const root = new THREE.Group();
      const track = new THREE.Group();

      // Mặt đường nhựa thật (asphalt + vạch kẻ vàng/trắng) + lề bê tông + thảm cỏ hai bên
      const roadMat = new THREE.MeshStandardMaterial({
        map: createAsphaltRoadTexture(THREE),
        roughness: 0.82,
        metalness: 0.05,
      });
      const roadMesh = new THREE.Mesh(new THREE.BoxGeometry(12.6, 0.18, 2.2), roadMat);
      roadMesh.position.set(0, -0.09, 0);
      roadMesh.receiveShadow = true;
      track.add(roadMesh);

      // Lề đường bê tông & dải cỏ xanh hai bên
      [-1.22, 1.22].forEach((z) => {
        track.add(
          kit.mesh(new THREE.BoxGeometry(12.6, 0.22, 0.24), "#cbd5e1", [0, -0.06, z]),
          kit.mesh(new THREE.BoxGeometry(12.6, 0.16, 1.15), "#4ade80", [0, -0.1, z > 0 ? z + 0.68 : z - 0.68])
        );
      });

      const scale = measuring ? 5.6 : 2.8;
      const step = measuring ? 0.25 : 0.5;
      for (let m = 0; m <= 11.2 / scale; m += step) {
        const x = -5.6 + m * scale;
        // Cọc mốc khoảng cách trắng–đỏ ven lề đường
        track.add(
          kit.mesh(new THREE.BoxGeometry(0.06, 0.26, 0.06), "#f8fafc", [x, 0.13, 1.24]),
          kit.mesh(new THREE.BoxGeometry(0.065, 0.08, 0.065), "#ef4444", [x, 0.24, 1.24])
        );
        if (m % (step * 2) === 0) {
          track.add(kit.label(`${fmt(m)} m`, [x, 0.1, 1.75], "#334155", 0.38));
        }
      }

      if (measuring) {
        [0.2, 0.2 + gap / 100].forEach((m, i) => {
          const x = -5.6 + m * scale;
          // Khung giàn cổng cảm biến quang học bắc ngang mặt đường + tia laser đỏ
          track.add(
            kit.metal(new THREE.CylinderGeometry(0.09, 0.11, 1.85, 16), "#475569", [x, 0.92, -1.22], 0.3),
            kit.metal(new THREE.CylinderGeometry(0.09, 0.11, 1.85, 16), "#475569", [x, 0.92, 1.22], 0.3),
            kit.metal(new THREE.BoxGeometry(0.24, 0.22, 2.7), "#ea580c", [x, 1.85, 0], 0.28),
            // Đầu mắt cảm biến chiếu tia hồng ngoại ngang đường
            kit.mesh(new THREE.BoxGeometry(0.16, 0.16, 0.18), "#0f172a", [x, 0.42, -1.08]),
            kit.mesh(new THREE.BoxGeometry(0.16, 0.16, 0.18), "#0f172a", [x, 0.42, 1.08]),
            new THREE.Mesh(
              new THREE.CylinderGeometry(0.018, 0.018, 2.1, 8),
              new THREE.MeshBasicMaterial({ color: "#ef4444", transparent: true, opacity: 0.78 })
            )
              .rotateX(Math.PI / 2)
              .translateX(x)
              .translateY(0.42),
            kit.label(`Cổng quang ${i + 1}`, [x, 2.42, 0], "#c2410c")
          );
        });
      }

      const car = buildRealisticCar(THREE, kit);
      track.add(car);
      if (incline) {
        track.rotation.z = -0.18;
        track.position.y = 0.95;
        // Trụ cầu bê tông nâng đoạn đường dốc
        root.add(
          kit.mesh(new THREE.BoxGeometry(1.1, 1.9, 2.3), "#94a3b8", [-5.2, 0.7, 0]),
          kit.mesh(new THREE.BoxGeometry(0.8, 0.95, 2.3), "#94a3b8", [-0.5, 0.32, 0])
        );
      }
      root.add(track);
      return root;
    },
    [measuring, gap, incline]
  );

  const update = useCallback(
    (root, t) => {
      const s = measuring ? v * t : distanceAt(motion, v, t);
      const car = root.getObjectByName("car");
      if (car) {
        const travelX = s * 2.8 * (measuring ? 2 : 1);
        car.position.x = -5.6 + travelX - 0.84;
        // Quay 4 bánh xe đúng theo quãng đường lăn thực tế
        const r = car.userData?.wheelRadius || 0.2;
        car.userData?.wheels?.forEach((w) => {
          w.rotation.z = -travelX / r;
        });
      }
    },
    [measuring, motion, v]
  );

  const s = distanceAt(motion, v, time);

  const handleRecord = () => {
    if (measuring) {
      if (!measured) return;
      const vCalc = gap / 100 / measured;
      setRows((prev) => [
        {
          id: Date.now(),
          mode: "Đo bằng cổng quang",
          s: `${fmt(gap / 100)} m`,
          t: `${fmt(measured)} s`,
          v: `${fmt(vCalc)} m/s (${fmt(vCalc * 3.6)} km/h)`,
        },
        ...prev,
      ]);
    } else {
      const vAvg = motion === "dung-yen" ? 0 : time > 0 ? s / time : 0;
      setRows((prev) => [
        {
          id: Date.now(),
          mode: MOTIONS[motion],
          s: `${fmt(s)} m`,
          t: `${fmt(time)} s`,
          v: `${fmt(vAvg)} m/s`,
        },
        ...prev,
      ]);
    }
  };

  return (
    <SimulationShell
      title={experiment.title}
      subtitle="Phòng thí nghiệm Vật lý 3D: đo thời gian xe đi qua hai cổng quang điện để tính tốc độ trung bình v = s/t và đối chiếu dạng đồ thị s–t."
      badge="KHTN 7 • Vật lý 3D"
      backHref={backHref}
      activities={experiment.activities}
      activeActivityId={activityId}
      onActivityChange={(id) => {
        setActivityId(id);
        restart();
      }}
      isRunning={running}
      onToggleRun={() => {
        if (time >= end) setTime(0);
        setRunning((r) => !r);
      }}
      onRecord={handleRecord}
      onReset={() => {
        restart();
        setV(0.5);
        setGap(60);
        setMotion("deu");
      }}
      safetyNote={experiment.safetyNote}
      controls={
        <>
          {!measuring && (
            <div>
              <label className="block text-xs font-bold text-text-primary">
                Kiểu chuyển động trên đường ray
              </label>
              <select
                value={motion}
                onChange={(e) => {
                  setMotion(e.target.value);
                  restart();
                }}
                className="mt-1.5 w-full rounded-xl border border-border bg-background px-3 py-2 text-xs font-semibold text-text-primary"
              >
                {Object.entries(MOTIONS).map(([id, name]) => (
                  <option key={id} value={id}>
                    {name}
                  </option>
                ))}
              </select>
            </div>
          )}
          {(measuring || motion === "deu") && (
            <ParamSlider
              label="Tốc độ xe"
              symbol="v"
              value={v}
              min={0.2}
              max={measuring ? 1.5 : 1}
              step={0.1}
              unit="m/s"
              onChange={(x) => {
                setV(x);
                restart();
              }}
            />
          )}
          {measuring && (
            <ParamSlider
              label="Khoảng cách hai cổng quang"
              symbol="s"
              value={gap}
              min={20}
              max={80}
              step={10}
              unit="cm"
              onChange={(x) => {
                setGap(x);
                restart();
              }}
              hint="Bấm Chạy mô phỏng để xe đi qua cả 2 cổng rồi ghi số liệu."
            />
          )}
        </>
      }
      metrics={
        measuring ? (
          <MetricGrid columns={3}>
            <MetricCard
              label="Thời gian đo được"
              symbol="t"
              value={measured ? fmt(measured) : "—"}
              unit="s"
              tone="sky"
            />
            <MetricCard
              label="Tốc độ trung bình"
              symbol="v = s/t"
              value={measured ? fmt(gap / 100 / measured) : "—"}
              unit="m/s"
              tone="primary"
            />
            <MetricCard
              label="Quy đổi km/h"
              value={measured ? fmt((gap / 100 / measured) * 3.6) : "—"}
              unit="km/h"
              subtext="1 m/s = 3,6 km/h"
              tone="orange"
            />
          </MetricGrid>
        ) : (
          <MetricGrid columns={3}>
            <MetricCard
              label="Thời gian"
              symbol="t"
              value={fmt(time)}
              unit="s"
              tone="sky"
            />
            <MetricCard
              label="Tốc độ trung bình"
              value={motion === "dung-yen" ? "0" : fmt(time ? s / time : 0)}
              unit="m/s"
              tone="primary"
            />
            <MetricCard
              label="Tốc độ tức thời"
              value={fmt(
                motion === "deu" ? v : motion === "nghieng" ? ACCEL * time : 0
              )}
              unit="m/s"
              tone="orange"
            />
          </MetricGrid>
        )
      }
      bottomPanel={
        <div className="space-y-4">
          {!measuring && (
            <>
              <Graph motion={motion} v={v} time={time} />
              <SafetyBanner variant="info" title="Nhận dạng dạng đồ thị s–t">
                Xe đứng yên: đoạn thẳng nằm ngang song song trục Ot. Chạy đều:
                đoạn thẳng đi lên. Trượt nhanh dần trên máng nghiêng: đường cong
                có độ dốc tăng dần (không phải đường thẳng).
              </SafetyBanner>
            </>
          )}
          <MeasurementTable
            columns={[
              { key: "mode", label: "Chế độ khảo sát" },
              { key: "s", label: "Quãng đường s", align: "right" },
              { key: "t", label: "Thời gian t", align: "right" },
              { key: "v", label: "Tốc độ v", align: "right" },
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
      <Scene3D
        build={build}
        update={update}
        frame={time}
        view={VIEW}
        label="Mô hình 3D xe chạy trên đường ray"
      />
    </SimulationShell>
  );
}
