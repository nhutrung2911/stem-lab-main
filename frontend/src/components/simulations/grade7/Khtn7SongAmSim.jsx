"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SimulationShell, ParamSlider, MetricCard, MetricGrid, SafetyBanner } from "@/components/simulations/common";
import Scene3D from "./Scene3D";
import useClock from "./useClock";

const VIEW = { target: [0, 1.2, 0], direction: [0.15, 0.6, 1], size: [13, 6] };
const SPEED = 340; // m/s trong không khí

// 1 m = 0,35 đơn vị 3D
function build3D(THREE, kit, amplitude, distance, wall, hard) {
  const root = new THREE.Group();
  const X = (m) => -5.5 + m * 0.35;
  root.add(
    kit.mesh(new THREE.BoxGeometry(13, 0.1, 3), "#e2e8f0", [0, -0.05, 0]),
    kit.mesh(new THREE.BoxGeometry(0.7, 1.4, 1), "#334155", [X(0) - 0.4, 0.7, 0]),
    kit.mesh(new THREE.CylinderGeometry(0.25 + amplitude / 500, 0.25 + amplitude / 500, 0.15, 24), "#f97316", [X(0), 0.9, 0]).rotateZ(Math.PI / 2),
    kit.label("Nguồn âm", [X(0), 2.1, 0]),
    kit.rod([X(distance), 0, 0], [X(distance), 0.9, 0], "#475569", 0.05),
    kit.mesh(new THREE.SphereGeometry(0.22, 16, 12), "#2563eb", [X(distance), 1, 0]),
    kit.label("Micro", [X(distance), 1.7, 0], "#1d4ed8"),
    kit.mesh(new THREE.BoxGeometry(0.35, 2.6, 2.6), hard ? "#b91c1c" : "#a3a3a3", [X(wall) + 0.2, 1.3, 0]),
    kit.label(hard ? "Vách cứng" : "Tấm tiêu âm", [X(wall), 3.1, 0], hard ? "#b91c1c" : "#525252"),
  );
  const waves = new THREE.Group();
  waves.name = "waves";
  for (let i = 0; i < 24; i++) {
    const ring = kit.mesh(new THREE.TorusGeometry(0.8, 0.025, 6, 40), i < 16 ? "#0ea5e9" : "#f59e0b", [0, 0.9, 0], 0.6);
    ring.rotation.y = Math.PI / 2;
    waves.add(ring);
  }
  root.add(waves);
  root.userData = { start: X(0), end: X(wall), hard, amplitude };
  return root;
}

function moveWaves(root, { time, frequency }) {
  const { start, end, hard, amplitude } = root.userData;
  // Âm càng cao, các mặt sóng càng sít nhau (hình minh họa, không đúng tỉ lệ)
  const gap = Math.max(0.35, 220 / frequency);
  const travel = end - start;
  root.getObjectByName("waves").children.forEach((ring, i) => {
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
    <svg viewBox="0 0 540 165" className="w-full rounded-2xl bg-slate-900" role="img" aria-label="Màn hình dao động ký">
      <line x1="20" x2="520" y1="75" y2="75" stroke="#334155" />
      <polyline points={points} fill="none" stroke="#4ade80" strokeWidth="2" />
      <text x="520" y="155" textAnchor="end" fontSize="12" fill="#94a3b8">Dao động ký: cả khung = 10 ms</text>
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
  const audio = useRef(null);
  const clock = useClock(3600);

  const level = 80 + 20 * Math.log10(amplitude / 100) - 20 * Math.log10(distance);
  const delay = (2 * (wall - distance)) / SPEED;
  const echo = hard && delay >= 1 / 15;

  // AudioContext chỉ được tạo sau khi người dùng bấm bật âm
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
    setSound(!sound);
  };

  useEffect(() => {
    const a = audio.current;
    if (!a) return;
    a.oscillator.frequency.setTargetAtTime(frequency, a.context.currentTime, 0.02);
    // Giữ âm lượng nhỏ, giảm theo khoảng cách
    a.gain.gain.setTargetAtTime(sound ? (0.2 * (amplitude / 100)) / distance : 0, a.context.currentTime, 0.02);
  }, [sound, frequency, amplitude, distance]);

  useEffect(() => () => audio.current?.context.close(), []);

  const build = useCallback(
    (THREE, kit) => build3D(THREE, kit, amplitude, distance, wall, hard),
    [amplitude, distance, wall, hard],
  );

  return (
    <SimulationShell
      title={experiment.title}
      subtitle={experiment.description}
      badge="KHTN 7"
      backHref={backHref}
      isRunning={clock.running}
      onToggleRun={clock.toggle}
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
          <button type="button" onClick={toggleSound} className="w-full cursor-pointer rounded-xl border border-border bg-surface px-3 py-2 text-xs font-semibold">
            {sound ? "🔇 Tắt tiếng (Mute)" : "🔊 Bật âm thanh"}
          </button>
          <ParamSlider label="Tần số" symbol="f" value={frequency} min={100} max={1000} step={20} unit="Hz" onChange={setFrequency} />
          <ParamSlider label="Biên độ nguồn" value={amplitude} min={10} max={100} step={10} unit="%" onChange={setAmplitude} />
          <ParamSlider label="Khoảng cách đến micro" value={distance} min={1} max={10} unit="m" onChange={setDistance} />
          <ParamSlider label="Khoảng cách đến vách" value={wall} min={11} max={30} unit="m" onChange={setWall} />
          <label className="flex items-center gap-2 text-xs font-semibold">
            <input type="checkbox" checked={hard} onChange={(e) => setHard(e.target.checked)} />
            Dùng vách cứng phản xạ âm
          </label>
        </>
      }
      metrics={
        <MetricGrid columns={3}>
          <MetricCard label="Độ cao" value={frequency} unit="Hz" tone="violet" subtext="Tần số càng lớn, âm càng cao" />
          <MetricCard label="Độ to tại micro" value={level.toFixed(1)} unit="dB" tone="orange" subtext="Số liệu mô hình" />
          <MetricCard label="Âm phản xạ đến trễ" value={hard ? delay.toFixed(3) : "—"} unit="s" tone="sky" subtext={echo ? "Nghe được tiếng vang" : "Không nghe tiếng vang"} />
        </MetricGrid>
      }
      bottomPanel={
        <>
          <Scope frequency={frequency} amplitude={amplitude} />
          <SafetyBanner variant="info">
            Biên độ nguồn là dao động của nguồn; độ to tại micro còn giảm theo khoảng cách. Tai nghe được tiếng vang khi âm phản xạ đến sau âm trực tiếp ít nhất 1/15 s.
          </SafetyBanner>
        </>
      }
    >
      <Scene3D build={build} update={moveWaves} frame={{ time: clock.time, frequency }} view={VIEW} label="Mô hình 3D truyền âm và phản xạ âm" />
    </SimulationShell>
  );
}
