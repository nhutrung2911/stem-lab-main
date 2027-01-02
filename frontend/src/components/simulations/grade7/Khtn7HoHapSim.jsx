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

const VIEW = { target: [0, 2.2, 0], direction: [0.12, 0.42, 1], size: [11.5, 8.2] };
const warm = (hours) => 25 + 8 * (1 - Math.exp(-hours / 4));
const cloud = (minutes) => 1 - Math.exp(-minutes / 8);
const FLASKS = [
  { x: -3.0, name: "Bình A: Hạt nảy mầm", alive: true },
  { x: 3.0, name: "Bình B: Hạt luộc chín (đối chứng)", alive: false },
];

function seeds(THREE, kit, root, x, alive) {
  for (let i = 0; i < 72; i += 1) {
    const a = i * 2.39996;
    const r = 0.88 * Math.sqrt((i % 24) / 24);
    const p = [
      x + r * Math.cos(a),
      0.22 + Math.floor(i / 24) * 0.25,
      r * Math.sin(a),
    ];
    const seed = kit.mesh(
      new THREE.SphereGeometry(0.15, 12, 10),
      alive ? "#65a30d" : "#a8a29e",
      p
    );
    seed.scale.set(1.15, 0.72, 0.9);
    root.add(seed);
    if (alive && i % 3 === 0) {
      root.add(
        kit.rod(
          p,
          [p[0] + 0.18 * Math.cos(a), p[1] + 0.22, p[2] + 0.14 * Math.sin(a)],
          "#fefce8",
          0.032
        )
      );
    }
  }
}

function build3D(THREE, kit, isHeat, time) {
  const root = new THREE.Group();
  root.add(kit.labTable(11.5, 5.2, 0));

  // Giá gỗ đựng 2 ống nghiệm nước vôi trong ở giữa khi khảo sát CO₂
  if (!isHeat) {
    root.add(
      kit.wood(new THREE.BoxGeometry(3.4, 0.16, 1.15), "#92400e", [0, 0.08, 0]),
      kit.wood(new THREE.BoxGeometry(3.4, 0.14, 1.05), "#b45309", [0, 1.55, 0]),
      kit.wood(new THREE.CylinderGeometry(0.08, 0.08, 1.5, 12), "#78350f", [-1.52, 0.82, 0]),
      kit.wood(new THREE.CylinderGeometry(0.08, 0.08, 1.5, 12), "#78350f", [1.52, 0.82, 0])
    );
  }

  FLASKS.forEach(({ x, alive }) => {
    seeds(THREE, kit, root, x, alive);
    root.add(
      kit.label(
        alive ? "Hạt đậu nảy mầm" : "Hạt luộc chín (đối chứng)",
        [x, -0.45, 1.55],
        alive ? "#15803d" : "#57534e"
      )
    );

    if (isHeat) {
      // Bình giữ nhiệt (cách nhiệt) hai lớp vỏ thép không gỉ mở nửa mặt trước để nhìn thấy hạt
      root.add(
        kit.metal(
          new THREE.CylinderGeometry(1.26, 1.26, 2.5, 36, 1, true, Math.PI * 0.25, Math.PI * 1.5),
          alive ? "#0f766e" : "#475569",
          [x, 1.28, 0],
          0.26
        ),
        kit.glass(new THREE.CylinderGeometry(1.16, 1.16, 2.45, 32), "#e0f2fe", [x, 1.25, 0], 0.26),
        kit.metal(new THREE.CylinderGeometry(1.28, 1.28, 0.18, 36), "#cbd5e1", [x, 0.09, 0], 0.2),
        kit.metal(new THREE.CylinderGeometry(0.85, 1.26, 0.32, 36), "#cbd5e1", [x, 2.62, 0], 0.2),
        // Nút bông gòn trắng bịt kín cổ bình
        kit.mesh(new THREE.SphereGeometry(0.55, 18, 14), "#f8fafc", [x, 2.8, 0])
      );
      const t = alive ? warm(time) : 25;
      const ratio = (t - 20) / 16;
      root.add(
        kit.thermometer({ bottomY: 0.95, topY: 4.85, ratio, x, z: 0 }),
        kit.label(`${t.toFixed(1)} °C`, [x, 5.3, 0], alive ? "#b91c1c" : "#475569")
      );
    } else {
      // Bình tam giác thủy tinh kín nút cao su + ống thủy tinh cong dẫn khí vào ống nghiệm Ca(OH)₂
      root.add(
        kit.flask({ radius: 1.22, height: 2.55, liquidRatio: 0, position: [x, 0.02, 0] }),
        kit.mesh(new THREE.CylinderGeometry(0.42, 0.36, 0.42, 24), "#1e293b", [x, 2.62, 0])
      );
      const turbid = alive ? cloud(time) : 0;
      const tubeX = x > 0 ? 0.78 : -0.78;
      const color = new THREE.Color("#bae6fd")
        .lerp(new THREE.Color("#f8fafc"), turbid)
        .getStyle();

      // Ống dẫn khí uốn cong mượt bằng CatmullRomCurve3
      const pipeCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(x, 2.75, 0),
        new THREE.Vector3(x, 3.65, 0),
        new THREE.Vector3((x + tubeX) / 2, 3.8, 0),
        new THREE.Vector3(tubeX, 3.55, 0),
        new THREE.Vector3(tubeX, 0.72, 0),
      ]);
      root.add(
        kit.glass(new THREE.TubeGeometry(pipeCurve, 32, 0.075, 10, false), "#e2e8f0", [0, 0, 0], 0.65),
        // Ống nghiệm borosilicate chứa dung dịch nước vôi trong
        kit.glass(new THREE.CylinderGeometry(0.36, 0.36, 2.25, 28), "#f0f9ff", [tubeX, 1.32, 0], 0.36),
        kit.mesh(
          new THREE.CylinderGeometry(0.32, 0.32, 1.45, 24),
          color,
          [tubeX, 0.96, 0],
          0.38 + 0.58 * turbid
        ),
        kit.label(
          turbid > 0.5 ? "Nước vôi vẩn đục (CaCO₃)" : "Nước vôi trong",
          [tubeX, 2.85, 0.5],
          turbid > 0.5 ? "#0f766e" : "#475569",
          0.42
        )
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
        alive: isHeat
          ? `${aliveTemp.toFixed(1)} °C`
          : aliveTurbid
            ? "Vẩn đục (có CO₂)"
            : "Bắt đầu mờ",
        control: isHeat ? "25.0 °C (không đổi)" : "Vẫn trong suốt",
      },
      ...prev,
    ]);
  };

  return (
    <SimulationShell
      title={experiment.title}
      subtitle="Phòng thí nghiệm Sinh học 3D: đối chứng hạt đậu xanh nảy mầm với hạt đã luộc chín trong bình giữ nhiệt và hệ bình kín sục nước vôi trong Ca(OH)₂."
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
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
        <div className="md:col-span-8">
          <Scene3D build={build} view={VIEW} label="Mô hình 3D hô hấp tế bào" />
        </div>

        {/* Cận cảnh mẫu vật thật trong hai bình đối chứng */}
        <div className="flex flex-col justify-between gap-2.5 rounded-2xl border border-slate-200 bg-slate-900 p-3 md:col-span-4">
          <p className="text-center text-[11px] font-bold uppercase tracking-wide text-slate-300">
            Cận cảnh mẫu hạt thực nghiệm
          </p>

          <div className="overflow-hidden rounded-xl border border-emerald-500/40 bg-slate-950">
            <div
              role="img"
              aria-label="Ảnh cận cảnh hạt đậu xanh đang nảy mầm"
              className="h-28 w-full bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('/images/simulations/germinating-mung-beans.jpg')",
              }}
            />
            <div className="flex items-center justify-between px-2.5 py-1.5 text-[11px]">
              <span className="font-bold text-emerald-400">
                Bình A: Hạt sống nảy mầm
              </span>
              <span className="font-extrabold text-white">
                {isHeat
                  ? `${aliveTemp.toFixed(1)} °C`
                  : aliveTurbid
                    ? "CO₂: Đục"
                    : "Đang ủ"}
              </span>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-slate-700 bg-slate-950">
            <div
              role="img"
              aria-label="Mẫu đối chứng hạt đậu đã luộc chín"
              className="h-24 w-full bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('/images/simulations/germinating-mung-beans.jpg')",
                filter: "grayscale(0.88) sepia(0.35) brightness(0.78)",
              }}
            />
            <div className="flex items-center justify-between px-2.5 py-1.5 text-[11px]">
              <span className="font-semibold text-slate-400">
                Bình B: Hạt luộc chín
              </span>
              <span className="font-bold text-slate-300">
                {isHeat ? "25.0 °C" : "Trong suốt"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </SimulationShell>
  );
}
