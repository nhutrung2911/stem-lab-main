"use client";

import { useCallback, useState } from "react";
import {
  SimulationShell,
  ParamSlider,
  MetricCard,
  MetricGrid,
  MeasurementTable,
  SafetyBanner,
} from "@/components/simulations/common";
import Scene3D from "./Scene3D";

const ACTIVITIES = [
  {
    id: "phan-xa",
    title: "Phản xạ ánh sáng",
    description:
      "Kéo nguồn sáng (hoặc dùng thanh trượt) để đổi góc tới, rồi so sánh mặt gương phẳng với mặt nhám.",
  },
  {
    id: "anh",
    title: "Ảnh qua gương phẳng",
    description:
      "Đổi khoảng cách từ cây nến đến gương và đặt màn chắn tại vị trí ảnh để kiểm tra.",
  },
];

const STEPS = [
  "Chiếu tia tới SI vào điểm I trên gương, xác định pháp tuyến IN.",
  "Đổi góc tới i, đọc góc phản xạ i' và ghi số liệu.",
  "Chuyển sang mặt nhám để quan sát phản xạ khuếch tán.",
  "Di chuyển cây nến, so sánh khoảng cách d và d'.",
  "Đặt màn chắn tại vị trí ảnh để xem có hứng được ảnh không.",
];

const rad = (deg) => (deg * Math.PI) / 180;
const R = 4.5; // bán kính bảng chia độ
const TILTS = [-14, 9, -5, 13, -10]; // độ nghiêng từng phần mặt nhám
const at = (deg, radius) => [radius * Math.sin(rad(deg)), radius * Math.cos(rad(deg)), 0];

function buildReflection(THREE, kit, angle, rough) {
  const { mesh, rod, dashed, arrow, label } = kit;
  const root = new THREE.Group();

  if (rough) {
    TILTS.forEach((tilt, k) => {
      const x = (k - 2) * 1.6;
      const d = [Math.sin(rad(angle)), -Math.cos(rad(angle))];
      const n = [Math.sin(rad(tilt)), Math.cos(rad(tilt))];
      const dot = d[0] * n[0] + d[1] * n[1];
      const r = [d[0] - 2 * dot * n[0], d[1] - 2 * dot * n[1]];
      const start = [x - d[0] * 4, -d[1] * 4, 0];
      const end = [x + r[0] * 4, r[1] * 4, 0];
      const tile = mesh(new THREE.BoxGeometry(1.4, 0.18, 2), "#64748b", [x, -0.09, 0]);
      tile.rotation.z = -rad(tilt);
      root.add(
        tile,
        rod(start, [x, 0, 0], "#dc2626"),
        arrow(start, [x, 0, 0], "#dc2626"),
        rod([x, 0, 0], end, "#f97316"),
        arrow([x, 0, 0], end, "#f97316"),
        dashed([x, 0, 0], [x + n[0] * 1.2, n[1] * 1.2, 0], "#475569"),
      );
    });
    return root;
  }

  root.add(mesh(new THREE.BoxGeometry(11, 0.2, 4), "#bae6fd", [0, -0.1, 0]));
  const board = mesh(new THREE.CircleGeometry(R, 64, 0, Math.PI), "#f1f5f9", [0, 0, -0.08], 0.85);
  root.add(board);
  for (let d = -90; d <= 90; d += 10) {
    root.add(rod(at(d, R - 0.22), at(d, R), "#94a3b8", 0.015));
    if (d !== 0 && d % 30 === 0 && Math.abs(d) < 90) root.add(label(`${Math.abs(d)}°`, at(d, R + 0.35), "#64748b", 0.4));
  }
  const source = at(-angle, R);
  const out = at(angle, R);
  root.add(
    dashed([0, 0, 0], [0, R + 0.2, 0], "#475569"),
    rod(source, [0, 0, 0], "#dc2626"),
    arrow(source, [0, 0, 0], "#dc2626"),
    rod([0, 0, 0], out, "#dc2626"),
    arrow([0, 0, 0], out, "#dc2626"),
    label("N", [0, R + 0.5, 0]),
    label("I", [0, -0.5, 2.1]),
    label("S", [source[0] - 0.35, source[1] + 0.35, 0]),
    label("R", [out[0] + 0.35, out[1] + 0.35, 0]),
  );
  const lamp = mesh(new THREE.SphereGeometry(0.28, 20, 16), "#1e293b", source);
  lamp.name = "lamp";
  root.add(lamp);
  if (angle > 0) {
    [[1.3, -1, "#0284c7", "i"], [1.7, 1, "#7c3aed", "i'"]].forEach(([radius, side, color, text]) => {
      const points = Array.from({ length: 25 }, (_, k) => at((side * angle * k) / 24, radius));
      points.slice(1).forEach((point, k) => root.add(rod(points[k], point, color, 0.025)));
      root.add(label(text, at((side * angle) / 2, radius + 0.4), color));
    });
  }
  return root;
}

// 1 đơn vị 3D = 4 cm
function buildImage(THREE, kit, distance, screen) {
  const { mesh, rod, dashed, label } = kit;
  const root = new THREE.Group();
  const x = distance / 4;
  const flame = [-x, 2.4, 0];
  const image = [x, 2.4, 0];

  root.add(
    mesh(new THREE.BoxGeometry(14.5, 0.1, 4), "#e2e8f0", [0, -0.05, 0]),
    mesh(new THREE.BoxGeometry(0.1, 5, 3.6), "#7dd3fc", [0, 2.5, 0], 0.35),
    label("Gương phẳng", [0, 5.4, 0]),
    mesh(new THREE.SphereGeometry(0.35, 20, 16), "#0284c7", [-7, 4, 0]),
    label("Mắt", [-7, 4.8, 0]),
    label(`d = ${distance} cm`, [-x / 2 - 0.2, -0.1, 2.4]),
    label(`d' = ${distance} cm`, [x / 2 + 0.6, -0.6, 2.4]),
  );

  const candle = (position, opacity) => {
    const body = mesh(new THREE.CylinderGeometry(0.28, 0.28, 2, 24), "#fbbf24", [position, 1, 0], opacity);
    const fire = mesh(new THREE.ConeGeometry(0.2, 0.55, 16), "#f97316", [position, 2.4, 0], opacity);
    root.add(body, fire);
  };
  candle(-x, 1);
  if (screen) {
    root.add(
      mesh(new THREE.BoxGeometry(0.1, 3.4, 2.4), "#ffffff", [x, 1.7, 0]),
      label("Màn chắn: không có ảnh", [x, 4, 0], "#be123c", 0.45),
    );
  } else {
    candle(x, 0.35);
  }

  // Hai tia từ ngọn nến phản xạ tới mắt, đường kéo dài đi qua ảnh
  [3.8, 4.2].forEach((eyeY) => {
    const hit = [0, eyeY + ((2.4 - eyeY) * 7) / (x + 7), 0];
    root.add(
      rod(flame, hit, "#dc2626", 0.025),
      rod(hit, [-7, eyeY, 0], "#dc2626", 0.025),
      dashed(hit, image, "#dc2626"),
    );
  });
  return root;
}

const VIEWS = {
  "phan-xa": { target: [0, 2, 0], direction: [0.25, 0.3, 1], size: [12, 7] },
  anh: { target: [-0.3, 2.3, 0], direction: [0.2, 0.4, 1], size: [16, 8] },
};

function MirrorStage({ activity, angle, rough, maxAngle, distance, screen, onAngle }) {
  const build = useCallback(
    (THREE, kit) =>
      activity === "phan-xa"
        ? buildReflection(THREE, kit, angle, rough)
        : buildImage(THREE, kit, distance, screen),
    [activity, angle, rough, distance, screen],
  );
  const drag = {
    name: "lamp",
    onDrag: (point) => {
      const degrees = (Math.atan2(-point.x, Math.max(0.01, point.y)) * 180) / Math.PI;
      onAngle(Math.round(Math.min(maxAngle, Math.max(0, degrees))));
    },
  };

  return (
    <>
      <Scene3D
        build={build}
        view={VIEWS[activity]}
        drag={drag}
        label={activity === "phan-xa" ? `Tia sáng tới gương với góc tới ${angle} độ` : `Cây nến cách gương ${distance} cm`}
      />
      {activity === "phan-xa" && !rough && (
        <p className="text-center text-xs text-text-muted">Kéo đèn S để đổi góc tới.</p>
      )}
    </>
  );
}

export default function Khtn7GuongPhangSim({ experiment, backHref }) {
  const [activity, setActivity] = useState("phan-xa");
  const [angle, setAngle] = useState(40);
  const [rough, setRough] = useState(false);
  const [distance, setDistance] = useState(12);
  const [screen, setScreen] = useState(false);
  const [rows, setRows] = useState([]);
  const [step, setStep] = useState(0);

  const isReflection = activity === "phan-xa";
  const maxAngle = rough ? 60 : 80;

  const record = () =>
    setRows((prev) => [
      ...prev,
      { id: (prev.at(-1)?.id ?? 0) + 1, i: angle, r: angle },
    ]);

  const reset = () => {
    setAngle(40);
    setRough(false);
    setDistance(12);
    setScreen(false);
    setRows([]);
    setStep(0);
  };

  const toggle = (label, checked, onChange) => (
    <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold sm:text-sm">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="accent-primary" />
      {label}
    </label>
  );

  return (
    <SimulationShell
      title={experiment.title}
      subtitle={experiment.description}
      badge="KHTN 7"
      backHref={backHref}
      activities={ACTIVITIES}
      activeActivityId={activity}
      onActivityChange={setActivity}
      onRecord={isReflection && !rough ? record : undefined}
      onReset={reset}
      steps={STEPS}
      currentStep={step}
      onSelectStep={setStep}
      safetyNote={experiment.safetyNote}
      metrics={
        isReflection ? (
          !rough && (
            <MetricGrid columns={2}>
              <MetricCard label="Góc tới" symbol="i" value={angle} unit="°" tone="sky" subtext="Đo so với pháp tuyến IN" />
              <MetricCard label="Góc phản xạ" symbol="i'" value={angle} unit="°" tone="violet" subtext="Đo so với pháp tuyến IN" />
            </MetricGrid>
          )
        ) : (
          <MetricGrid columns={2}>
            <MetricCard label="Vật đến gương" symbol="d" value={distance} unit="cm" tone="orange" />
            <MetricCard label="Ảnh đến gương" symbol="d'" value={distance} unit="cm" tone="violet" subtext="Ảnh ảo, cao bằng vật" />
          </MetricGrid>
        )
      }
      controls={
        isReflection ? (
          <>
            <ParamSlider label="Góc tới" symbol="i" value={angle} min={0} max={maxAngle} unit="°" onChange={setAngle} />
            {toggle("Dùng mặt nhám", rough, (v) => {
              setRough(v);
              if (v) setAngle((a) => Math.min(a, 60));
            })}
          </>
        ) : (
          <>
            <ParamSlider label="Khoảng cách vật – gương" symbol="d" value={distance} min={5} max={24} unit="cm" onChange={setDistance} />
            {toggle("Đặt màn chắn tại vị trí ảnh", screen, setScreen)}
          </>
        )
      }
      bottomPanel={
        isReflection ? (
          rough ? (
            <SafetyBanner variant="info">
              Các tia tới song song nhưng tia phản xạ đi theo nhiều hướng (phản xạ
              khuếch tán). Tại mỗi điểm, góc phản xạ vẫn bằng góc tới.
            </SafetyBanner>
          ) : (
            <MeasurementTable
              columns={[
                { key: "i", label: "Góc tới i", unit: "°", align: "center" },
                { key: "r", label: "Góc phản xạ i'", unit: "°", align: "center" },
              ]}
              rows={rows}
              onClear={() => setRows([])}
              onRemoveRow={(id) => setRows((prev) => prev.filter((r) => r.id !== id))}
            />
          )
        ) : (
          <SafetyBanner variant="info">
            {screen
              ? "Màn chắn đặt sau gương không hứng được ảnh vì không có ánh sáng thật truyền đến đó. Đây là ảnh ảo."
              : "Mắt thấy ảnh ở nơi đường kéo dài của các tia phản xạ gặp nhau (nét đứt)."}
          </SafetyBanner>
        )
      }
    >
      <MirrorStage
        activity={activity}
        angle={angle}
        rough={rough}
        maxAngle={maxAngle}
        distance={distance}
        screen={screen}
        onAngle={setAngle}
      />
    </SimulationShell>
  );
}
