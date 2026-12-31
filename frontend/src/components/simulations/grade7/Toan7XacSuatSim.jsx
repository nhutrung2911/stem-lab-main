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

const ACTIVITIES = [
  {
    id: "rut-the-1-12",
    title: "Hoạt động 1: Rút thẻ đồng chất (1 – 12)",
    description:
      "Hộp gồm 12 tấm thẻ giống hệt nhau đánh số 1 đến 12, rút ngẫu nhiên 1 thẻ rồi hoàn lại để đối chiếu xác suất lý thuyết với thực nghiệm.",
  },
  {
    id: "vong-quay-hinh-quat",
    title: "Hoạt động 2: Vòng quay chia quạt (đồng khả năng & tùy chỉnh góc)",
    description:
      "So sánh vòng quay chia đều n phần (P = 1/n) với vòng quay có góc quạt khác nhau (P = góc quạt / 360°).",
  },
];

const EVENTS = {
  chan: { name: "Số chẵn", test: (n) => n % 2 === 0 },
  nguyento: { name: "Số nguyên tố", test: (n) => [2, 3, 5, 7, 11].includes(n) },
  chia3: { name: "Số chia hết cho 3", test: (n) => n % 3 === 0 },
  chacchan: { name: "Số nhỏ hơn 13 (Chắc chắn)", test: (n) => n < 13 },
  khongthe: { name: "Số lớn hơn 12 (Không thể)", test: (n) => n > 12 },
};
const COLORS = [
  "#ef4444",
  "#3b82f6",
  "#22c55e",
  "#eab308",
  "#a855f7",
  "#f97316",
  "#14b8a6",
  "#ec4899",
];
const COLOR_NAMES = [
  "đỏ",
  "xanh dương",
  "xanh lá",
  "vàng",
  "tím",
  "cam",
  "xanh ngọc",
  "hồng",
];
const VIEWS = {
  "rut-the-1-12": { target: [0, 0, 0], direction: [0, 0.3, 1], size: [11, 7] },
  "vong-quay-hinh-quat": {
    target: [0, 0, 0],
    direction: [0, 0.3, 1],
    size: [10, 9.5],
  },
};

function buildCards(THREE, kit, picked, event) {
  const root = new THREE.Group();
  for (let n = 1; n <= 12; n++) {
    const x = (((n - 1) % 6) - 2.5) * 1.6;
    const y = n <= 6 ? 1.2 : -1.2;
    const z = picked === n ? 1 : 0;
    const color =
      picked === n ? "#f97316" : EVENTS[event].test(n) ? "#86efac" : "#e2e8f0";
    root.add(
      kit.mesh(new THREE.BoxGeometry(1.3, 2, 0.12), color, [x, y, z]),
      kit.label(String(n), [x, y, z + 0.2], "#1e293b", 0.6)
    );
  }
  return root;
}

function buildWheel(THREE, kit, angles) {
  const root = new THREE.Group();
  const wheel = new THREE.Group();
  wheel.name = "wheel";
  // Đế đĩa gỗ dày tạo khối 3D thật cho vòng quay
  const backing = kit.wood(
    new THREE.CylinderGeometry(3.04, 3.04, 0.22, 64),
    "#334155",
    [0, 0, -0.14]
  );
  backing.rotation.x = Math.PI / 2;
  wheel.add(backing);

  let start = 0;
  angles.forEach((degrees, i) => {
    const length = (degrees * Math.PI) / 180;
    if (length > 0) {
      wheel.add(
        kit.mesh(new THREE.CircleGeometry(2.96, 64, start, length), COLORS[i], [0, 0, 0.01])
      );
      // Đinh chốt đồng thau tại ranh giới mỗi hình quạt
      wheel.add(
        kit.metal(
          new THREE.SphereGeometry(0.08, 12, 12),
          "#f59e0b",
          [Math.cos(start) * 2.82, Math.sin(start) * 2.82, 0.08],
          0.18
        )
      );
    }
    start += length;
  });
  wheel.add(
    kit.metal(new THREE.TorusGeometry(3.02, 0.12, 14, 96), "#cbd5e1", [0, 0, 0], 0.2),
    kit.metal(new THREE.CylinderGeometry(0.34, 0.38, 0.24, 24), "#d97706", [0, 0, 0.08], 0.2).rotateX(Math.PI / 2)
  );
  const pointer = kit.metal(
    new THREE.ConeGeometry(0.28, 0.82, 18),
    "#dc2626",
    [0, 3.4, 0.22],
    0.22
  );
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

function simulateDraws(times, { isCards, event, angles, target, prevStats }) {
  let { total, hits, last } = prevStats;
  const history = [...prevStats.history];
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
  return {
    nextStats: { total, hits, history: history.slice(-1000), last },
    stop,
  };
}

export default function Toan7XacSuatSim({ experiment, backHref }) {
  const [activityId, setActivityId] = useState("rut-the-1-12");
  const [event, setEvent] = useState("chan");
  const [custom, setCustom] = useState(false);
  const [parts, setParts] = useState(4);
  const [sizes, setSizes] = useState([180, 90]);
  const [target, setTarget] = useState(0);
  const [stats, setStats] = useState({
    total: 0,
    hits: 0,
    history: [],
    last: null,
  });
  const [spin, setSpin] = useState({ from: 0, to: 0 });
  const [rows, setRows] = useState([]);
  const clock = useClock(1, 0.7);

  const isCards = activityId === "rut-the-1-12";
  const angles = custom
    ? [sizes[0], sizes[1], 360 - sizes[0] - sizes[1]]
    : Array.from({ length: parts }, () => 360 / parts);
  const p = isCards
    ? Array.from({ length: 12 }, (_, i) => i + 1).filter(EVENTS[event].test)
        .length / 12
    : (angles[target] ?? 0) / 360;

  const clear = () => {
    setStats({ total: 0, hits: 0, history: [], last: null });
    clock.reset();
  };

  const draw = (times) => {
    const { nextStats, stop } = simulateDraws(times, {
      isCards,
      event,
      angles,
      target,
      prevStats: stats,
    });
    setStats(nextStats);
    if (!isCards) {
      const turn = Math.PI * 2;
      const to =
        Math.ceil(spin.to / turn) * turn +
        3 * turn +
        ((90 - stop) * Math.PI) / 180;
      setSpin({ from: spin.to, to });
      clock.reset();
      clock.toggle();
    }
  };

  const picked = isCards ? stats.last : null;
  const build = useCallback(
    (THREE, kit) => {
      if (isCards) {
        return buildCards(THREE, kit, picked, event);
      }
      const wheelAngles = custom
        ? [sizes[0], sizes[1], 360 - sizes[0] - sizes[1]]
        : Array.from({ length: parts }, () => 360 / parts);
      return buildWheel(THREE, kit, wheelAngles);
    },
    [isCards, event, custom, sizes, parts, picked]
  );

  const handleRecord = () => {
    setRows((prev) => [
      {
        id: Date.now(),
        mode: isCards ? "Rút thẻ 1–12" : custom ? "Vòng quay tự chỉnh" : `Vòng quay ${parts} phần`,
        event: isCards ? EVENTS[event].name : `Ô màu ${COLOR_NAMES[target]}`,
        theory: p.toFixed(3),
        exp: stats.total
          ? `${(stats.hits / stats.total).toFixed(3)} (${stats.hits}/${stats.total})`
          : "Chưa thử",
      },
      ...prev,
    ]);
  };

  const kind =
    p === 0
      ? "Biến cố không thể"
      : p === 1
        ? "Biến cố chắc chắn"
        : "Biến cố ngẫu nhiên";

  return (
    <SimulationShell
      title={experiment.title}
      subtitle="Phòng thí nghiệm Xác suất 3D: thực hành rút thẻ đồng chất và quay đĩa chia quạt để đối chiếu xác suất lý thuyết với tần suất thực nghiệm k/N."
      badge="Toán 7 • Xác suất 3D"
      backHref={backHref}
      activities={ACTIVITIES}
      activeActivityId={activityId}
      onActivityChange={(id) => {
        setActivityId(id);
        clear();
      }}
      onRecord={handleRecord}
      onReset={clear}
      controls={
        <>
          {isCards ? (
            <div>
              <label className="block text-xs font-bold text-text-primary">
                Chọn biến cố cần khảo sát
              </label>
              <select
                value={event}
                onChange={(e) => {
                  setEvent(e.target.value);
                  clear();
                }}
                className="mt-1.5 w-full rounded-xl border border-border bg-background px-3 py-2 text-xs font-semibold text-text-primary"
              >
                {Object.entries(EVENTS).map(([id, e]) => (
                  <option key={id} value={id}>
                    {e.name}
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <>
              <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-border bg-background px-3 py-2 text-xs font-semibold text-text-primary">
                <input
                  type="checkbox"
                  checked={custom}
                  onChange={(e) => {
                    setCustom(e.target.checked);
                    setTarget(0);
                    clear();
                  }}
                  className="accent-primary"
                />
                Tự chỉnh góc ở tâm từng hình quạt
              </label>
              {custom ? (
                [0, 1].map((i) => (
                  <ParamSlider
                    key={i}
                    label={`Góc quạt màu ${COLOR_NAMES[i]}`}
                    value={sizes[i]}
                    min={0}
                    max={360 - sizes[1 - i]}
                    step={10}
                    unit="°"
                    onChange={(x) => {
                      setSizes((old) => old.map((s, k) => (k === i ? x : s)));
                      clear();
                    }}
                  />
                ))
              ) : (
                <ParamSlider
                  label="Số phần quạt bằng nhau"
                  value={parts}
                  min={2}
                  max={8}
                  onChange={(x) => {
                    setParts(x);
                    setTarget(0);
                    clear();
                  }}
                />
              )}
              <div>
                <label className="block text-xs font-bold text-text-primary">
                  Biến cố kim chỉ vào ô màu
                </label>
                <select
                  value={target}
                  onChange={(e) => {
                    setTarget(Number(e.target.value));
                    clear();
                  }}
                  className="mt-1.5 w-full rounded-xl border border-border bg-background px-3 py-2 text-xs font-semibold text-text-primary"
                >
                  {angles.map((_, i) => (
                    <option key={i} value={i}>
                      Ô màu {COLOR_NAMES[i]} ({Math.round(angles[i])}°)
                    </option>
                  ))}
                </select>
              </div>
            </>
          )}
          <div className="grid grid-cols-3 gap-2">
            {[1, 10, 100].map((times) => (
              <button
                key={times}
                type="button"
                disabled={clock.running}
                onClick={() => draw(times)}
                className="cursor-pointer rounded-xl bg-primary px-2 py-2 text-xs font-bold text-white transition hover:bg-primary-hover disabled:opacity-50"
              >
                {isCards ? "Rút" : "Quay"} {times}
              </button>
            ))}
          </div>
        </>
      }
      metrics={
        <MetricGrid columns={3}>
          <MetricCard
            label="Xác suất lý thuyết"
            symbol="P"
            value={p.toFixed(3)}
            tone="violet"
            subtext={kind}
          />
          <MetricCard
            label="Xác suất thực nghiệm"
            symbol="k/N"
            value={stats.total ? (stats.hits / stats.total).toFixed(3) : "—"}
            tone="primary"
            subtext={`${stats.hits} / ${stats.total} lần`}
          />
          <MetricCard
            label="Kết quả vừa ra"
            value={
              stats.last === null || clock.running
                ? "—"
                : isCards
                  ? `Thẻ số ${stats.last}`
                  : `Ô ${COLOR_NAMES[stats.last]}`
            }
            tone="orange"
          />
        </MetricGrid>
      }
      bottomPanel={
        <div className="space-y-4">
          <LineChart
            series={[
              { name: "Thực nghiệm k/N", color: "#16a34a", points: stats.history },
              {
                name: "Lý thuyết P",
                color: "#7c3aed",
                points: [
                  [0, p],
                  [Math.max(10, stats.total), p],
                ],
              },
            ]}
            xMin={Math.max(0, stats.total - 1000)}
            xMax={Math.max(10, stats.total)}
            yMin={0}
            yMax={1}
            xLabel="Số lần thử"
            yLabel="Tỉ số"
          />
          <SafetyBanner variant="info" title="Phân biệt xác suất lý thuyết và thực nghiệm">
            {isCards
              ? "12 thẻ giống nhau nên mỗi thẻ đồng khả năng: P = số kết quả thuận lợi / 12."
              : custom
                ? "Các hình quạt có diện tích khác nhau nên không đồng khả năng theo số ô; xác suất tỉ lệ với góc ở tâm: P = góc quạt / 360°."
                : "Các phần quạt có góc ở tâm bằng nhau nên đồng khả năng: P = 1/n."}{" "}
            Khi số lần thử N càng lớn, tần suất thực nghiệm k/N càng tiến gần xác suất lý thuyết P.
          </SafetyBanner>
          <MeasurementTable
            columns={[
              { key: "mode", label: "Phép thử" },
              { key: "event", label: "Biến cố" },
              { key: "theory", label: "Lý thuyết P", align: "right" },
              { key: "exp", label: "Thực nghiệm k/N", align: "right" },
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
        update={isCards ? undefined : turnWheel}
        frame={{ ...spin, progress: clock.time }}
        view={VIEWS[activityId]}
        label="Mô hình 3D trò chơi xác suất"
      />
    </SimulationShell>
  );
}
