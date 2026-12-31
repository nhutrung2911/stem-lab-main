"use client";

import { useCallback, useState } from "react";
import { SimulationShell, ParamSlider, MetricCard, MetricGrid, SafetyBanner } from "@/components/simulations/common";
import Scene3D from "./Scene3D";
import LineChart from "./LineChart";
import useClock from "./useClock";

const ACTIVITIES = [
  { id: "the", title: "Rút thẻ 1 – 12", description: "12 thẻ giống nhau, rút ngẫu nhiên 1 thẻ rồi trả lại." },
  { id: "quay", title: "Vòng quay may mắn", description: "Chia quạt đều hoặc tự chỉnh góc, so sánh lý thuyết với thực nghiệm." },
];
const EVENTS = {
  chan: { name: "Số chẵn", test: (n) => n % 2 === 0 },
  nguyento: { name: "Số nguyên tố", test: (n) => [2, 3, 5, 7, 11].includes(n) },
  chia3: { name: "Số chia hết cho 3", test: (n) => n % 3 === 0 },
  chacchan: { name: "Số nhỏ hơn 13", test: (n) => n < 13 },
  khongthe: { name: "Số lớn hơn 12", test: (n) => n > 12 },
};
const COLORS = ["#ef4444", "#3b82f6", "#22c55e", "#eab308", "#a855f7", "#f97316", "#14b8a6", "#ec4899"];
const COLOR_NAMES = ["đỏ", "xanh dương", "xanh lá", "vàng", "tím", "cam", "xanh ngọc", "hồng"];
const VIEWS = {
  the: { target: [0, 0, 0], direction: [0, 0.3, 1], size: [11, 7] },
  quay: { target: [0, 0, 0], direction: [0, 0.3, 1], size: [10, 9.5] },
};

function buildCards(THREE, kit, picked, event) {
  const root = new THREE.Group();
  for (let n = 1; n <= 12; n++) {
    const x = (((n - 1) % 6) - 2.5) * 1.6;
    const y = n <= 6 ? 1.2 : -1.2;
    const z = picked === n ? 1 : 0;
    const color = picked === n ? "#f97316" : EVENTS[event].test(n) ? "#86efac" : "#e2e8f0";
    root.add(kit.mesh(new THREE.BoxGeometry(1.3, 2, 0.12), color, [x, y, z]), kit.label(String(n), [x, y, z + 0.2], "#1e293b", 0.6));
  }
  return root;
}

function buildWheel(THREE, kit, angles) {
  const root = new THREE.Group();
  const wheel = new THREE.Group();
  wheel.name = "wheel";
  let start = 0;
  angles.forEach((degrees, i) => {
    const length = (degrees * Math.PI) / 180;
    if (length > 0) wheel.add(kit.mesh(new THREE.CircleGeometry(3, 64, start, length), COLORS[i]));
    start += length;
  });
  wheel.add(kit.mesh(new THREE.TorusGeometry(3, 0.1, 8, 96), "#1e293b"));
  wheel.add(kit.mesh(new THREE.SphereGeometry(0.25, 20, 16), "#1e293b"));
  const pointer = kit.mesh(new THREE.ConeGeometry(0.28, 0.8, 16), "#0f172a", [0, 3.35, 0.2]);
  pointer.rotation.z = Math.PI;
  root.add(wheel, pointer);
  return root;
}

function turnWheel(root, { from, to, progress }) {
  const wheel = root.getObjectByName("wheel");
  if (!wheel) return;
  const ease = 1 - (1 - progress) ** 3;
  wheel.rotation.z = from + (to - from) * ease;
}

export default function Toan7XacSuatSim({ experiment, backHref }) {
  const [activity, setActivity] = useState("the");
  const [event, setEvent] = useState("chan");
  const [custom, setCustom] = useState(false);
  const [parts, setParts] = useState(4);
  const [sizes, setSizes] = useState([180, 90]);
  const [target, setTarget] = useState(0);
  const [stats, setStats] = useState({ total: 0, hits: 0, history: [], last: null });
  const [spin, setSpin] = useState({ from: 0, to: 0 });
  const clock = useClock(1, 0.7);

  const isCards = activity === "the";
  const angles = custom ? [sizes[0], sizes[1], 360 - sizes[0] - sizes[1]] : Array(parts).fill(360 / parts);
  const key = angles.join(",");
  const p = isCards
    ? Array.from({ length: 12 }, (_, i) => i + 1).filter(EVENTS[event].test).length / 12
    : (angles[target] ?? 0) / 360;

  const clear = () => {
    setStats({ total: 0, hits: 0, history: [], last: null });
    clock.reset();
  };

  const draw = (times) => {
    let { total, hits, last } = stats;
    const history = [...stats.history];
    let stop = 0;
    for (let i = 0; i < times; i++) {
      let hit;
      if (isCards) {
        last = 1 + Math.floor(Math.random() * 12);
        hit = EVENTS[event].test(last);
      } else {
        stop = Math.random() * 360;
        let sum = 0;
        last = angles.findIndex((a) => stop < (sum += a));
        hit = last === target;
      }
      total++;
      if (hit) hits++;
      history.push([total, hits / total]);
    }
    setStats({ total, hits, history: history.slice(-1000), last });
    if (!isCards) {
      // Quay sao cho điểm dừng nằm đúng dưới kim (vị trí 90°)
      const turn = Math.PI * 2;
      const to = Math.ceil(spin.to / turn) * turn + 3 * turn + ((90 - stop) * Math.PI) / 180;
      setSpin({ from: spin.to, to });
      clock.reset();
      clock.toggle();
    }
  };

  // vòng quay không cần dựng lại sau mỗi lượt
  const picked = isCards ? stats.last : null;
  const build = useCallback(
    (THREE, kit) => (isCards ? buildCards(THREE, kit, picked, event) : buildWheel(THREE, kit, key.split(",").map(Number))),
    [isCards, event, key, picked],
  );

  const select = (value, options, onChange) => (
    <select value={value} onChange={(e) => { onChange(e.target.value); clear(); }} className="w-full rounded-lg border border-border bg-surface p-2 text-xs">
      {options.map(([id, name]) => (
        <option key={id} value={id}>{name}</option>
      ))}
    </select>
  );
  const kind = p === 0 ? "Biến cố không thể" : p === 1 ? "Biến cố chắc chắn" : "Biến cố ngẫu nhiên";

  return (
    <SimulationShell
      title={experiment.title}
      subtitle={experiment.description}
      badge="Toán 7"
      backHref={backHref}
      activities={ACTIVITIES}
      activeActivityId={activity}
      onActivityChange={(id) => {
        setActivity(id);
        clear();
      }}
      onReset={clear}
      controls={
        <>
          {isCards ? (
            select(event, Object.entries(EVENTS).map(([id, e]) => [id, `Biến cố: ${e.name}`]), setEvent)
          ) : (
            <>
              <label className="flex items-center gap-2 text-xs font-semibold">
                <input type="checkbox" checked={custom} onChange={(e) => { setCustom(e.target.checked); setTarget(0); clear(); }} />
                Tự chỉnh góc quạt
              </label>
              {custom ? (
                [0, 1].map((i) => (
                  <ParamSlider key={i} label={`Góc quạt ${COLOR_NAMES[i]}`} value={sizes[i]} min={0} max={360 - sizes[1 - i]} step={10} unit="°" onChange={(x) => { setSizes((old) => old.map((s, k) => (k === i ? x : s))); clear(); }} />
                ))
              ) : (
                <ParamSlider label="Số phần bằng nhau" value={parts} min={2} max={8} onChange={(x) => { setParts(x); setTarget(0); clear(); }} />
              )}
              {select(target, angles.map((_, i) => [i, `Biến cố: kim chỉ ô ${COLOR_NAMES[i]}`]), (x) => setTarget(Number(x)))}
            </>
          )}
          <div className="flex gap-2">
            {[1, 10, 100].map((times) => (
              <button key={times} type="button" disabled={clock.running} onClick={() => draw(times)} className="flex-1 cursor-pointer rounded-xl bg-primary px-2 py-2 text-xs font-bold text-white disabled:opacity-50">
                {isCards ? "Rút" : "Quay"} {times}
              </button>
            ))}
          </div>
        </>
      }
      metrics={
        <MetricGrid columns={3}>
          <MetricCard label="Xác suất lý thuyết" symbol="P" value={p.toFixed(3)} tone="violet" subtext={kind} />
          <MetricCard label="Thực nghiệm k/N" value={stats.total ? (stats.hits / stats.total).toFixed(3) : "—"} tone="primary" subtext={`${stats.hits} / ${stats.total} lần`} />
          <MetricCard label="Kết quả vừa ra" value={stats.last === null || clock.running ? "—" : isCards ? stats.last : COLOR_NAMES[stats.last]} tone="orange" />
        </MetricGrid>
      }
      bottomPanel={
        <>
          <LineChart
            series={[
              { name: "Thực nghiệm k/N", color: "#16a34a", points: stats.history },
              { name: "Lý thuyết P", color: "#7c3aed", points: [[0, p], [Math.max(10, stats.total), p]] },
            ]}
            xMin={Math.max(0, stats.total - 1000)} xMax={Math.max(10, stats.total)} yMin={0} yMax={1} xLabel="Số lần thử" yLabel="Tỉ số"
          />
          <SafetyBanner variant="info">
            {isCards
              ? "12 thẻ giống nhau nên mỗi thẻ đồng khả năng được rút: P = số kết quả thuận lợi / 12."
              : custom
                ? "Các ô không bằng nhau nên không đồng khả năng theo ô; P = góc quạt / 360°."
                : "Các phần bằng nhau nên đồng khả năng: P = 1/n."}{" "}
            P = 0 là biến cố không thể, P = 1 là chắc chắn, 0 &lt; P &lt; 1 là ngẫu nhiên.
          </SafetyBanner>
        </>
      }
    >
      <Scene3D build={build} update={isCards ? undefined : turnWheel} frame={{ ...spin, progress: clock.time }} view={VIEWS[activity]} label="Mô hình 3D trò chơi xác suất" />
    </SimulationShell>
  );
}
