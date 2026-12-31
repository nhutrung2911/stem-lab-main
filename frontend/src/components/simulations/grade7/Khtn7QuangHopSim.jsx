"use client";

import { useCallback, useState } from "react";
import { SimulationShell, ParamSlider, MetricCard, MetricGrid, MeasurementTable, SafetyBanner } from "@/components/simulations/common";
import Scene3D from "./Scene3D";
import LineChart from "./LineChart";
import useClock from "./useClock";

const ACTIVITIES = [
  { id: "tinh-bot", title: "Thử tinh bột trên lá", description: "Lá đã để trong tối 2 ngày, sau đó che một phần bằng giấy đen rồi đem ra sáng." },
  { id: "bot-khi", title: "Yếu tố ảnh hưởng quang hợp", description: "Đổi ánh sáng, NaHCO₃ (nguồn CO₂) và nhiệt độ rồi đếm bọt khí ở rong đuôi chó." },
];
const STAGES = [
  "Che một phần lá bằng giấy đen, để ngoài sáng vài giờ.",
  "Đun lá trong nước sôi, rồi đun cách thủy trong cồn để tẩy màu xanh.",
  "Rửa lá bằng nước ấm.",
  "Nhỏ dung dịch iodine lên lá và quan sát màu.",
];
const VIEW = { target: [0, 1.6, 0], direction: [0.15, 0.45, 1], size: [10, 6.5] };

// Số bọt khí mỗi phút (số liệu mô hình)
const tempFactor = (t) => (t <= 30 ? 0.3 + (0.7 * (t - 10)) / 20 : t <= 40 ? 1 - (t - 30) * 0.025 : Math.max(0.1, 0.75 - (t - 40) * 0.13));
const bubbleRate = (light, co2, temp) => Math.round(40 * (light / (light + 30)) * 1.3 * (co2 / (co2 + 0.2)) * 1.4 * tempFactor(temp));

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
  if (stage === 0) root.add(kit.mesh(new THREE.BoxGeometry(1.4, 3, 0.1), "#111827", [0, 1.8, 0.1]));
  if (stage === 3) {
    // Vùng bị che không có tinh bột nên chỉ nhuốm màu vàng nâu của iodine
    root.add(kit.mesh(new THREE.PlaneGeometry(1.4, 2.3), "#d6a84b", [0, 1.8, 0.06]));
    root.add(kit.label("Phần che: vàng nâu", [0, 3.9, 0], "#92400e"), kit.label("Phần không che: xanh tím", [0, -0.4, 0], "#312e81"));
  }
  if (stage === 1) {
    root.add(
      kit.mesh(new THREE.CylinderGeometry(3.8, 3.8, 3.2, 40, 1, true), "#7dd3fc", [0, 1.6, 0], 0.25),
      kit.label("Đun cách thủy trong cồn", [0, 4, 0], "#b45309"),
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
    kit.mesh(new THREE.SphereGeometry(0.45, 20, 16), light > 0 ? "#fde047" : "#64748b", [-3.8, 2.4, 0]),
    kit.label(`Đèn ${light}%`, [-3.8, 3.3, 0], "#a16207"),
  );
  for (let y = 0.3; y < 2.2; y += 0.22)
    for (let k = 0; k < 4; k++) {
      const a = (k * Math.PI) / 2 + y * 3;
      root.add(kit.rod([0, y, 0], [Math.cos(a) * 0.5, y + 0.15, Math.sin(a) * 0.5], "#22c55e", 0.035));
    }
  const bubbles = new THREE.Group();
  bubbles.name = "bubbles";
  for (let i = 0; i < Math.ceil(rate / 3); i++) bubbles.add(kit.mesh(new THREE.SphereGeometry(0.08, 10, 8), "#ffffff"));
  root.add(bubbles);
  return root;
}

function moveBubbles(root, time) {
  const bubbles = root.getObjectByName("bubbles");
  if (!bubbles) return;
  const n = bubbles.children.length;
  bubbles.children.forEach((b, i) => {
    const phase = (time * 0.6 + i / n) % 1;
    b.position.set(Math.sin(i * 2.4) * 0.18, 2.2 + phase * 2.6, Math.cos(i * 2.4) * 0.18);
  });
}

export default function Khtn7QuangHopSim({ experiment, backHref }) {
  const [activity, setActivity] = useState("tinh-bot");
  const [stage, setStage] = useState(0);
  const [light, setLight] = useState(60);
  const [co2, setCo2] = useState(0.3);
  const [temp, setTemp] = useState(25);
  const [splint, setSplint] = useState(false);
  const [rows, setRows] = useState([]);
  const clock = useClock(60);

  const isLeaf = activity === "tinh-bot";
  const rate = bubbleRate(light, co2, temp);
  const enoughGas = rate * clock.time >= 200;
  const change = (set) => (value) => {
    set(value);
    clock.reset();
    setSplint(false);
  };

  const build = useCallback(
    (THREE, kit) => (isLeaf ? buildLeaf(THREE, kit, stage) : buildAquarium(THREE, kit, light, rate)),
    [isLeaf, stage, light, rate],
  );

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
        clock.reset();
        setSplint(false);
      }}
      isRunning={clock.running}
      onToggleRun={isLeaf ? undefined : clock.toggle}
      onRecord={isLeaf ? undefined : () => setRows((r) => [...r, { id: (r.at(-1)?.id ?? 0) + 1, light, co2, temp, rate }])}
      onReset={() => {
        clock.reset();
        setStage(0);
        setSplint(false);
        setRows([]);
      }}
      safetyNote={experiment.safetyNote}
      controls={
        isLeaf ? (
          <>
            <ParamSlider label="Bước thí nghiệm" value={stage + 1} min={1} max={4} onChange={(v) => setStage(v - 1)} />
            <p className="text-xs leading-relaxed">{STAGES[stage]}</p>
          </>
        ) : (
          <>
            <ParamSlider label="Cường độ ánh sáng" value={light} min={0} max={100} step={10} unit="%" onChange={change(setLight)} />
            <ParamSlider label="Nồng độ NaHCO₃" value={co2} min={0} max={1} step={0.1} unit="%" onChange={change(setCo2)} />
            <ParamSlider label="Nhiệt độ nước" value={temp} min={10} max={45} step={5} unit="°C" onChange={change(setTemp)} />
            <button type="button" onClick={() => setSplint(true)} className="w-full cursor-pointer rounded-xl border border-border bg-surface px-3 py-2 text-xs font-semibold">
              Thử tàn đóm đỏ
            </button>
            {splint && (
              <p className="text-xs font-semibold">
                {enoughGas ? "Tàn đóm bùng cháy: khí thu được giàu oxygen." : "Chưa đủ khí để thử. Hãy chạy mô phỏng lâu hơn."}
              </p>
            )}
          </>
        )
      }
      metrics={
        !isLeaf && (
          <MetricGrid columns={3}>
            <MetricCard label="Bọt khí mỗi phút" value={rate} tone="primary" subtext="Số liệu mô hình" />
            <MetricCard label="Thời gian" value={Math.floor(clock.time)} unit="phút" tone="sky" />
            <MetricCard label="Tổng số bọt" value={Math.floor(rate * clock.time)} tone="orange" />
          </MetricGrid>
        )
      }
      bottomPanel={
        !isLeaf && (
          <>
            <LineChart
              series={[{ name: "Bọt khí/phút theo nhiệt độ", color: "#16a34a", points: Array.from({ length: 36 }, (_, i) => [10 + i, bubbleRate(light, co2, 10 + i)]) }]}
              xMin={10} xMax={45} yMin={0} yMax={60} xLabel="Nhiệt độ (°C)" yLabel="Bọt/phút"
            />
            <MeasurementTable
              columns={[
                { key: "light", label: "Ánh sáng", unit: "%" },
                { key: "co2", label: "NaHCO₃", unit: "%" },
                { key: "temp", label: "Nhiệt độ", unit: "°C" },
                { key: "rate", label: "Bọt/phút" },
              ]}
              rows={rows}
              onClear={() => setRows([])}
            />
            <SafetyBanner variant="info">Bọt khí chỉ là dấu hiệu gián tiếp của quang hợp. Cần thử khí bằng tàn đóm đỏ.</SafetyBanner>
          </>
        )
      }
    >
      <Scene3D build={build} update={moveBubbles} frame={clock.time} view={VIEW} label="Mô hình 3D quang hợp" />
    </SimulationShell>
  );
}
