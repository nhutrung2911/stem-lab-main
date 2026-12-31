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

const VIEW = { target: [0, 2.25, 0], direction: [0.12, 0.45, 1], size: [13.5, 7.2] };
const LOWER_MIN = 3;
const UPPER_MIN = 12;

const mix = (THREE, from, to, t) =>
  new THREE.Color(from)
    .lerp(new THREE.Color(to), Math.max(0, Math.min(1, t)))
    .getStyle();

function sculptedLeaf(THREE, kit, position, scale = 1, rotY = 0) {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(0.45, 0.25, 0.48, 0.85, 0, 1.25);
  shape.bezierCurveTo(-0.48, 0.85, -0.45, 0.25, 0, 0);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.03,
    bevelEnabled: true,
    bevelThickness: 0.01,
    bevelSize: 0.01,
    bevelSegments: 2,
  });
  geo.rotateX(-Math.PI / 2);
  const m = kit.mesh(geo, "#16a34a", position);
  m.scale.setScalar(scale);
  m.rotation.y = rotY;
  return m;
}

function buildStem(THREE, kit, t, cut) {
  const root = new THREE.Group();
  root.add(kit.labTable(11.5, 5.2, 0));

  const progress = t / 6;
  // Cốc thủy tinh borosilicate chứa nước pha màu đỏ thực phẩm
  root.add(
    kit.beaker({
      radius: 1.05,
      height: 2.05,
      liquidRatio: 0.65,
      liquidColor: "#ef4444",
      liquidOpacity: 0.56,
      position: [-1.5, 0.01, 0],
    }),
    // Thân cây bán trong suốt lộ rõ mạch dẫn màu đỏ dâng lên
    kit.glass(new THREE.CylinderGeometry(0.15, 0.17, 3.8, 20), "#4ade80", [-1.5, 2.05, 0], 0.58),
    kit.rod(
      [-1.5, 0.18, 0],
      [-1.5, 0.18 + 3.8 * Math.min(1, progress * 1.9), 0],
      "#dc2626",
      0.06
    ),
    sculptedLeaf(THREE, kit, [-1.62, 2.55, 0], 0.95, 1.35),
    sculptedLeaf(THREE, kit, [-1.38, 3.05, 0], 0.85, -1.25),
    // Đài hoa xanh + nhụy vàng
    kit.mesh(new THREE.ConeGeometry(0.32, 0.35, 16), "#15803d", [-1.5, 3.92, 0]),
    kit.mesh(new THREE.SphereGeometry(0.28, 20, 16), "#eab308", [-1.5, 4.25, 0])
  );

  // 2 tầng 16 cánh hoa cúc trắng nhuộm dần sắc hồng đỏ theo thời gian
  const petalColor = mix(THREE, "#f8fafc", "#e11d48", (progress - 0.25) / 0.75);
  for (let layer = 0; layer < 2; layer += 1) {
    const count = 8;
    for (let i = 0; i < count; i += 1) {
      const a = (i * Math.PI * 2) / count + layer * 0.39;
      const r = layer === 0 ? 0.62 : 0.45;
      const p = kit.mesh(
        new THREE.SphereGeometry(0.42, 16, 12),
        petalColor,
        [-1.5 + r * Math.cos(a), 4.18 + layer * 0.12, r * Math.sin(a)]
      );
      p.scale.set(1.1, 0.22, 0.55);
      p.rotation.y = -a;
      p.rotation.z = layer === 0 ? 0.18 : 0.32;
      root.add(p);
    }
  }

  // Lát cắt ngang thân phóng đại đặt trên đĩa kính soi bó mạch gỗ
  if (cut) {
    const slice = new THREE.Group();
    slice.add(
      kit.mesh(new THREE.CylinderGeometry(1.45, 1.45, 0.26, 44), "#15803d"),
      kit.mesh(new THREE.CylinderGeometry(1.36, 1.36, 0.28, 44), "#bbf7d0"),
      kit.mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.29, 32), "#ecfccb")
    );
    for (let i = 0; i < 12; i += 1) {
      const a = (i * Math.PI * 2) / 12;
      slice.add(
        kit.mesh(
          new THREE.CylinderGeometry(0.14, 0.14, 0.32, 16),
          mix(THREE, "#d6d3d1", "#dc2626", progress * 2),
          [0.92 * Math.cos(a), 0.01, 0.92 * Math.sin(a)]
        )
      );
    }
    slice.position.set(2.55, 2.25, 0);
    slice.rotation.x = 1.05;
    root.add(
      slice,
      kit.label("Lát cắt ngang: 12 bó mạch gỗ nhuộm đỏ", [2.55, 4.15, 0], "#b91c1c", 0.45)
    );
  }
  return root;
}

function buildLeafTest(THREE, kit, t) {
  const root = new THREE.Group();
  root.add(kit.labTable(13.5, 5.2, 0));

  // Thí nghiệm 1: So sánh giấy tẩm CoCl₂ kẹp dưới lam kính ở mặt trên & mặt dưới lá
  [
    ["Mặt trên lá", -4.4, UPPER_MIN],
    ["Mặt dưới lá", -1.8, LOWER_MIN],
  ].forEach(([name, x, need]) => {
    root.add(
      sculptedLeaf(THREE, kit, [x, 0.15, -1.15], 1.85, 0),
      kit.mesh(
        new THREE.BoxGeometry(0.85, 0.04, 0.58),
        mix(THREE, "#2563eb", "#f472b6", t / need),
        [x, 0.24, 0]
      ),
      kit.glass(new THREE.BoxGeometry(1.18, 0.05, 0.86), "#e0f2fe", [x, 0.29, 0], 0.42),
      kit.label(name, [x, 1.35, 0], "#334155", 0.45)
    );
  });

  // Thí nghiệm 2: Hai chậu đất nung đối chứng bọc túi nylon trong
  [
    ["Cành có lá", 1.75, true],
    ["Cành bỏ lá (đối chứng)", 4.65, false],
  ].forEach(([name, x, leaves]) => {
    // Chậu gốm đất nung + đất ẩm
    const potPts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.62, 0),
      new THREE.Vector2(0.82, 1.02),
      new THREE.Vector2(0.9, 1.15),
      new THREE.Vector2(0.76, 1.15),
    ];
    root.add(
      kit.mesh(new THREE.LatheGeometry(potPts, 32), "#c2410c", [x, 0, 0]),
      kit.mesh(new THREE.CylinderGeometry(0.74, 0.72, 0.12, 24), "#451a03", [x, 0.98, 0]),
      kit.rod([x, 1.0, 0], [x, 3.65, 0], "#65a30d", 0.085),
      // Túi nylon trong suốt bọc kín phần cành + dây buộc ở cổ túi
      kit.glass(new THREE.SphereGeometry(1.28, 32, 24), "#e0f2fe", [x, 2.85, 0], 0.2),
      kit.mesh(new THREE.TorusGeometry(0.24, 0.04, 10, 20), "#f59e0b", [x, 1.62, 0]).rotateX(Math.PI / 2),
      kit.label(name, [x, 4.65, 0], "#334155", 0.45)
    );
    if (leaves) {
      [
        [-0.08, 2.25, 1.2],
        [0.08, 2.75, -1.2],
        [-0.05, 3.25, 0.5],
      ].forEach(([dx, y, rot]) =>
        root.add(sculptedLeaf(THREE, kit, [x + dx, y, 0], 0.85, rot))
      );
      // Các giọt nước ngưng tụ lấp lánh bên trong túi nylon
      for (let i = 0; i < Math.round((t / 30) * 65); i += 1) {
        const a = i * 2.39996;
        const h = -0.75 + ((i * 0.37) % 1.5);
        const r = Math.sqrt(Math.max(0.05, 1.26 ** 2 - h * h));
        root.add(
          kit.glass(new THREE.SphereGeometry(0.06, 10, 8), "#38bdf8", [
            x + r * Math.cos(a),
            2.85 + h,
            r * Math.sin(a),
          ], 0.78)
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
