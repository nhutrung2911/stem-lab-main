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

function createProtractorBoardTexture(THREE) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  ctx.clearRect(0, 0, 1024, 512);
  const cx = 512;
  const cy = 508;
  const radOuter = 496;

  // Nền bảng chia độ quang học trắng ngà
  ctx.fillStyle = "rgba(248, 250, 252, 0.94)";
  ctx.beginPath();
  ctx.arc(cx, cy, radOuter, Math.PI, 0, false);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = "#334155";
  ctx.lineWidth = 6;
  ctx.stroke();

  // Vạch chia từng độ từ -90° đến +90° so với pháp tuyến IN (0° ở chính giữa đỉnh)
  for (let deg = -90; deg <= 90; deg += 2) {
    const a = -Math.PI / 2 + (deg * Math.PI) / 180;
    const isMajor = deg % 10 === 0;
    const isMid = deg % 30 === 0;
    const r1 = isMajor ? radOuter - 38 : radOuter - 18;
    ctx.strokeStyle = deg === 0 ? "#0f172a" : isMajor ? "#475569" : "#94a3b8";
    ctx.lineWidth = deg === 0 ? 5 : isMajor ? 3 : 1.5;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
    ctx.lineTo(cx + Math.cos(a) * radOuter, cy + Math.sin(a) * radOuter);
    ctx.stroke();

    if (isMid && Math.abs(deg) < 90) {
      const rl = radOuter - 74;
      ctx.fillStyle = "#1e293b";
      ctx.font = "bold 30px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(
        `${Math.abs(deg)}°`,
        cx + Math.cos(a) * rl,
        cy + Math.sin(a) * rl
      );
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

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

  // Gương phẳng tráng bạc phản chiếu cao đặt trong khung nhôm trên bàn quang học
  root.add(
    kit.labTable(12, 4.8, -0.22),
    kit.metal(new THREE.BoxGeometry(10.8, 0.16, 3.8), "#e2e8f0", [0, -0.08, 0], 0.05),
    kit.metal(new THREE.BoxGeometry(11.1, 0.22, 4.05), "#334155", [0, -0.14, 0], 0.35)
  );
  const board = new THREE.Mesh(
    new THREE.PlaneGeometry(R * 2, R),
    new THREE.MeshStandardMaterial({
      map: createProtractorBoardTexture(THREE),
      transparent: true,
      roughness: 0.45,
      side: THREE.DoubleSide,
    })
  );
  board.position.set(0, R / 2, -0.08);
  root.add(board);

  const source = at(-angle, R);
  const out = at(angle, R);
  root.add(
    dashed([0, 0, 0], [0, R + 0.2, 0], "#0f172a"),
    rod(source, [0, 0, 0], "#ef4444", 0.036),
    arrow(source, [0, 0, 0], "#ef4444"),
    rod([0, 0, 0], out, "#ef4444", 0.036),
    arrow([0, 0, 0], out, "#ef4444"),
    label("N (Pháp tuyến)", [0, R + 0.55, 0]),
    label("I", [0, -0.45, 2.1]),
    label("S", [source[0] - 0.35, source[1] + 0.35, 0]),
    label("R", [out[0] + 0.35, out[1] + 0.35, 0])
  );
  // Đèn chiếu tia laser vỏ kim loại hướng thẳng về điểm tới I
  const lamp = new THREE.Group();
  lamp.name = "lamp";
  lamp.position.set(...source);
  lamp.rotation.z = rad(angle);
  const laserBody = kit.metal(new THREE.CylinderGeometry(0.18, 0.2, 0.68, 20), "#1e293b", [0, 0.2, 0], 0.25);
  const laserRing = kit.metal(new THREE.CylinderGeometry(0.19, 0.19, 0.1, 20), "#dc2626", [0, -0.08, 0], 0.2);
  lamp.add(laserBody, laserRing);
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
    kit.labTable(15.2, 4.6, 0),
    kit.glass(new THREE.BoxGeometry(0.12, 5.0, 3.6), "#bae6fd", [0, 2.52, 0], 0.32),
    kit.metal(new THREE.BoxGeometry(0.18, 0.18, 3.8), "#334155", [0, 0.09, 0], 0.35),
    kit.metal(new THREE.BoxGeometry(0.18, 0.18, 3.8), "#334155", [0, 5.06, 0], 0.35),
    label("Tấm kính / Gương phẳng", [0, 5.5, 0]),
    // Mô hình con mắt quan sát 3D (củng mạc trắng, mống mắt xanh, đồng tử đen)
    mesh(new THREE.SphereGeometry(0.36, 24, 20), "#f8fafc", [-7, 4, 0]),
    mesh(new THREE.SphereGeometry(0.2, 18, 16), "#0284c7", [-6.72, 3.96, 0]),
    mesh(new THREE.SphereGeometry(0.1, 14, 12), "#0f172a", [-6.6, 3.94, 0]),
    label("Mắt quan sát", [-7, 4.85, 0]),
    label(`d = ${distance} cm`, [-x / 2 - 0.2, 0.15, 2.15]),
    label(`d' = ${distance} cm`, [x / 2 + 0.6, -0.35, 2.15])
  );

  const candle = (position, isVirtual) => {
    const op = isVirtual ? 0.36 : 1;
    // Đế nến đồng + thân nến sáp trắng ngà + ngọn lửa 3 lớp (nến thật có PointLight)
    root.add(
      kit.metal(new THREE.CylinderGeometry(0.46, 0.52, 0.12, 24), "#b45309", [position, 0.06, 0], 0.28),
      mesh(new THREE.CylinderGeometry(0.27, 0.29, 1.98, 28), "#fef3c7", [position, 1.08, 0], op),
      mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.18, 8), "#1e293b", [position, 2.12, 0], op)
    );
    if (isVirtual) {
      root.add(mesh(new THREE.ConeGeometry(0.18, 0.56, 16), "#f97316", [position, 2.45, 0], 0.38));
    } else {
      root.add(kit.flame([position, 2.18, 0], 0.95, true));
    }
  };
  candle(-x, false);
  if (screen) {
    root.add(
      mesh(new THREE.BoxGeometry(0.12, 3.4, 2.5), "#f8fafc", [x, 1.75, 0]),
      kit.metal(new THREE.BoxGeometry(0.45, 0.14, 2.6), "#334155", [x, 0.07, 0], 0.35),
      label("Màn chắn: không hứng được ảnh", [x, 4.05, 0], "#be123c", 0.45)
    );
  } else {
    candle(x, true);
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
