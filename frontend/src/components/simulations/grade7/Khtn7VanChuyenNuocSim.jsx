"use client";

import { useCallback, useState } from "react";
import { SimulationShell, ParamSlider, MetricCard, MetricGrid, SafetyBanner } from "@/components/simulations/common";
import Scene3D from "./Scene3D";
import useClock from "./useClock";

const ACTIVITIES = [
  { id: "than", title: "Thân vận chuyển nước", description: "Cắm cành hoa trắng vào nước màu đỏ, theo dõi theo thời gian rồi cắt ngang thân." },
  { id: "la", title: "Lá thoát hơi nước", description: "Áp giấy cobalt chloride (CoCl₂) khô màu xanh lên hai mặt lá và so sánh hai cành bọc túi nylon." },
];
const VIEW = { target: [0, 2.3, 0], direction: [0.1, 0.45, 1], size: [13.5, 7] };
// Số liệu mô hình: mặt dưới lá có nhiều khí khổng hơn nên giấy đổi màu nhanh hơn
const LOWER_MIN = 3;
const UPPER_MIN = 12;

const mix = (THREE, from, to, t) => new THREE.Color(from).lerp(new THREE.Color(to), Math.min(1, t)).getStyle();

function leaf(THREE, kit, position, scale = 1) {
  const m = kit.mesh(new THREE.SphereGeometry(0.6, 20, 12), "#22c55e", position);
  m.scale.set(scale, 0.12 * scale, 0.6 * scale);
  return m;
}

function buildStem(THREE, kit, t, cut) {
  const root = new THREE.Group();
  const progress = t / 6;
  root.add(
    kit.mesh(new THREE.CylinderGeometry(1.1, 0.9, 1.8, 32), "#bae6fd", [-1.5, 0.9, 0], 0.25),
    kit.mesh(new THREE.CylinderGeometry(0.98, 0.88, 1.2, 32), "#ef4444", [-1.5, 0.65, 0], 0.45),
    kit.rod([-1.5, 0.2, 0], [-1.5, 4, 0], "#4ade80", 0.16, 0.6),
    kit.rod([-1.5, 0.2, 0], [-1.5, 0.2 + 3.8 * Math.min(1, progress * 2), 0], "#dc2626", 0.06),
    leaf(THREE, kit, [-2.2, 2.6, 0]),
    leaf(THREE, kit, [-0.8, 3.1, 0]),
    kit.mesh(new THREE.SphereGeometry(0.3, 20, 16), "#facc15", [-1.5, 4.3, 0]),
  );
  const petal = mix(THREE, "#ffffff", "#f43f5e", (progress - 0.3) / 0.7);
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const m = kit.mesh(new THREE.SphereGeometry(0.45, 16, 12), petal, [-1.5 + 0.6 * Math.cos(a), 4.2, 0.6 * Math.sin(a)]);
    m.scale.set(1, 0.3, 0.65);
    m.rotation.y = -a;
    root.add(m);
  }
  if (cut) {
    const slice = new THREE.Group();
    slice.add(kit.mesh(new THREE.CylinderGeometry(1.4, 1.4, 0.3, 40), "#bbf7d0"));
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI) / 5;
      slice.add(kit.mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.34, 16), mix(THREE, "#e7e5e4", "#dc2626", progress * 2), [0.8 * Math.cos(a), 0.02, 0.8 * Math.sin(a)]));
    }
    slice.position.set(2.6, 2.2, 0);
    slice.rotation.x = 1;
    root.add(slice, kit.label("Lát cắt: bó mạch gỗ", [2.4, 4.2, 0], "#b91c1c", 0.45));
  }
  return root;
}

function buildLeafTest(THREE, kit, t) {
  const root = new THREE.Group();
  [["Mặt trên", -4.3, UPPER_MIN], ["Mặt dưới", -1.8, LOWER_MIN]].forEach(([name, x, need]) => {
    root.add(leaf(THREE, kit, [x, 2.4, 0], 1.9));
    root.add(kit.mesh(new THREE.BoxGeometry(0.9, 0.08, 0.6), mix(THREE, "#2563eb", "#f9a8d4", t / need), [x, 2.6, 0]));
    root.add(kit.label(name, [x, 3.4, 0], "#334155", 0.45));
  });
  [["Cành có lá", 1.6, true], ["Cành bỏ lá", 4.4, false]].forEach(([name, x, leaves]) => {
    root.add(
      kit.mesh(new THREE.CylinderGeometry(0.8, 0.6, 1, 24), "#c2410c", [x, 0.5, 0]),
      kit.rod([x, 1, 0], [x, 3.6, 0], "#65a30d", 0.09),
      kit.mesh(new THREE.SphereGeometry(1.25, 28, 20), "#e0f2fe", [x, 2.8, 0], 0.18),
      kit.label(name, [x, 4.6, 0], "#334155", 0.45),
    );
    if (leaves) {
      [[-0.55, 2.4], [0.55, 2.9], [-0.4, 3.4]].forEach(([dx, y]) => root.add(leaf(THREE, kit, [x + dx, y, 0], 0.9)));
      for (let i = 0; i < Math.round((t / 30) * 60); i++) {
        const a = i * 2.4;
        const h = -0.7 + ((i * 0.37) % 1.4);
        const r = Math.sqrt(1.25 ** 2 - h * h);
        root.add(kit.mesh(new THREE.SphereGeometry(0.06, 8, 6), "#0ea5e9", [x + r * Math.cos(a), 2.8 + h, r * Math.sin(a)]));
      }
    }
  });
  return root;
}

export default function Khtn7VanChuyenNuocSim({ experiment, backHref }) {
  const [activity, setActivity] = useState("than");
  const [cut, setCut] = useState(false);
  const isStem = activity === "than";
  const max = isStem ? 6 : 30;
  const clock = useClock(max, max / 10);
  const time = Math.round(clock.time * 5) / 5;

  const build = useCallback(
    (THREE, kit) => (isStem ? buildStem(THREE, kit, time, cut) : buildLeafTest(THREE, kit, time)),
    [isStem, time, cut],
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
        setCut(false);
      }}
      isRunning={clock.running}
      onToggleRun={clock.toggle}
      onReset={() => {
        clock.reset();
        setCut(false);
      }}
      safetyNote={experiment.safetyNote}
      controls={
        <>
          <ParamSlider label="Thời gian" value={Math.round(time)} min={0} max={max} unit={isStem ? "giờ" : "phút"} onChange={clock.setTime} />
          {isStem && (
            <label className="flex items-center gap-2 text-xs font-semibold">
              <input type="checkbox" checked={cut} onChange={(e) => setCut(e.target.checked)} />
              Cắt ngang thân
            </label>
          )}
        </>
      }
      metrics={
        !isStem && (
          <MetricGrid columns={2}>
            <MetricCard label="Giấy ở mặt trên" value={time >= UPPER_MIN ? "Hồng" : time > 0 ? "Đang đổi" : "Xanh"} tone="sky" />
            <MetricCard label="Giấy ở mặt dưới" value={time >= LOWER_MIN ? "Hồng" : time > 0 ? "Đang đổi" : "Xanh"} tone="rose" />
          </MetricGrid>
        )
      }
      bottomPanel={
        <SafetyBanner variant="info">
          {isStem
            ? "Nước màu đi từ dưới lên theo mạch gỗ, làm cánh hoa đổi màu."
            : "Mặt dưới đổi màu nhanh hơn vì thường có nhiều khí khổng hơn. Cành có lá làm túi đọng nhiều giọt nước. Dùng kẹp để gắp giấy CoCl₂."}
        </SafetyBanner>
      }
    >
      <Scene3D build={build} view={VIEW} label="Mô hình 3D vận chuyển và thoát hơi nước" />
    </SimulationShell>
  );
}
