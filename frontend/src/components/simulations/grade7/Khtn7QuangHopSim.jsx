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
  "Bước 1: Che một phần lá bằng băng giấy đen (cả 2 mặt), đưa cây ra chiếu sáng 4–6 giờ.",
  "Bước 2: Đun lá trong nước sôi, rồi đun cách thủy trong cồn 90° để tẩy sạch diệp lục.",
  "Bước 3: Rửa sạch lá bằng nước ấm trong đĩa Petri để làm mềm lá.",
  "Bước 4: Nhỏ dung dịch iodine loãng lên lá: phần chiếu sáng hóa xanh tím (có tinh bột), phần bị che màu vàng nâu.",
];
const VIEW = { target: [0, 1.8, 0], direction: [0.18, 0.48, 1], size: [10.5, 6.8] };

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

function createStageLeafTexture(THREE, stage) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;

  const paintFallback = () => {
    ctx.clearRect(0, 0, 512, 512);
    const fill = ["#16a34a", "#e5e3c2", "#edeccf", "#1e1b4b"][stage];
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.ellipse(256, 256, 145, 220, 0, 0, Math.PI * 2);
    ctx.fill();
    if (stage === 3) {
      ctx.fillStyle = "#c99a3e";
      ctx.fillRect(90, 200, 332, 112);
    }
    tex.needsUpdate = true;
  };
  paintFallback();

  if (typeof window !== "undefined") {
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      ctx.clearRect(0, 0, 512, 512);
      const scale = Math.min(480 / img.width, 480 / img.height);
      const w = img.width * scale;
      const h = img.height * scale;
      ctx.drawImage(img, (512 - w) / 2, (512 - h) / 2, w, h);

      const imgData = ctx.getImageData(0, 0, 512, 512);
      const d = imgData.data;
      for (let y = 0; y < 512; y += 1) {
        for (let x = 0; x < 512; x += 1) {
          const i = (y * 512 + x) * 4;
          const r = d[i];
          const g = d[i + 1];
          const b = d[i + 2];
          const minC = Math.min(r, g, b);
          const greenExcess = g - Math.max(r, b);
          if (minC > 238 && greenExcess < 12) {
            d[i + 3] = 0;
            continue;
          }
          // Áp hiệu ứng hóa học thực tế theo từng bước thí nghiệm
          const lum = (0.3 * r + 0.59 * g + 0.11 * b) / 255;
          if (stage === 1 || stage === 2) {
            // Đã tẩy diệp lục -> lá trắng ngà vàng nhạt
            d[i] = Math.round(215 + lum * 35);
            d[i + 1] = Math.round(208 + lum * 34);
            d[i + 2] = Math.round(168 + lum * 32);
          } else if (stage === 3) {
            // Vùng băng giấy đen (giữa lá) không có tinh bột -> vàng nâu iodine; vùng chiếu sáng -> xanh tím đen
            const inCoveredBand = y >= 198 && y <= 314;
            if (inCoveredBand) {
              d[i] = Math.round(175 + lum * 55);
              d[i + 1] = Math.round(125 + lum * 45);
              d[i + 2] = Math.round(45 + lum * 30);
            } else {
              d[i] = Math.round(24 + lum * 36);
              d[i + 1] = Math.round(22 + lum * 34);
              d[i + 2] = Math.round(68 + lum * 62);
            }
          }
        }
      }
      ctx.putImageData(imgData, 0, 0);
      tex.needsUpdate = true;
    };
    img.src = "/images/simulations/leaf-macro.jpg";
  }

  return tex;
}

function buildLeaf(THREE, kit, stage) {
  const root = new THREE.Group();
  root.add(kit.labTable(10.5, 5.2, 0));

  // Bước 2: Đun cách thủy lá trong ống nghiệm cồn 90° đặt trong cốc nước nóng trên kiềng 3 chân
  if (stage === 1) {
    // Kiềng 3 chân kim loại + lưới tản nhiệt + đèn cồn (đã tắt lửa khi đun cồn an toàn)
    const ring = kit.metal(new THREE.TorusGeometry(1.15, 0.06, 12, 36), "#334155", [0, 1.45, 0], 0.35);
    ring.rotation.x = Math.PI / 2;
    root.add(ring);
    for (let i = 0; i < 3; i += 1) {
      const a = (i * Math.PI * 2) / 3 + 0.4;
      root.add(kit.rod([Math.cos(a) * 1.15, 0, Math.sin(a) * 1.15], [Math.cos(a) * 1.05, 1.45, Math.sin(a) * 1.05], "#334155", 0.055));
    }
    root.add(
      kit.metal(new THREE.BoxGeometry(2.3, 0.06, 2.3), "#64748b", [0, 1.5, 0], 0.55),
      // Đèn cồn (đã đậy nắp tắt lửa để an toàn khi đun cách thủy cồn)
      kit.glass(new THREE.CylinderGeometry(0.42, 0.55, 0.65, 28), "#e0f2fe", [0, 0.34, 0], 0.48),
      kit.metal(new THREE.CylinderGeometry(0.18, 0.22, 0.22, 20), "#d97706", [0, 0.72, 0], 0.25),
      // Cốc nước nóng bên ngoài
      kit.beaker({ radius: 1.05, height: 2.1, liquidRatio: 0.72, liquidColor: "#7dd3fc", liquidOpacity: 0.42, position: [0, 1.54, 0] }),
      // Ống nghiệm chứa cồn 90° ngâm lá (màu xanh diệp lục tan ra cồn)
      kit.glass(new THREE.CylinderGeometry(0.42, 0.42, 2.2, 28), "#f0f9ff", [0, 2.95, 0], 0.42),
      kit.mesh(new THREE.CylinderGeometry(0.38, 0.38, 1.25, 24), "#4ade80", [0, 2.5, 0], 0.46),
      kit.label("Đun cách thủy trong cồn 90° (tẩy diệp lục)", [0, 4.55, 0], "#b45309")
    );
    return root;
  }

  // Đĩa Petri thủy tinh borosilicate đựng lá cây thật
  const petriPts = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(2.65, 0),
    new THREE.Vector2(2.72, 0.06),
    new THREE.Vector2(2.72, 0.34),
    new THREE.Vector2(2.62, 0.34),
    new THREE.Vector2(2.62, 0.08),
    new THREE.Vector2(0, 0.08),
  ];
  root.add(kit.glass(new THREE.LatheGeometry(petriPts, 52), "#f0f9ff", [0, 0.01, 0], 0.42));
  root.add(kit.mesh(new THREE.CylinderGeometry(2.55, 2.55, 0.02, 48), "#f8fafc", [0, 0.09, 0]));

  // Lá cây thật cong nhẹ (từ ảnh macro /images/simulations/leaf-macro.jpg)
  const leafGeo = new THREE.PlaneGeometry(3.8, 3.8, 24, 24);
  leafGeo.rotateX(-Math.PI / 2);
  const pos = leafGeo.attributes.position;
  for (let i = 0; i < pos.count; i += 1) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    pos.setY(i, Math.abs(x) * 0.06 + Math.cos(z * 0.65) * 0.06);
  }
  leafGeo.computeVertexNormals();
  const leafMesh = new THREE.Mesh(
    leafGeo,
    new THREE.MeshPhysicalMaterial({
      map: createStageLeafTexture(THREE, stage),
      transparent: true,
      alphaTest: 0.14,
      roughness: 0.42,
      clearcoat: stage === 2 || stage === 3 ? 0.55 : 0.25,
      side: THREE.DoubleSide,
    })
  );
  leafMesh.position.set(0, 0.22, 0);
  leafMesh.rotation.y = Math.PI / 2;
  root.add(leafMesh);

  if (stage === 0) {
    // Băng giấy đen kẹp kín phần giữa lá bằng kẹp giấy kim loại
    root.add(
      kit.mesh(new THREE.BoxGeometry(0.95, 0.16, 2.55), "#0f172a", [0, 0.34, 0]),
      kit.metal(new THREE.BoxGeometry(0.16, 0.22, 0.45), "#cbd5e1", [0, 0.38, 1.32], 0.18),
      kit.label("Băng giấy đen che kín 2 mặt lá", [0, 1.45, 0], "#1e293b")
    );
  }
  if (stage === 2) {
    root.add(kit.label("Rửa lá mềm trong nước ấm", [0, 1.45, 0], "#0284c7"));
  }
  if (stage === 3) {
    // Ống nhỏ giọt dung dịch iodine phía trên lá
    root.add(
      kit.glass(new THREE.CylinderGeometry(0.1, 0.04, 1.4, 16), "#fde68a", [1.3, 1.6, 0.2], 0.65),
      kit.mesh(new THREE.SphereGeometry(0.18, 16, 14), "#92400e", [1.3, 2.35, 0.2]),
      kit.mesh(new THREE.SphereGeometry(0.07, 12, 12), "#b45309", [1.3, 0.72, 0.2]),
      kit.label("Phần che: vàng nâu (không tinh bột)", [0, 1.45, -1.6], "#92400e"),
      kit.label("Phần chiếu sáng: xanh tím (có tinh bột)", [0, 1.45, 1.6], "#312e81")
    );
  }
  return root;
}

function buildAquarium(THREE, kit, light, rate) {
  const root = new THREE.Group();
  root.add(kit.labTable(11.5, 5.2, 0));

  // Cốc thủy tinh borosilicate có vạch chia chứa dung dịch NaHCO₃ loãng
  root.add(
    kit.beaker({
      radius: 1.65,
      height: 3.55,
      liquidRatio: 0.84,
      liquidColor: "#bae6fd",
      liquidOpacity: 0.36,
      position: [0.4, 0, 0],
    })
  );

  // Bó rong đuôi chó xanh mượt nhiều nhánh lá vòng quanh thân
  for (let stemIdx = -1; stemIdx <= 1; stemIdx += 1) {
    const sx = 0.4 + stemIdx * 0.22;
    const sz = stemIdx * 0.14;
    root.add(kit.rod([sx, 0.1, sz], [sx, 2.05 - Math.abs(stemIdx) * 0.2, sz], "#15803d", 0.055));
    for (let y = 0.28; y < 1.95 - Math.abs(stemIdx) * 0.2; y += 0.18) {
      for (let k = 0; k < 5; k += 1) {
        const a = (k * Math.PI * 2) / 5 + y * 3.5 + stemIdx;
        root.add(
          kit.rod(
            [sx, y, sz],
            [sx + Math.cos(a) * 0.44, y + 0.12, sz + Math.sin(a) * 0.44],
            "#22c55e",
            0.028
          )
        );
      }
    }
  }

  // Phễu thủy tinh úp ngược (LatheGeometry) + Ống nghiệm úp ngược hứng khí O₂
  const funnelPts = [
    new THREE.Vector2(1.18, 0.0),
    new THREE.Vector2(0.18, 1.15),
    new THREE.Vector2(0.18, 1.9),
  ];
  root.add(kit.glass(new THREE.LatheGeometry(funnelPts, 36), "#f0f9ff", [0.4, 1.45, 0], 0.42));

  const tubePts = [
    new THREE.Vector2(0.28, 0.0),
    new THREE.Vector2(0.28, 2.05),
    new THREE.Vector2(0.22, 2.25),
    new THREE.Vector2(0.0, 2.32),
  ];
  root.add(kit.glass(new THREE.LatheGeometry(tubePts, 32), "#f0f9ff", [0.4, 2.85, 0], 0.46));

  // Đèn bàn phòng thí nghiệm có chao phản quang + bóng sáng + PointLight
  root.add(
    kit.metal(new THREE.CylinderGeometry(0.65, 0.78, 0.16, 28), "#334155", [-3.8, 0.08, 0], 0.35),
    kit.metal(new THREE.CylinderGeometry(0.07, 0.08, 2.6, 16), "#cbd5e1", [-3.8, 1.38, 0], 0.2),
    kit.rod([-3.8, 2.65, 0], [-2.9, 2.5, 0], "#cbd5e1", 0.065)
  );
  const shade = kit.metal(new THREE.ConeGeometry(0.62, 0.85, 28, 1, true), "#1e293b", [-2.65, 2.42, 0], 0.3);
  shade.rotation.z = Math.PI / 2 + 0.18;
  root.add(shade);

  const bulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.26, 20, 16),
    new THREE.MeshBasicMaterial({ color: light > 0 ? "#fef08a" : "#64748b" })
  );
  bulb.position.set(-2.45, 2.38, 0);
  root.add(bulb);

  if (light > 0) {
    const lampLight = new THREE.PointLight("#fef08a", (light / 100) * 4.5, 10, 1.4);
    lampLight.position.set(-2.2, 2.38, 0);
    root.add(lampLight);
  }
  root.add(kit.label(`Đèn chiếu sáng ${light}%`, [-3.4, 3.45, 0], "#a16207"));

  // Bọt khí oxygen lấp lánh nổi lên từ cành rong vào ống nghiệm
  const bubbles = new THREE.Group();
  bubbles.name = "bubbles";
  for (let i = 0; i < Math.ceil(rate / 2.5); i += 1) {
    bubbles.add(
      kit.glass(new THREE.SphereGeometry(0.075, 12, 10), "#ffffff", [0.4, 2.2, 0], 0.82)
    );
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
      0.4 + Math.sin(i * 2.4 + time * 3) * 0.12,
      2.2 + phase * 2.55,
      Math.cos(i * 2.4 + time * 3) * 0.12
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
      subtitle="Phòng thí nghiệm Sinh học 3D: thực hành phát hiện tinh bột trên lá cây thật bằng iodine và khảo sát tốc độ thoát bọt khí ở rong đuôi chó theo ánh sáng, CO₂ và nhiệt độ."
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
