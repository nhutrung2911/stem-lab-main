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
      track.add(
        kit.mesh(new THREE.BoxGeometry(12, 0.2, 1.6), "#cbd5e1", [0, -0.1, 0])
      );
      const scale = measuring ? 5.6 : 2.8;
      const step = measuring ? 0.25 : 0.5;
      for (let m = 0; m <= 11.2 / scale; m += step) {
        const x = -5.6 + m * scale;
        track.add(kit.rod([x, 0.02, 0.5], [x, 0.02, 0.8], "#475569", 0.02));
        if (m % (step * 2) === 0) {
          track.add(kit.label(`${fmt(m)} m`, [x, 0, 1.25], "#475569", 0.4));
        }
      }
      if (measuring) {
        [0.2, 0.2 + gap / 100].forEach((m, i) => {
          const x = -5.6 + m * scale;
          track.add(
            kit.rod([x, 0, -0.75], [x, 1.5, -0.75], "#f97316", 0.08),
            kit.rod([x, 0, 0.75], [x, 1.5, 0.75], "#f97316", 0.08),
            kit.rod([x, 1.5, -0.75], [x, 1.5, 0.75], "#f97316", 0.08),
            kit.label(`Cổng ${i + 1}`, [x, 2, 0])
          );
        });
      }
      const car = new THREE.Group();
      car.name = "car";
      car.add(
        kit.mesh(new THREE.BoxGeometry(0.8, 0.4, 0.8), "#2563eb", [-0.4, 0.45, 0])
      );
      [-0.65, -0.15].forEach((x) =>
        [-0.42, 0.42].forEach((z) => {
          const wheel = kit.mesh(
            new THREE.CylinderGeometry(0.18, 0.18, 0.1, 16),
            "#1e293b",
            [x, 0.18, z]
          );
          wheel.rotation.x = Math.PI / 2;
          car.add(wheel);
        })
      );
      track.add(car);
      if (incline) {
        track.rotation.z = -0.18;
        track.position.y = 0.9;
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
        car.position.x = -5.6 + s * 2.8 * (measuring ? 2 : 1);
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
