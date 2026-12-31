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
import LineChart from "./LineChart";
import Scene3D from "./Scene3D";
import useClock from "./useClock";

const VIEW = { target: [0, 2, 0], direction: [0.1, 0.4, 1], size: [11, 8] };
const warm = (hours) => 25 + 8 * (1 - Math.exp(-hours / 4));
const cloud = (minutes) => 1 - Math.exp(-minutes / 8);
const FLASKS = [
  { x: -2.8, name: "Bình A: Hạt nảy mầm", alive: true },
  { x: 2.8, name: "Bình B: Hạt luộc chín (đối chứng)", alive: false },
];

function seeds(THREE, kit, root, x, alive) {
  for (let i = 0; i < 70; i++) {
    const a = i * 2.4;
    const r = 0.95 * Math.sqrt((i % 24) / 24);
    const p = [
      x + r * Math.cos(a),
      0.2 + Math.floor(i / 24) * 0.26,
      r * Math.sin(a),
    ];
    const seed = kit.mesh(
      new THREE.SphereGeometry(0.16, 12, 10),
      alive ? "#ca8a04" : "#a8a29e",
      p
    );
    seed.scale.y = 0.75;
    root.add(seed);
    if (alive && i % 4 === 0) {
      root.add(
        kit.rod(
          p,
          [p[0] + 0.2 * Math.cos(a), p[1] + 0.2, p[2]],
          "#f8fafc",
          0.03
        )
      );
    }
  }
}

function build3D(THREE, kit, isHeat, time) {
  const root = new THREE.Group();
  FLASKS.forEach(({ x, name, alive }) => {
    root.add(
      kit.mesh(
        new THREE.CylinderGeometry(1.2, 1.2, 2.4, 32),
        "#bae6fd",
        [x, 1.2, 0],
        0.22
      )
    );
    root.add(
      kit.label(
        alive ? "Hạt nảy mầm" : "Hạt luộc chín",
        [x, -0.4, 1.4],
        alive ? "#15803d" : "#57534e"
      )
    );
    seeds(THREE, kit, root, x, alive);
    if (isHeat) {
      const t = alive ? warm(time) : 25;
      const height = ((t - 20) / 15) * 2.4;
      root.add(
        kit.mesh(
          new THREE.CylinderGeometry(0.35, 0.35, 0.3, 20),
          "#78716c",
          [x, 2.55, 0]
        ),
        kit.rod([x, 0.9, 0], [x, 4.6, 0], "#e2e8f0", 0.13, 0.45),
        kit.rod([x, 2.2, 0], [x, 2.2 + height, 0], "#dc2626", 0.07),
        kit.label(`${t.toFixed(1)} °C`, [x, 5.1, 0], "#b91c1c")
      );
    } else {
      const turbid = alive ? cloud(time) : 0;
      const tube = x * 0.45;
      const color = new THREE.Color("#bae6fd")
        .lerp(new THREE.Color("#ffffff"), turbid)
        .getStyle();
      root.add(
        kit.rod([x, 2.4, 0], [x, 3.6, 0], "#64748b", 0.08),
        kit.rod([x, 3.6, 0], [tube, 3.6, 0], "#64748b", 0.08),
        kit.rod([tube, 3.6, 0], [tube, 1.4, 0], "#64748b", 0.08),
        kit.mesh(
          new THREE.CylinderGeometry(0.4, 0.4, 2, 24),
          color,
          [tube, 1.4, 0],
          0.35 + 0.6 * turbid
        ),
        kit.label(turbid > 0.5 ? "Vẩn đục" : "Trong", [tube, 0, 0], "#334155", 0.45)
      );
    }
  });
  return root;
}

export default function Khtn7HoHapSim({ experiment, backHref }) {
  const firstActId = experiment.activities?.[0]?.id || "ho-hap-toa-nhiet";
  const [activityId, setActivityId] = useState(firstActId);
  const [rows, setRows] = useState([]);
  const isHeat = activityId === firstActId;
  const max = isHeat ? 12 : 30;
  const clock = useClock(max, max / 8);
  const time = Math.round(clock.time * 5) / 5;

  const build = useCallback(
    (THREE, kit) => build3D(THREE, kit, isHeat, time),
    [isHeat, time]
  );
  const points = (f) =>
    Array.from({ length: 49 }, (_, i) => (i / 48) * clock.time).map((t) => [
      t,
      f(t),
    ]);

  const aliveTemp = warm(time);
  const aliveTurbid = cloud(time) > 0.5;

  const handleRecord = () => {
    setRows((prev) => [
      {
        id: Date.now(),
        mode: isHeat ? "Tỏa nhiệt (Bình cách nhiệt)" : "Thải CO₂ (Nước vôi trong)",
        time: `${Math.round(time)} ${isHeat ? "giờ" : "phút"}`,
        alive: isHeat ? `${aliveTemp.toFixed(1)} °C` : aliveTurbid ? "Vẩn đục (có CO₂)" : "Bắt đầu mờ",
        control: isHeat ? "25.0 °C (không đổi)" : "Vẫn trong suốt",
      },
      ...prev,
    ]);
  };

  return (
    <SimulationShell
      title={experiment.title}
      subtitle="Phòng thí nghiệm Sinh học 3D: đối chứng hạt đậu xanh nảy mầm với hạt đã luộc chín để kiểm chứng độc lập sự tỏa nhiệt và sự thải khí CO₂."
      badge="KHTN 7 • Sinh học 3D"
      backHref={backHref}
      activities={experiment.activities}
      activeActivityId={activityId}
      onActivityChange={(id) => {
        setActivityId(id);
        clock.reset();
      }}
      isRunning={clock.running}
      onToggleRun={clock.toggle}
      onRecord={handleRecord}
      onReset={clock.reset}
      safetyNote={experiment.safetyNote}
      controls={
        <ParamSlider
          label="Thời gian ủ mẫu"
          value={Math.round(time)}
          min={0}
          max={max}
          unit={isHeat ? "giờ" : "phút"}
          onChange={clock.setTime}
        />
      }
      metrics={
        <MetricGrid columns={3}>
          <MetricCard
            label="Bình A (Hạt nảy mầm)"
            value={isHeat ? aliveTemp.toFixed(1) : aliveTurbid ? "Vẩn đục" : "Trong"}
            unit={isHeat ? "°C" : ""}
            tone="primary"
          />
          <MetricCard
            label="Bình B (Đối chứng)"
            value={isHeat ? "25.0" : "Trong suốt"}
            unit={isHeat ? "°C" : ""}
            subtext="Hạt đã luộc chín"
            tone="default"
          />
          <MetricCard
            label={isHeat ? "Độ tăng nhiệt Δt" : "Kết luận CO₂"}
            value={
              isHeat
                ? `+${(aliveTemp - 25).toFixed(1)}`
                : aliveTurbid
                  ? "Có CO₂ ✓"
                  : "Chờ dẫn khí"
            }
            unit={isHeat ? "°C" : ""}
            tone="orange"
          />
        </MetricGrid>
      }
      bottomPanel={
        <div className="space-y-4">
          {isHeat && (
            <LineChart
              series={[
                { name: "Hạt nảy mầm", color: "#16a34a", points: points(warm) },
                { name: "Hạt luộc chín", color: "#78716c", points: points(() => 25) },
              ]}
              xMin={0}
              xMax={12}
              yMin={20}
              yMax={36}
              xLabel="Thời gian (giờ)"
              yLabel="°C"
            />
          )}
          <SafetyBanner variant="info" title="Nguyên tắc đối chứng khoa học">
            {isHeat
              ? "Nhiệt kế trong bình cách nhiệt chỉ kiểm chứng một dấu hiệu: hô hấp tế bào tỏa nhiệt (không dùng nhiệt kế để kết luận có khí CO₂)."
              : "Nước vôi trong Ca(OH)₂ vẩn đục (tạo CaCO₃) chỉ kiểm chứng một dấu hiệu: hạt nảy mầm thải khí CO₂ (không dùng để đo nhiệt độ)."}
          </SafetyBanner>
          <MeasurementTable
            columns={[
              { key: "mode", label: "Thí nghiệm" },
              { key: "time", label: "Thời gian", align: "center" },
              { key: "alive", label: "Bình A (Nảy mầm)" },
              { key: "control", label: "Bình B (Đối chứng)" },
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
      <Scene3D build={build} view={VIEW} label="Mô hình 3D hô hấp tế bào" />
    </SimulationShell>
  );
}
