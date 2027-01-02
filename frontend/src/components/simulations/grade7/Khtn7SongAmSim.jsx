"use client";

import { useCallback, useEffect, useRef, useState } from "react";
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

const VIEW = { target: [0, 1.2, 0], direction: [0.15, 0.6, 1], size: [13, 6] };
const SPEED = 340; // m/s trong không khí

function createBrickWallTexture(THREE) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#cbd5e1";
  ctx.fillRect(0, 0, 256, 256);

  const brickH = 32;
  const brickW = 64;
  for (let row = 0; row < 8; row += 1) {
    const offset = (row % 2) * (brickW / 2);
    for (let col = -1; col < 5; col += 1) {
      const shade = (row * 3 + col) % 3;
      ctx.fillStyle = ["#991b1b", "#b91c1c", "#7f1d1d"][shade];
      ctx.fillRect(col * brickW + offset + 2, row * brickH + 2, brickW - 4, brickH - 4);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

function build3D(THREE, kit, amplitude, distance, wall, hard) {
  const root = new THREE.Group();
  const X = (m) => -5.5 + m * 0.35;
  root.add(kit.labTable(13.8, 4.2, 0));

  // Thùng loa phòng thí nghiệm vỏ gỗ/đen + màng loa nón + nón chắn bụi kim loại
  root.add(
    kit.mesh(new THREE.BoxGeometry(0.95, 1.65, 1.15), "#1e293b", [X(0) - 0.5, 0.84, 0]),
    kit.metal(new THREE.TorusGeometry(0.38, 0.045, 12, 32), "#64748b", [X(0), 0.95, 0], 0.25).rotateY(Math.PI / 2),
    kit.mesh(
      new THREE.ConeGeometry(0.32 + amplitude / 600, 0.22, 28),
      "#ea580c",
      [X(0) - 0.04, 0.95, 0]
    ).rotateZ(-Math.PI / 2),
    kit.metal(new THREE.SphereGeometry(0.11, 16, 14), "#0f172a", [X(0) + 0.02, 0.95, 0], 0.3),
    kit.label("Loa phát âm", [X(0) - 0.4, 2.25, 0]),

    // Micro tụ điện gắn trên chân đế chrome
    kit.metal(new THREE.CylinderGeometry(0.32, 0.38, 0.08, 24), "#334155", [X(distance), 0.04, 0], 0.3),
    kit.metal(new THREE.CylinderGeometry(0.04, 0.04, 0.92, 14), "#cbd5e1", [X(distance), 0.5, 0], 0.18),
    kit.metal(new THREE.CylinderGeometry(0.11, 0.09, 0.34, 18), "#1e293b", [X(distance), 1.02, 0], 0.28),
    kit.metal(new THREE.SphereGeometry(0.18, 20, 16), "#94a3b8", [X(distance), 1.24, 0], 0.35),
    kit.label("Micro thu âm", [X(distance), 1.85, 0], "#1d4ed8")
  );

  // Vách phản xạ cứng (tường gạch / tấm kính) HOẶC tấm mút gai tiêu âm phòng thu
  if (hard) {
    const brickWall = new THREE.Mesh(
      new THREE.BoxGeometry(0.38, 2.7, 2.8),
      new THREE.MeshStandardMaterial({
        map: createBrickWallTexture(THREE),
        roughness: 0.78,
      })
    );
    brickWall.position.set(X(wall) + 0.22, 1.36, 0);
    brickWall.castShadow = true;
    brickWall.receiveShadow = true;
    root.add(
      brickWall,
      kit.metal(new THREE.BoxGeometry(0.42, 2.76, 0.1), "#475569", [X(wall) + 0.22, 1.36, -1.42], 0.35),
      kit.metal(new THREE.BoxGeometry(0.42, 2.76, 0.1), "#475569", [X(wall) + 0.22, 1.36, 1.42], 0.35)
    );
  } else {
    root.add(
      kit.mesh(new THREE.BoxGeometry(0.26, 2.7, 2.8), "#334155", [X(wall) + 0.28, 1.36, 0])
    );
    // Các khối chóp mút tiêu âm phòng thu
    for (let r = 0; r < 5; r += 1) {
      for (let c = 0; c < 5; c += 1) {
        const py = 0.36 + r * 0.5;
        const pz = -1.0 + c * 0.5;
        const wedge = kit.mesh(
          new THREE.ConeGeometry(0.24, 0.35, 4),
          "#475569",
          [X(wall) + 0.02, py, pz]
        );
        wedge.rotation.z = Math.PI / 2;
        root.add(wedge);
      }
    }
  }
  root.add(
    kit.label(
      hard ? "Vách cứng phản xạ âm" : "Tấm mút gai tiêu âm",
      [X(wall), 3.18, 0],
      hard ? "#b91c1c" : "#475569"
    )
  );

  const waves = new THREE.Group();
  waves.name = "waves";
  for (let i = 0; i < 24; i += 1) {
    const ring = kit.glass(
      new THREE.TorusGeometry(0.82, 0.028, 10, 44),
      i < 16 ? "#0ea5e9" : "#f59e0b",
      [0, 0.95, 0],
      0.58
    );
    ring.rotation.y = Math.PI / 2;
    waves.add(ring);
  }
  root.add(waves);
  root.userData = { start: X(0), end: X(wall), hard, amplitude };
  return root;
}

function moveWaves(root, { time, frequency }) {
  const { start, end, hard, amplitude } = root.userData;
  const gap = Math.max(0.35, 220 / frequency);
  const travel = end - start;
  const waves = root.getObjectByName("waves");
  if (!waves) return;
  waves.children.forEach((ring, i) => {
    const back = i >= 16;
    const s = ((back ? i - 16 : i) * gap + time * 2.5) % (16 * gap);
    ring.visible = s <= travel && (!back || hard);
    ring.position.x = back ? end - s : start + s;
    ring.scale.setScalar(0.4 + amplitude / 150);
  });
}

function Scope({ frequency, amplitude }) {
  const points = Array.from({ length: 501 }, (_, i) => {
    const t = (i / 500) * 0.01; // cửa sổ 10 ms
    return `${20 + i},${75 - (amplitude / 100) * 60 * Math.sin(2 * Math.PI * frequency * t)}`;
  }).join(" ");
  return (
    <svg
      viewBox="0 0 540 165"
      className="w-full rounded-2xl bg-slate-900"
      role="img"
      aria-label="Màn hình dao động ký"
    >
      <line x1="20" x2="520" y1="75" y2="75" stroke="#334155" />
      <polyline points={points} fill="none" stroke="#4ade80" strokeWidth="2" />
      <text x="520" y="155" textAnchor="end" fontSize="12" fill="#94a3b8">
        Dao động ký: cả khung = 10 ms
      </text>
    </svg>
  );
}

export default function Khtn7SongAmSim({ experiment, backHref }) {
  const [frequency, setFrequency] = useState(440);
  const [amplitude, setAmplitude] = useState(50);
  const [distance, setDistance] = useState(4);
  const [wall, setWall] = useState(20);
  const [hard, setHard] = useState(true);
  const [sound, setSound] = useState(false);
  const [rows, setRows] = useState([]);
  const audio = useRef(null);
  const clock = useClock(3600);

  const level =
    80 + 20 * Math.log10(amplitude / 100) - 20 * Math.log10(distance);
  const delay = (2 * (wall - distance)) / SPEED;
  const echo = hard && delay >= 1 / 15;

  const toggleSound = () => {
    if (!sound && !audio.current) {
      const context = new AudioContext();
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      gain.gain.value = 0;
      oscillator.connect(gain).connect(context.destination);
      oscillator.start();
      audio.current = { context, oscillator, gain };
    }
    audio.current?.context.resume();
    setSound((s) => !s);
  };

  useEffect(() => {
    const a = audio.current;
    if (!a) return;
    a.oscillator.frequency.setTargetAtTime(
      frequency,
      a.context.currentTime,
      0.02
    );
    a.gain.gain.setTargetAtTime(
      sound ? (0.2 * (amplitude / 100)) / distance : 0,
      a.context.currentTime,
      0.02
    );
  }, [sound, frequency, amplitude, distance]);

  useEffect(() => () => audio.current?.context.close(), []);

  const build = useCallback(
    (THREE, kit) => build3D(THREE, kit, amplitude, distance, wall, hard),
    [amplitude, distance, wall, hard]
  );

  const handleRecord = () => {
    setRows((prev) => [
      {
        id: Date.now(),
        freq: `${frequency} Hz`,
        ampDist: `${amplitude}% • d = ${distance} m`,
        level: `${level.toFixed(1)} dB`,
        echo: !hard
          ? "Tiêu âm (không vang)"
          : echo
            ? `Có tiếng vang (${delay.toFixed(3)} s)`
            : `Chưa đủ 1/15 s (${delay.toFixed(3)} s)`,
      },
      ...prev,
    ]);
  };

  return (
    <SimulationShell
      title={experiment.title}
      subtitle="Phòng thí nghiệm Sóng âm 3D: quan sát sự lan truyền, phản xạ sóng âm kèm dao động ký để phân biệt tần số (độ cao) và biên độ – khoảng cách (độ to)."
      badge="KHTN 7 • Sóng âm 3D"
      backHref={backHref}
      isRunning={clock.running}
      onToggleRun={clock.toggle}
      onRecord={handleRecord}
      onReset={() => {
        clock.reset();
        setSound(false);
        setFrequency(440);
        setAmplitude(50);
        setDistance(4);
        setWall(20);
        setHard(true);
      }}
      safetyNote={experiment.safetyNote}
      controls={
        <>
          <button
            type="button"
            onClick={toggleSound}
            className={`w-full cursor-pointer rounded-xl border px-3 py-2 text-xs font-bold ${
              sound
                ? "border-primary bg-secondary-light text-primary-dark"
                : "border-border bg-background text-text-secondary"
            }`}
          >
            {sound ? "🔇 Tắt âm thanh (Mute)" : "🔊 Bật âm thanh thử nghiệm"}
          </button>
          <ParamSlider
            label="Tần số dao động"
            symbol="f"
            value={frequency}
            min={100}
            max={1000}
            step={20}
            unit="Hz"
            onChange={setFrequency}
          />
          <ParamSlider
            label="Biên độ nguồn âm"
            value={amplitude}
            min={10}
            max={100}
            step={10}
            unit="%"
            onChange={setAmplitude}
          />
          <ParamSlider
            label="Khoảng cách đến micro"
            value={distance}
            min={1}
            max={10}
            unit="m"
            onChange={setDistance}
          />
          <ParamSlider
            label="Khoảng cách đến vách phản xạ"
            value={wall}
            min={11}
            max={30}
            unit="m"
            onChange={setWall}
          />
          <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-border bg-background px-3 py-2 text-xs font-semibold text-text-primary">
            <input
              type="checkbox"
              checked={hard}
              onChange={(e) => setHard(e.target.checked)}
              className="accent-primary"
            />
            Dùng vách cứng phản xạ âm (bỏ chọn: tấm tiêu âm)
          </label>
        </>
      }
      metrics={
        <MetricGrid columns={3}>
          <MetricCard
            label="Độ cao (Tần số)"
            symbol="f"
            value={frequency}
            unit="Hz"
            tone="violet"
            subtext="Tần số càng lớn, âm càng bổng"
          />
          <MetricCard
            label="Độ to tại micro"
            value={level.toFixed(1)}
            unit="dB"
            tone="orange"
            subtext="Giảm khi tăng khoảng cách"
          />
          <MetricCard
            label="Âm phản xạ đến trễ"
            value={hard ? delay.toFixed(3) : "—"}
            unit="s"
            tone={echo ? "primary" : "sky"}
            subtext={echo ? "Nghe được tiếng vang (≥ 1/15 s)" : "Không nghe tiếng vang"}
          />
        </MetricGrid>
      }
      bottomPanel={
        <div className="space-y-4">
          <Scope frequency={frequency} amplitude={amplitude} />
          <SafetyBanner variant="info" title="Phân biệt biên độ, độ to và tiếng vang">
            Biên độ là độ lệch lớn nhất của nguồn âm; độ to tại tai (dB) còn
            giảm khi tăng khoảng cách tới nguồn. Tai nghe được tiếng vang khi âm
            phản xạ đến sau âm trực tiếp ít nhất 1/15 giây.
          </SafetyBanner>
          <MeasurementTable
            columns={[
              { key: "freq", label: "Tần số f", align: "center" },
              { key: "ampDist", label: "Biên độ & vị trí" },
              { key: "level", label: "Độ to (dB)", align: "right" },
              { key: "echo", label: "Phản xạ / Tiếng vang" },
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
        update={moveWaves}
        frame={{ time: clock.time, frequency }}
        view={VIEW}
        label="Mô hình 3D truyền âm và phản xạ âm"
      />
    </SimulationShell>
  );
}
