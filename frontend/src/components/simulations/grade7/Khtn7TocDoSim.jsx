"use client";

import { useCallback, useEffect, useState } from "react";
import { SimulationShell, ParamSlider, MetricCard, MetricGrid, MeasurementTable, SafetyBanner } from "@/components/simulations/common";
import Scene3D from "./Scene3D";

const ACTIVITIES = [
  { id: "do", title: "Đo tốc độ bằng cổng quang", description: "Chọn khoảng cách giữa hai cổng, cho xe chạy và tính v = s/t." },
  { id: "do-thi", title: "Đồ thị quãng đường – thời gian", description: "So sánh xe chạy đều, đứng yên và trượt trên máng nghiêng." },
];
const MOTIONS = { deu: "Chạy đều", "dung-yen": "Đứng yên", nghieng: "Trượt máng nghiêng" };
const DURATION = 4; // giây
const ACCEL = 0.12; // m/s²
const VIEW = { target: [0, 0.6, 0], direction: [0.2, 0.55, 1], size: [13, 5] };

const distanceAt = (motion, v, t) => (motion === "deu" ? v * t : motion === "nghieng" ? 0.5 * ACCEL * t * t : 0.3);
const fmt = (n) => n.toLocaleString("vi-VN", { maximumFractionDigits: 2 });

function Graph({ motion, v, time }) {
  const X = (t) => 50 + (t / DURATION) * 500;
  const Y = (s) => 210 - (s / 4) * 190;
  const points = Array.from({ length: 41 }, (_, i) => (i / 40) * time)
    .map((t) => `${X(t)},${Y(distanceAt(motion, v, t))}`)
    .join(" ");
  return (
    <svg viewBox="0 0 580 250" className="w-full rounded-2xl border border-border/80 bg-surface" role="img" aria-label="Đồ thị quãng đường theo thời gian">
      {[0, 1, 2, 3, 4].map((k) => (
        <g key={k} fontSize="12" fill="#64748b">
          <line x1="50" x2="550" y1={Y(k)} y2={Y(k)} stroke="#e2e8f0" />
          <text x="40" y={Y(k) + 4} textAnchor="end">{k}</text>
          <line x1={X(k)} x2={X(k)} y1="20" y2="210" stroke="#e2e8f0" />
          <text x={X(k)} y="228" textAnchor="middle">{k}</text>
        </g>
      ))}
      <polyline points={points} fill="none" stroke="#16a34a" strokeWidth="3" />
      <text x="14" y="16" fontSize="12">s (m)</text>
      <text x="555" y="244" fontSize="12" textAnchor="end">t (s)</text>
    </svg>
  );
}

export default function Khtn7TocDoSim({ experiment, backHref }) {
  const [activity, setActivity] = useState("do");
  const [motion, setMotion] = useState("deu");
  const [v, setV] = useState(0.5);
  const [gap, setGap] = useState(60);
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);
  const [rows, setRows] = useState([]);

  const measuring = activity === "do";
  const end = measuring ? (gap / 100 + 0.4) / v : DURATION;
  const measured = measuring && time >= (gap / 100 + 0.2) / v ? gap / 100 / v : null;

  useEffect(() => {
    if (!running) return;
    let previous = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const dt = Math.min(0.1, (now - previous) / 1000);
      previous = now;
      setTime((t) => Math.min(end, t + dt));
      frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [running, end]);

  if (running && time >= end) setRunning(false);

  const restart = () => {
    setTime(0);
    setRunning(false);
  };

  const incline = !measuring && motion === "nghieng";
  const build = useCallback(
    (THREE, kit) => {
      const root = new THREE.Group();
      const track = new THREE.Group();
      track.add(kit.mesh(new THREE.BoxGeometry(12, 0.2, 1.6), "#cbd5e1", [0, -0.1, 0]));
      // Đường ray dài 2 m khi đo (phóng to để dễ nhìn) và 4 m khi vẽ đồ thị
      const scale = measuring ? 5.6 : 2.8;
      const step = measuring ? 0.25 : 0.5;
      for (let m = 0; m <= 11.2 / scale; m += step) {
        const x = -5.6 + m * scale;
        track.add(kit.rod([x, 0.02, 0.5], [x, 0.02, 0.8], "#475569", 0.02));
        if (m % (step * 2) === 0) track.add(kit.label(`${fmt(m)} m`, [x, 0, 1.25], "#475569", 0.4));
      }
      if (measuring) {
        [0.2, 0.2 + gap / 100].forEach((m, i) => {
          const x = -5.6 + m * scale;
          track.add(
            kit.rod([x, 0, -0.75], [x, 1.5, -0.75], "#f97316", 0.08),
            kit.rod([x, 0, 0.75], [x, 1.5, 0.75], "#f97316", 0.08),
            kit.rod([x, 1.5, -0.75], [x, 1.5, 0.75], "#f97316", 0.08),
            kit.label(`Cổng ${i + 1}`, [x, 2, 0]),
          );
        });
      }
      const car = new THREE.Group();
      car.name = "car";
      car.add(kit.mesh(new THREE.BoxGeometry(0.8, 0.4, 0.8), "#2563eb", [-0.4, 0.45, 0]));
      [-0.65, -0.15].forEach((x) =>
        [-0.42, 0.42].forEach((z) => {
          const wheel = kit.mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.1, 16), "#1e293b", [x, 0.18, z]);
          wheel.rotation.x = Math.PI / 2;
          car.add(wheel);
        }),
      );
      track.add(car);
      if (incline) {
        track.rotation.z = -0.18;
        track.position.y = 0.9;
      }
      root.add(track);
      return root;
    },
    [measuring, gap, incline],
  );

  const update = useCallback(
    (root, t) => {
      const s = measuring ? v * t : distanceAt(motion, v, t);
      root.getObjectByName("car").position.x = -5.6 + s * 2.8 * (measuring ? 2 : 1);
    },
    [measuring, motion, v],
  );

  const s = distanceAt(motion, v, time);

  return (
    <SimulationShell
      title={experiment.title}
      subtitle={experiment.description}
      badge="KHTN 7"
      backHref={backHref}
      activities={ACTIVITIES}
      activeActivityId={activity}
      onActivityChange={(id) => {
        setActivity(id);
        restart();
      }}
      isRunning={running}
      onToggleRun={() => {
        if (time >= end) setTime(0);
        setRunning(!running);
      }}
      onRecord={measured ? () => setRows((r) => [...r, { id: (r.at(-1)?.id ?? 0) + 1, s: gap / 100, t: fmt(measured), v: fmt(gap / 100 / measured) }]) : undefined}
      onReset={() => {
        restart();
        setRows([]);
      }}
      safetyNote={experiment.safetyNote}
      controls={
        <>
          {!measuring && (
            <label className="block text-xs font-semibold">
              Kiểu chuyển động
              <select value={motion} onChange={(e) => { setMotion(e.target.value); restart(); }} className="mt-1 w-full rounded-lg border border-border bg-surface p-2">
                {Object.entries(MOTIONS).map(([id, name]) => (
                  <option key={id} value={id}>{name}</option>
                ))}
              </select>
            </label>
          )}
          {(measuring || motion === "deu") && (
            <ParamSlider label="Tốc độ xe" symbol="v" value={v} min={0.2} max={measuring ? 1.5 : 1} step={0.1} unit="m/s" onChange={(x) => { setV(x); restart(); }} />
          )}
          {measuring && (
            <ParamSlider label="Khoảng cách hai cổng" symbol="s" value={gap} min={20} max={80} step={10} unit="cm" onChange={(x) => { setGap(x); restart(); }} />
          )}
        </>
      }
      metrics={
        measuring ? (
          <MetricGrid columns={3}>
            <MetricCard label="Thời gian đo được" symbol="t" value={measured ? fmt(measured) : "—"} unit="s" tone="sky" />
            <MetricCard label="Tốc độ" symbol="v = s/t" value={measured ? fmt(gap / 100 / measured) : "—"} unit="m/s" tone="primary" />
            <MetricCard label="Đổi đơn vị" value={measured ? fmt((gap / 100 / measured) * 3.6) : "—"} unit="km/h" tone="orange" />
          </MetricGrid>
        ) : (
          <MetricGrid columns={3}>
            <MetricCard label="Thời gian" symbol="t" value={fmt(time)} unit="s" tone="sky" />
            <MetricCard label="Tốc độ trung bình" value={motion === "dung-yen" ? "0" : fmt(time ? s / time : 0)} unit="m/s" tone="primary" />
            <MetricCard label="Tốc độ tức thời" value={fmt(motion === "deu" ? v : motion === "nghieng" ? ACCEL * time : 0)} unit="m/s" tone="orange" />
          </MetricGrid>
        )
      }
      bottomPanel={
        measuring ? (
          <MeasurementTable
            columns={[
              { key: "s", label: "s", unit: "m" },
              { key: "t", label: "t", unit: "s" },
              { key: "v", label: "v", unit: "m/s" },
            ]}
            rows={rows}
            onClear={() => setRows([])}
          />
        ) : (
          <>
            <Graph motion={motion} v={v} time={time} />
            <SafetyBanner variant="info">
              Xe đứng yên: đồ thị nằm ngang. Chạy đều: đường thẳng. Trượt máng nghiêng nhanh dần: đường cong đi lên.
            </SafetyBanner>
          </>
        )
      }
    >
      <Scene3D build={build} update={update} frame={time} view={VIEW} label="Mô hình 3D xe chạy trên đường ray" />
    </SimulationShell>
  );
}
