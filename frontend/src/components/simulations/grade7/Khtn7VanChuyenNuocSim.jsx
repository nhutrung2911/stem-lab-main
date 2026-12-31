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
import useClock from "./useClock";

const VIEW = { target: [0, 2.3, 0], direction: [0.1, 0.45, 1], size: [13.5, 7] };
const LOWER_MIN = 3;
const UPPER_MIN = 12;

const mix = (THREE, from, to, t) =>
  new THREE.Color(from)
    .lerp(new THREE.Color(to), Math.max(0, Math.min(1, t)))
    .getStyle();

function leaf(THREE, kit, position, scale = 1) {
  const m = kit.mesh(new THREE.SphereGeometry(0.6, 20, 12), "#22c55e", position);
  m.scale.set(scale, 0.12 * scale, 0.6 * scale);
  return m;
}

function buildStem(THREE, kit, t, cut) {
  const root = new THREE.Group();
  const progress = t / 6;
  root.add(
    kit.mesh(
      new THREE.CylinderGeometry(1.1, 0.9, 1.8, 32),
      "#bae6fd",
      [-1.5, 0.9, 0],
      0.25
    ),
    kit.mesh(
      new THREE.CylinderGeometry(0.98, 0.88, 1.2, 32),
      "#ef4444",
      [-1.5, 0.65, 0],
      0.45
    ),
    kit.rod([-1.5, 0.2, 0], [-1.5, 4, 0], "#4ade80", 0.16, 0.6),
    kit.rod(
      [-1.5, 0.2, 0],
      [-1.5, 0.2 + 3.8 * Math.min(1, progress * 2), 0],
      "#dc2626",
      0.06
    ),
    leaf(THREE, kit, [-2.2, 2.6, 0]),
    leaf(THREE, kit, [-0.8, 3.1, 0]),
    kit.mesh(new THREE.SphereGeometry(0.3, 20, 16), "#facc15", [-1.5, 4.3, 0])
  );
  const petal = mix(THREE, "#ffffff", "#f43f5e", (progress - 0.3) / 0.7);
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const m = kit.mesh(
      new THREE.SphereGeometry(0.45, 16, 12),
      petal,
      [-1.5 + 0.6 * Math.cos(a), 4.2, 0.6 * Math.sin(a)]
    );
    m.scale.set(1, 0.3, 0.65);
    m.rotation.y = -a;
    root.add(m);
  }
  if (cut) {
    const slice = new THREE.Group();
    slice.add(kit.mesh(new THREE.CylinderGeometry(1.4, 1.4, 0.3, 40), "#bbf7d0"));
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI) / 5;
      slice.add(
        kit.mesh(
          new THREE.CylinderGeometry(0.17, 0.17, 0.34, 16),
          mix(THREE, "#e7e5e4", "#dc2626", progress * 2),
          [0.8 * Math.cos(a), 0.02, 0.8 * Math.sin(a)]
        )
      );
    }
    slice.position.set(2.6, 2.2, 0);
    slice.rotation.x = 1;
    root.add(
      slice,
      kit.label("Lát cắt ngang: bó mạch gỗ nhuộm màu", [2.4, 4.2, 0], "#b91c1c", 0.45)
    );
  }
  return root;
}

function buildLeafTest(THREE, kit, t) {
  const root = new THREE.Group();
  [
    ["Mặt trên", -4.3, UPPER_MIN],
    ["Mặt dưới", -1.8, LOWER_MIN],
  ].forEach(([name, x, need]) => {
    root.add(leaf(THREE, kit, [x, 2.4, 0], 1.9));
    root.add(
      kit.mesh(
        new THREE.BoxGeometry(0.9, 0.08, 0.6),
        mix(THREE, "#2563eb", "#f9a8d4", t / need),
        [x, 2.6, 0]
      )
    );
    root.add(kit.label(name, [x, 3.4, 0], "#334155", 0.45));
  });
  [
    ["Cành có lá", 1.6, true],
    ["Cành bỏ lá (đối chứng)", 4.4, false],
  ].forEach(([name, x, leaves]) => {
    root.add(
      kit.mesh(new THREE.CylinderGeometry(0.8, 0.6, 1, 24), "#c2410c", [x, 0.5, 0]),
      kit.rod([x, 1, 0], [x, 3.6, 0], "#65a30d", 0.09),
      kit.mesh(new THREE.SphereGeometry(1.25, 28, 20), "#e0f2fe", [x, 2.8, 0], 0.18),
      kit.label(name, [x, 4.6, 0], "#334155", 0.45)
    );
    if (leaves) {
      [
        [-0.55, 2.4],
        [0.55, 2.9],
        [-0.4, 3.4],
      ].forEach(([dx, y]) => root.add(leaf(THREE, kit, [x + dx, y, 0], 0.9)));
      for (let i = 0; i < Math.round((t / 30) * 60); i++) {
        const a = i * 2.4;
        const h = -0.7 + ((i * 0.37) % 1.4);
        const r = Math.sqrt(1.25 ** 2 - h * h);
        root.add(
          kit.mesh(new THREE.SphereGeometry(0.06, 8, 6), "#0ea5e9", [
            x + r * Math.cos(a),
            2.8 + h,
            r * Math.sin(a),
          ])
        );
      }
    }
  });
  return root;
}

export default function Khtn7VanChuyenNuocSim({ experiment, backHref }) {
  const firstActId =
    experiment.activities?.[0]?.id || "van-chuyen-nuoc-mach-go";
  const [activityId, setActivityId] = useState(firstActId);
  const [cut, setCut] = useState(false);
  const [rows, setRows] = useState([]);
  const isStem = activityId === firstActId;
  const max = isStem ? 6 : 30;
  const clock = useClock(max, max / 10);
  const time = Math.round(clock.time * 5) / 5;

  const build = useCallback(
    (THREE, kit) =>
      isStem ? buildStem(THREE, kit, time, cut) : buildLeafTest(THREE, kit, time),
    [isStem, time, cut]
  );

  const handleRecord = () => {
    if (isStem) {
      setRows((prev) => [
        {
          id: Date.now(),
          mode: "Vận chuyển nước ở thân",
          time: `${time.toFixed(1)} giờ`,
          result:
            time >= 3
              ? `Cánh hoa nhuộm hồng${cut ? " • Lát cắt thấy mạch gỗ đỏ" : ""}`
              : "Nước màu đang dâng lên theo mạch gỗ",
        },
        ...prev,
      ]);
    } else {
      setRows((prev) => [
        {
          id: Date.now(),
          mode: "Thoát hơi nước ở lá",
          time: `${Math.round(time)} phút`,
          result: `Mặt dưới: ${time >= LOWER_MIN ? "Hồng" : "Xanh"} • Mặt trên: ${time >= UPPER_MIN ? "Hồng" : "Xanh"}`,
        },
        ...prev,
      ]);
    }
  };

  return (
    <SimulationShell
      title={experiment.title}
      subtitle="Phòng thí nghiệm Sinh học 3D: tách biệt hoạt động minh họa vận chuyển nước qua mạch gỗ ở thân và khảo sát sự thoát hơi nước qua hai mặt lá."
      badge="KHTN 7 • Sinh học 3D"
      backHref={backHref}
      activities={experiment.activities}
      activeActivityId={activityId}
      onActivityChange={(id) => {
        setActivityId(id);
        clock.reset();
        setCut(false);
      }}
      isRunning={clock.running}
      onToggleRun={clock.toggle}
      onRecord={handleRecord}
      onReset={() => {
        clock.reset();
        setCut(false);
      }}
      safetyNote={experiment.safetyNote}
      controls={
        <>
          <ParamSlider
            label="Thời gian quan sát"
            value={Math.round(time)}
            min={0}
            max={max}
            unit={isStem ? "giờ" : "phút"}
            onChange={clock.setTime}
          />
          {isStem && (
            <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-border bg-background px-3 py-2 text-xs font-semibold text-text-primary">
              <input
                type="checkbox"
                checked={cut}
                onChange={(e) => setCut(e.target.checked)}
                className="accent-primary"
              />
              Cắt ngang thân soi bó mạch gỗ dưới kính lúp
            </label>
          )}
        </>
      }
      metrics={
        isStem ? (
          <MetricGrid columns={3}>
            <MetricCard
              label="Thời gian cắm cành"
              value={time.toFixed(1)}
              unit="giờ"
              tone="sky"
            />
            <MetricCard
              label="Màu cánh hoa"
              value={time >= 4 ? "Hồng đậm" : time >= 1.5 ? "Hồng nhạt" : "Trắng"}
              tone="rose"
            />
            <MetricCard
              label="Lát cắt thân"
              value={cut ? "Bó mạch gỗ đỏ" : "Chưa cắt"}
              tone="primary"
            />
          </MetricGrid>
        ) : (
          <MetricGrid columns={3}>
            <MetricCard
              label="Giấy CoCl₂ mặt trên"
              value={time >= UPPER_MIN ? "Hồng" : time > 0 ? "Đang đổi" : "Xanh lam"}
              subtext="Ít khí khổng hơn"
              tone="sky"
            />
            <MetricCard
              label="Giấy CoCl₂ mặt dưới"
              value={time >= LOWER_MIN ? "Hồng ✓" : time > 0 ? "Đang đổi" : "Xanh lam"}
              subtext="Đổi màu nhanh hơn"
              tone="rose"
            />
            <MetricCard
              label="Túi bọc cành có lá"
              value={time >= 5 ? "Đọng nhiều giọt nước" : "Chưa rõ"}
              subtext="Cành bỏ lá: khô ráo"
              tone="primary"
            />
          </MetricGrid>
        )
      }
      bottomPanel={
        <div className="space-y-4">
          <SafetyBanner variant="info" title="Phân biệt hai hiện tượng">
            {isStem
              ? "Cắm cành hoa vào nước màu chỉ dùng để minh họa con đường vận chuyển nước đi lên theo mạch gỗ ở thân (không dùng để đo sự thoát hơi nước)."
              : "Giấy CoCl₂ ở mặt dưới lá chuyển sang hồng nhanh hơn mặt trên vì mặt dưới thường có nhiều khí khổng hơn. Cành có lá làm đọng nhiều giọt nước trong túi nylon."}
          </SafetyBanner>
          <MeasurementTable
            columns={[
              { key: "mode", label: "Hoạt động" },
              { key: "time", label: "Thời gian", align: "center" },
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
      <Scene3D
        build={build}
        view={VIEW}
        label="Mô hình 3D vận chuyển và thoát hơi nước"
      />
    </SimulationShell>
  );
}
