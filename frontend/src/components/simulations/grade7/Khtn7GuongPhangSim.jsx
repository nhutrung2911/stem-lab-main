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

const ACTIVITIES = [
  {
    id: "phan-xa-anh-sang",
    title: "Hoạt động 1: Kiểm chứng định luật phản xạ ánh sáng",
    description:
      "Kéo nguồn sáng S (hoặc chỉnh thanh trượt) để đổi góc tới i đo so với pháp tuyến IN, sau đó chuyển sang bề mặt nhám để quan sát phản xạ khuếch tán.",
  },
  {
    id: "anh-qua-guong-phang",
    title: "Hoạt động 2: Khảo sát tính chất ảnh tạo bởi gương phẳng",
    description:
      "Thay đổi khoảng cách d từ cây nến đến gương phẳng và đặt màn chắn tại vị trí ảnh để kiểm chứng ảnh ảo đối xứng qua mặt gương.",
  },
];

const rad = (deg) => (deg * Math.PI) / 180;
const R = 4.5; // bán kính bảng chia độ
const TILTS = [-14, 9, -5, 13, -10]; // độ nghiêng từng phần mặt nhám
const at = (deg, radius) => [
  radius * Math.sin(rad(deg)),
  radius * Math.cos(rad(deg)),
  0,
];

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
      const tile = mesh(new THREE.BoxGeometry(1.4, 0.18, 2), "#64748b", [
        x,
        -0.09,
        0,
      ]);
      tile.rotation.z = -rad(tilt);
      root.add(
        tile,
        rod(start, [x, 0, 0], "#dc2626"),
        arrow(start, [x, 0, 0], "#dc2626"),
        rod([x, 0, 0], end, "#f97316"),
        arrow([x, 0, 0], end, "#f97316"),
        dashed([x, 0, 0], [x + n[0] * 1.2, n[1] * 1.2, 0], "#475569")
      );
    });
    return root;
  }

  root.add(mesh(new THREE.BoxGeometry(11, 0.2, 4), "#bae6fd", [0, -0.1, 0]));
  const board = mesh(
    new THREE.CircleGeometry(R, 64, 0, Math.PI),
    "#f1f5f9",
    [0, 0, -0.08],
    0.85
  );
  root.add(board);
  for (let d = -90; d <= 90; d += 10) {
    root.add(rod(at(d, R - 0.22), at(d, R), "#94a3b8", 0.015));
    if (d !== 0 && d % 30 === 0 && Math.abs(d) < 90) {
      root.add(label(`${Math.abs(d)}°`, at(d, R + 0.35), "#64748b", 0.4));
    }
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
    label("R", [out[0] + 0.35, out[1] + 0.35, 0])
  );
  const lamp = mesh(new THREE.SphereGeometry(0.28, 20, 16), "#1e293b", source);
  lamp.name = "lamp";
  root.add(lamp);
  if (angle > 0) {
    [
      [1.3, -1, "#0284c7", "i"],
      [1.7, 1, "#7c3aed", "i'"],
    ].forEach(([radius, side, color, text]) => {
      const points = Array.from({ length: 25 }, (_, k) =>
        at((side * angle * k) / 24, radius)
      );
      points
        .slice(1)
        .forEach((point, k) => root.add(rod(points[k], point, color, 0.025)));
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
    label(`d' = ${distance} cm`, [x / 2 + 0.6, -0.6, 2.4])
  );

  const candle = (position, opacity) => {
    const body = mesh(
      new THREE.CylinderGeometry(0.28, 0.28, 2, 24),
      "#fbbf24",
      [position, 1, 0],
      opacity
    );
    const fire = mesh(
      new THREE.ConeGeometry(0.2, 0.55, 16),
      "#f97316",
      [position, 2.4, 0],
      opacity
    );
    root.add(body, fire);
  };
  candle(-x, 1);
  if (screen) {
    root.add(
      mesh(new THREE.BoxGeometry(0.1, 3.4, 2.4), "#ffffff", [x, 1.7, 0]),
      label("Màn chắn: không có ảnh", [x, 4, 0], "#be123c", 0.45)
    );
  } else {
    candle(x, 0.35);
  }

  [3.8, 4.2].forEach((eyeY) => {
    const hit = [0, eyeY + ((2.4 - eyeY) * 7) / (x + 7), 0];
    root.add(
      rod(flame, hit, "#dc2626", 0.025),
      rod(hit, [-7, eyeY, 0], "#dc2626", 0.025),
      dashed(hit, image, "#dc2626")
    );
  });
  return root;
}

const VIEWS = {
  "phan-xa-anh-sang": {
    target: [0, 2, 0],
    direction: [0.25, 0.3, 1],
    size: [12, 7],
  },
  "anh-qua-guong-phang": {
    target: [-0.3, 2.3, 0],
    direction: [0.2, 0.4, 1],
    size: [16, 8],
  },
};

function MirrorStage({
  activity,
  angle,
  rough,
  maxAngle,
  distance,
  screen,
  onAngle,
}) {
  const build = useCallback(
    (THREE, kit) =>
      activity === "phan-xa-anh-sang"
        ? buildReflection(THREE, kit, angle, rough)
        : buildImage(THREE, kit, distance, screen),
    [activity, angle, rough, distance, screen]
  );
  const drag = {
    name: "lamp",
    onDrag: (point) => {
      const degrees =
        (Math.atan2(-point.x, Math.max(0.01, point.y)) * 180) / Math.PI;
      onAngle(Math.round(Math.min(maxAngle, Math.max(0, degrees))));
    },
  };

  return (
    <div className="space-y-2">
      <Scene3D
        build={build}
        view={VIEWS[activity]}
        drag={drag}
        label={
          activity === "phan-xa-anh-sang"
            ? `Tia sáng tới gương với góc tới ${angle} độ`
            : `Cây nến cách gương ${distance} cm`
        }
      />
      {activity === "phan-xa-anh-sang" && !rough && (
        <p className="text-center text-xs text-text-muted">
          Mẹo: Kéo trực tiếp đèn nguồn S trên bảng chia độ 3D để thay đổi góc tới i.
        </p>
      )}
    </div>
  );
}

export default function Khtn7GuongPhangSim({ experiment, backHref }) {
  const [activityId, setActivityId] = useState("phan-xa-anh-sang");
  const [angle, setAngle] = useState(40);
  const [rough, setRough] = useState(false);
  const [distance, setDistance] = useState(12);
  const [screen, setScreen] = useState(false);
  const [rows, setRows] = useState([]);

  const isReflection = activityId === "phan-xa-anh-sang";
  const maxAngle = rough ? 60 : 80;

  const handleRecord = () => {
    if (isReflection) {
      setRows((prev) => [
        {
          id: Date.now(),
          mode: rough ? "Phản xạ khuếch tán (mặt nhám)" : "Phản xạ gương phẳng",
          param: `Góc tới i = ${angle}°`,
          result: rough
            ? "Tia phản xạ phân tán nhiều hướng"
            : `Góc phản xạ i' = ${angle}° (i' = i)`,
        },
        ...prev,
      ]);
    } else {
      setRows((prev) => [
        {
          id: Date.now(),
          mode: "Ảnh qua gương phẳng",
          param: `d = ${distance} cm`,
          result: screen
            ? "Không hứng được trên màn (ảnh ảo)"
            : `d' = ${distance} cm (đối xứng, cao bằng vật)`,
        },
        ...prev,
      ]);
    }
  };

  const handleReset = () => {
    setAngle(40);
    setRough(false);
    setDistance(12);
    setScreen(false);
  };

  return (
    <SimulationShell
      title={experiment.title}
      subtitle="Phòng thí nghiệm Quang học 3D: kéo trực tiếp nguồn sáng S để kiểm chứng định luật phản xạ i' = i so với pháp tuyến IN và khảo sát ảnh ảo qua gương phẳng."
      badge="KHTN 7 • Quang học 3D"
      backHref={backHref}
      activities={ACTIVITIES}
      activeActivityId={activityId}
      onActivityChange={setActivityId}
      onRecord={handleRecord}
      onReset={handleReset}
      safetyNote={experiment.safetyNote}
      metrics={
        isReflection ? (
          <MetricGrid columns={3}>
            <MetricCard
              label="Góc tới"
              symbol="i"
              value={angle}
              unit="°"
              tone="sky"
              subtext="Đo so với pháp tuyến IN"
            />
            <MetricCard
              label="Góc phản xạ"
              symbol="i'"
              value={rough ? "Đa hướng" : angle}
              unit={rough ? "" : "°"}
              tone="violet"
              subtext={rough ? "Bề mặt nhám khuếch tán" : "Bằng góc tới (i' = i)"}
            />
            <MetricCard
              label="Loại phản xạ"
              value={rough ? "Khuếch tán" : "Phản xạ gương"}
              tone={rough ? "orange" : "primary"}
            />
          </MetricGrid>
        ) : (
          <MetricGrid columns={3}>
            <MetricCard
              label="Vật đến gương"
              symbol="d"
              value={distance}
              unit="cm"
              tone="orange"
            />
            <MetricCard
              label="Ảnh đến gương"
              symbol="d'"
              value={distance}
              unit="cm"
              tone="violet"
              subtext="Đối xứng qua mặt gương"
            />
            <MetricCard
              label="Bản chất ảnh"
              value="Ảnh ảo"
              subtext={screen ? "Không hứng được trên màn" : "Cao bằng vật"}
              tone="primary"
            />
          </MetricGrid>
        )
      }
      controls={
        isReflection ? (
          <>
            <ParamSlider
              label="Góc tới (so với pháp tuyến IN)"
              symbol="i"
              value={angle}
              min={0}
              max={maxAngle}
              unit="°"
              onChange={setAngle}
            />
            <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-border bg-background px-3 py-2 text-xs font-semibold text-text-primary">
              <input
                type="checkbox"
                checked={rough}
                onChange={(e) => {
                  const v = e.target.checked;
                  setRough(v);
                  if (v) setAngle((a) => Math.min(a, 60));
                }}
                className="accent-primary"
              />
              Chuyển sang bề mặt nhám (phản xạ khuếch tán)
            </label>
          </>
        ) : (
          <>
            <ParamSlider
              label="Khoảng cách từ cây nến đến gương"
              symbol="d"
              value={distance}
              min={5}
              max={24}
              unit="cm"
              onChange={setDistance}
            />
            <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-border bg-background px-3 py-2 text-xs font-semibold text-text-primary">
              <input
                type="checkbox"
                checked={screen}
                onChange={(e) => setScreen(e.target.checked)}
                className="accent-primary"
              />
              Đặt màn chắn tại vị trí ảnh sau gương
            </label>
          </>
        )
      }
      bottomPanel={
        <div className="space-y-4">
          <SafetyBanner variant="info" title="Ghi nhớ quang học">
            {isReflection
              ? rough
                ? "Các tia tới song song gặp bề mặt nhám có pháp tuyến hướng khác nhau nên tia phản xạ đi theo nhiều hướng (phản xạ khuếch tán), dù tại mỗi điểm vẫn tuân theo i' = i."
                : "Góc tới i và góc phản xạ i' luôn được đo so với đường pháp tuyến IN vuông góc với mặt gương, không đo so với mặt gương."
              : screen
                ? "Màn chắn đặt sau gương không hứng được ảnh vì không có ánh sáng thật truyền đến đó — chứng tỏ ảnh tạo bởi gương phẳng là ảnh ảo."
                : "Mắt nhìn thấy ảnh ảo ở nơi đường kéo dài của các tia phản xạ (nét đứt) cắt nhau sau gương."}
          </SafetyBanner>
          <MeasurementTable
            columns={[
              { key: "mode", label: "Hoạt động" },
              { key: "param", label: "Thông số đo", align: "center" },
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
      <MirrorStage
        activity={activityId}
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
