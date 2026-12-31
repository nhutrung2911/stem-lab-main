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

const STAGES = [
  "Bước 1: Che một phần lá bằng băng giấy đen, đưa cây ra chiếu sáng 4–6 giờ.",
  "Bước 2: Đun lá trong nước sôi, rồi đun cách thủy trong cồn 90° để tẩy sạch diệp lục.",
  "Bước 3: Rửa sạch lá bằng nước ấm để làm mềm lá.",
  "Bước 4: Nhỏ dung dịch iodine loãng lên lá: phần không che hóa xanh tím (có tinh bột).",
];
const VIEW = { target: [0, 1.6, 0], direction: [0.15, 0.45, 1], size: [10, 6.5] };

const tempFactor = (t) =>
  t <= 30
    ? 0.3 + (0.7 * (t - 10)) / 20
    : t <= 40
      ? 1 - (t - 30) * 0.025
      : Math.max(0.1, 0.75 - (t - 40) * 0.13);
const bubbleRate = (light, co2, temp) =>
  Math.round(
    40 * (light / (light + 30)) * 1.3 * (co2 / (co2 + 0.2)) * 1.4 * tempFactor(temp)
  );

function leafShape(THREE, half) {
  const shape = new THREE.Shape();
  shape.moveTo(-3, 0);
  shape.quadraticCurveTo(-1, 2.3, 3, 0);
  if (!half) shape.quadraticCurveTo(-1, -2.3, -3, 0);
  return new THREE.ShapeGeometry(shape, 32);
}

function buildLeaf(THREE, kit, stage) {
  const root = new THREE.Group();
  const leafColor = ["#22c55e", "#e7e5c4", "#ecead0", "#1e1b4b"][stage];
  root.add(kit.mesh(leafShape(THREE), leafColor, [0, 1.8, 0]));
  root.add(kit.rod([-4, 1.8, 0.03], [3, 1.8, 0.03], "#65a30d", 0.05));
  if (stage === 0) {
    root.add(kit.mesh(new THREE.BoxGeometry(1.4, 3, 0.1), "#111827", [0, 1.8, 0.1]));
  }
  if (stage === 3) {
    root.add(kit.mesh(new THREE.PlaneGeometry(1.4, 2.3), "#d6a84b", [0, 1.8, 0.06]));
    root.add(
      kit.label("Phần che: vàng nâu (không tinh bột)", [0, 3.9, 0], "#92400e"),
      kit.label("Phần chiếu sáng: xanh tím (có tinh bột)", [0, -0.4, 0], "#312e81")
    );
  }
  if (stage === 1) {
    root.add(
      kit.mesh(
        new THREE.CylinderGeometry(3.8, 3.8, 3.2, 40, 1, true),
        "#7dd3fc",
        [0, 1.6, 0],
        0.25
      ),
      kit.label("Đun cách thủy trong cồn 90°", [0, 4, 0], "#b45309")
    );
  }
  return root;
}

function buildAquarium(THREE, kit, light, rate) {
  const root = new THREE.Group();
  root.add(
    kit.mesh(new THREE.CylinderGeometry(1.6, 1.6, 3.6, 40), "#7dd3fc", [0, 1.8, 0], 0.22),
    kit.rod([0, 0.1, 0], [0, 2.2, 0], "#15803d", 0.07),
    kit.mesh(new THREE.ConeGeometry(1.1, 1, 32, 1, true), "#e2e8f0", [0, 2.6, 0], 0.45),
    kit.mesh(new THREE.CylinderGeometry(0.22, 0.22, 1.8, 20), "#e2e8f0", [0, 4, 0], 0.45),
    kit.mesh(
      new THREE.SphereGeometry(0.45, 20, 16),
      light > 0 ? "#fde047" : "#64748b",
      [-3.8, 2.4, 0]
    ),
    kit.label(`Đèn ${light}%`, [-3.8, 3.3, 0], "#a16207")
  );
  for (let y = 0.3; y < 2.2; y += 0.22) {
    for (let k = 0; k < 4; k++) {
      const a = (k * Math.PI) / 2 + y * 3;
      root.add(
        kit.rod(
          [0, y, 0],
          [Math.cos(a) * 0.5, y + 0.15, Math.sin(a) * 0.5],
          "#22c55e",
          0.035
        )
      );
    }
  }
  const bubbles = new THREE.Group();
  bubbles.name = "bubbles";
  for (let i = 0; i < Math.ceil(rate / 3); i++) {
    bubbles.add(kit.mesh(new THREE.SphereGeometry(0.08, 12, 10), "#ffffff"));
  }
  root.add(bubbles);
  return root;
}

function moveBubbles(root, time) {
  const bubbles = root.getObjectByName("bubbles");
  if (!bubbles) return;
  const n = bubbles.children.length;
  if (!n) return;
  bubbles.children.forEach((b, i) => {
    const phase = (time * 0.6 + i / n) % 1;
    b.position.set(
      Math.sin(i * 2.4) * 0.18,
      2.2 + phase * 2.6,
      Math.cos(i * 2.4) * 0.18
    );
  });
}

export default function Khtn7QuangHopSim({ experiment, backHref }) {
  const firstActId = experiment.activities?.[0]?.id || "phat-hien-tinh-bot";
  const [activityId, setActivityId] = useState(firstActId);
  const [stage, setStage] = useState(0);
  const [light, setLight] = useState(60);
  const [co2, setCo2] = useState(0.3);
  const [temp, setTemp] = useState(25);
  const [splint, setSplint] = useState(false);
  const [rows, setRows] = useState([]);
  const clock = useClock(60);

  const isLeaf = activityId === firstActId;
  const rate = bubbleRate(light, co2, temp);
  const enoughGas = rate * clock.time >= 200;
  const change = (set) => (value) => {
    set(value);
    clock.reset();
    setSplint(false);
  };

  const build = useCallback(
    (THREE, kit) =>
      isLeaf ? buildLeaf(THREE, kit, stage) : buildAquarium(THREE, kit, light, rate),
    [isLeaf, stage, light, rate]
  );

  const handleRecord = () => {
    if (isLeaf) {
      setRows((prev) => [
        {
          id: Date.now(),
          mode: `Thử tinh bột (Bước ${stage + 1}/4)`,
          param: ["Che giấy đen", "Tẩy diệp lục", "Rửa nước ấm", "Nhỏ iodine"][stage],
          result:
            stage === 3
              ? "Phần chiếu sáng xanh tím, phần che vàng nâu"
              : STAGES[stage],
        },
        ...prev,
      ]);
    } else {
      setRows((prev) => [
        {
          id: Date.now(),
          mode: "Bọt khí rong đuôi chó",
          param: `Ánh sáng ${light}% • NaHCO₃ ${co2}% • ${temp} °C`,
          result: `${rate} bọt/phút${splint ? (enoughGas ? " • Tàn đóm bùng cháy" : " • Chưa đủ khí") : ""}`,
        },
        ...prev,
      ]);
    }
  };

  return (
    <SimulationShell
      title={experiment.title}
      subtitle="Phòng thí nghiệm Sinh học 3D: thực hành phát hiện tinh bột trên lá bằng iodine và khảo sát tốc độ thoát bọt khí ở rong đuôi chó theo ánh sáng, CO₂ và nhiệt độ."
      badge="KHTN 7 • Sinh học 3D"
      backHref={backHref}
      activities={experiment.activities}
      activeActivityId={activityId}
      onActivityChange={(id) => {
        setActivityId(id);
        clock.reset();
        setSplint(false);
      }}
      isRunning={isLeaf ? undefined : clock.running}
      onToggleRun={isLeaf ? undefined : clock.toggle}
      onRecord={handleRecord}
      onReset={() => {
        clock.reset();
        setStage(0);
        setLight(60);
        setCo2(0.3);
        setTemp(25);
        setSplint(false);
      }}
      safetyNote={experiment.safetyNote}
      controls={
        isLeaf ? (
          <>
            <ParamSlider
              label="Bước thí nghiệm thử tinh bột"
              value={stage + 1}
              min={1}
              max={4}
              onChange={(v) => setStage(v - 1)}
            />
            <div className="rounded-xl border border-primary/25 bg-secondary-light/50 p-3 text-xs leading-relaxed text-text-secondary">
              {STAGES[stage]}
            </div>
          </>
        ) : (
          <>
            <ParamSlider
              label="Cường độ ánh sáng"
              value={light}
              min={0}
              max={100}
              step={10}
              unit="%"
              onChange={change(setLight)}
            />
            <ParamSlider
              label="Nồng độ NaHCO₃ (cung cấp CO₂)"
              value={co2}
              min={0}
              max={1}
              step={0.1}
              unit="%"
              onChange={change(setCo2)}
            />
            <ParamSlider
              label="Nhiệt độ nước"
              value={temp}
              min={10}
              max={45}
              step={5}
              unit="°C"
              onChange={change(setTemp)}
            />
            <button
              type="button"
              onClick={() => setSplint(true)}
              className="w-full cursor-pointer rounded-xl border border-amber-400 bg-amber-50 px-3 py-2 text-xs font-bold text-amber-900"
            >
              🔥 Đưa que đóm còn tàn đỏ vào thử khí
            </button>
            {splint && (
              <p className="rounded-xl border border-border bg-background p-2.5 text-xs font-semibold text-text-primary">
                {enoughGas
                  ? "✓ Tàn đóm bùng cháy sáng: khí thu được giàu oxygen."
                  : "Chưa đủ khí để thử. Hãy chạy mô phỏng lâu hơn."}
              </p>
            )}
          </>
        )
      }
      metrics={
        isLeaf ? (
          <MetricGrid columns={3}>
            <MetricCard
              label="Giai đoạn hiện tại"
              value={`Bước ${stage + 1} / 4`}
              tone="sky"
            />
            <MetricCard
              label="Phần lá bị che sáng"
              value={stage === 3 ? "Vàng nâu" : "Không quang hợp"}
              subtext="Không tạo tinh bột"
              tone="orange"
            />
            <MetricCard
              label="Phần lá chiếu sáng"
              value={stage === 3 ? "Xanh tím ✓" : "Đang xử lý"}
              subtext="Có tinh bột (iodine)"
              tone="primary"
            />
          </MetricGrid>
        ) : (
          <MetricGrid columns={3}>
            <MetricCard
              label="Tốc độ thoát bọt khí"
              value={rate}
              unit="bọt/phút"
              tone="primary"
              subtext="Dấu hiệu gián tiếp"
            />
            <MetricCard
              label="Thời gian chiếu sáng"
              value={Math.floor(clock.time)}
              unit="phút"
              tone="sky"
            />
            <MetricCard
              label="Tổng bọt khí thu được"
              value={Math.floor(rate * clock.time)}
              tone="orange"
              subtext={enoughGas ? "Đủ thử tàn đóm ✓" : "Cần ≥ 200 bọt"}
            />
          </MetricGrid>
        )
      }
      bottomPanel={
        <div className="space-y-4">
          {!isLeaf && (
            <LineChart
              series={[
                {
                  name: "Bọt khí/phút theo nhiệt độ",
                  color: "#16a34a",
                  points: Array.from({ length: 36 }, (_, i) => [
                    10 + i,
                    bubbleRate(light, co2, 10 + i),
                  ]),
                },
              ]}
              xMin={10}
              xMax={45}
              yMin={0}
              yMax={60}
              xLabel="Nhiệt độ (°C)"
              yLabel="Bọt/phút"
            />
          )}
          <SafetyBanner variant="info" title="Lưu ý khoa học về quang hợp">
            {isLeaf
              ? "Phải để chậu cây trong tối 48 giờ trước thí nghiệm để tiêu hết tinh bột cũ và bắt buộc đun cách thủy lá trong cồn 90° (không đun trực tiếp trên lửa) để tẩy diệp lục trước khi nhỏ iodine."
              : "Số bọt khí thoát ra chỉ là dấu hiệu gián tiếp để đánh giá tương đối cường độ quang hợp; cần thử bằng tàn đóm đỏ để kiểm chứng khí giàu oxygen."}
          </SafetyBanner>
          <MeasurementTable
            columns={[
              { key: "mode", label: "Hoạt động" },
              { key: "param", label: "Điều kiện / Bước" },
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
        update={moveBubbles}
        frame={clock.time}
        view={VIEW}
        label="Mô hình 3D quang hợp"
      />
    </SimulationShell>
  );
}
