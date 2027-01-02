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
import useClock from "./useClock";

const VIEW = { target: [0, 2.25, 0], direction: [0.12, 0.45, 1], size: [13.5, 7.2] };
const LOWER_MIN = 3;
const UPPER_MIN = 12;

const mix = (THREE, from, to, t) =>
  new THREE.Color(from)
    .lerp(new THREE.Color(to), Math.max(0, Math.min(1, t)))
    .getStyle();

function createRealFlowerTexture(THREE, dyeAmount) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;

  if (typeof window !== "undefined") {
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const ctx = canvas.getContext("2d");
      ctx.clearRect(0, 0, 512, 512);
      ctx.drawImage(img, 0, 0, 512, 512);
      const id = ctx.getImageData(0, 0, 512, 512);
      const d = id.data;
      const amt = Math.max(0, Math.min(1, dyeAmount));
      for (let y = 0; y < 512; y += 1) {
        for (let x = 0; x < 512; x += 1) {
          const i = (y * 512 + x) * 4;
          const r = d[i];
          const g = d[i + 1];
          const b = d[i + 2];
          const dist = Math.hypot(x - 256, y - 256);
          // Vùng ngoài đường tròn cánh hoa và nền trắng thuần -> tách alpha trong suốt
          if (dist > 236 && Math.min(r, g, b) > 238) {
            d[i + 3] = 0;
            continue;
          }
          if (dist > 180 && Math.min(r, g, b) > 247 && Math.max(r, g, b) - Math.min(r, g, b) < 6) {
            d[i + 3] = 0;
            continue;
          }
          // Nhuộm hồng đỏ dọc cánh hoa trắng (tránh phần nhụy vàng ở tâm dist < 72)
          const isYellowCenter = r > 180 && g > 130 && b < 90 && dist < 85;
          if (!isYellowCenter && amt > 0.02) {
            const veinBoost = Math.min(1, amt * (1.15 - (dist / 260) * 0.35));
            d[i] = Math.round(r * (1 - veinBoost * 0.08) + 225 * veinBoost * 0.08);
            d[i + 1] = Math.round(g * (1 - veinBoost * 0.62));
            d[i + 2] = Math.round(b * (1 - veinBoost * 0.48));
          }
        }
      }
      ctx.putImageData(id, 0, 0);
      tex.needsUpdate = true;
    };
    img.src = "/images/simulations/white-flower-specimen.jpg";
  }
  return tex;
}

function createRealStemSliceTexture(THREE, dyeAmount) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;

  if (typeof window !== "undefined") {
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const ctx = canvas.getContext("2d");
      ctx.clearRect(0, 0, 512, 512);
      ctx.drawImage(img, 0, 0, 512, 512);
      const id = ctx.getImageData(0, 0, 512, 512);
      const d = id.data;
      const amt = Math.max(0, Math.min(1, dyeAmount));
      for (let i = 0; i < d.length; i += 4) {
        const r = d[i];
        const g = d[i + 1];
        const b = d[i + 2];
        if (Math.min(r, g, b) > 240 && Math.max(r, g, b) - Math.min(r, g, b) < 12) {
          d[i + 3] = 0;
          continue;
        }
        // Khi mới cắm (amt nhỏ), bó mạch gỗ chưa đỏ rực mà có màu xanh ngà tự nhiên
        const redness = r - Math.max(g, b);
        if (redness > 28 && amt < 0.98) {
          const keep = amt;
          const neutral = Math.round(0.35 * r + 0.5 * g + 0.15 * b);
          d[i] = Math.round(neutral * (1 - keep) + r * keep);
          d[i + 1] = Math.round((neutral + 18) * (1 - keep) + g * keep);
          d[i + 2] = Math.round(neutral * (1 - keep) + b * keep);
        }
      }
      ctx.putImageData(id, 0, 0);
      tex.needsUpdate = true;
    };
    img.src = "/images/simulations/stem-xylem-cross-section.jpg";
  }
  return tex;
}

function createRealLeafCutout(THREE, scale = 1, rotY = 0, position = [0, 0, 0]) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 384;
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;

  if (typeof window !== "undefined") {
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, 256, 384);
      const id = ctx.getImageData(0, 0, 256, 384);
      const d = id.data;
      for (let i = 0; i < d.length; i += 4) {
        if (Math.min(d[i], d[i + 1], d[i + 2]) > 236 && d[i + 1] - Math.max(d[i], d[i + 2]) < 12) {
          d[i + 3] = 0;
        }
      }
      ctx.putImageData(id, 0, 0);
      tex.needsUpdate = true;
    };
    img.src = "/images/simulations/leaf-macro.jpg";
  }

  const geo = new THREE.PlaneGeometry(0.95 * scale, 1.35 * scale, 12, 12);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i += 1) {
    pos.setY(i, Math.abs(pos.getX(i)) * 0.08);
  }
  geo.computeVertexNormals();
  const m = new THREE.Mesh(
    geo,
    new THREE.MeshStandardMaterial({
      map: tex,
      transparent: true,
      alphaTest: 0.14,
      roughness: 0.45,
      side: THREE.DoubleSide,
    })
  );
  m.position.set(...position);
  m.rotation.y = rotY;
  return m;
}

function buildStem(THREE, kit, t, cut) {
  const root = new THREE.Group();
  root.add(kit.labTable(11.5, 5.2, 0));

  const progress = t / 6;
  // Cốc thủy tinh borosilicate chứa nước pha màu đỏ thực phẩm
  root.add(
    kit.beaker({
      radius: 1.05,
      height: 2.05,
      liquidRatio: 0.65,
      liquidColor: "#ef4444",
      liquidOpacity: 0.56,
      position: [-1.5, 0.01, 0],
    }),
    // Thân cây bán trong suốt lộ rõ mạch dẫn màu đỏ dâng lên
    kit.glass(new THREE.CylinderGeometry(0.15, 0.17, 3.8, 20), "#4ade80", [-1.5, 2.05, 0], 0.58),
    kit.rod(
      [-1.5, 0.18, 0],
      [-1.5, 0.18 + 3.8 * Math.min(1, progress * 1.9), 0],
      "#dc2626",
      0.06
    ),
    createRealLeafCutout(THREE, 1.05, 1.35, [-2.05, 2.55, 0]),
    createRealLeafCutout(THREE, 0.95, -1.35, [-0.95, 3.05, 0]),
    // Đài hoa xanh đỡ đóa hoa cúc trắng thật (uốn khum 3D nhẹ)
    kit.mesh(new THREE.ConeGeometry(0.36, 0.35, 16), "#15803d", [-1.5, 3.88, 0])
  );

  const flowerGeo = new THREE.PlaneGeometry(2.15, 2.15, 20, 20);
  const fPos = flowerGeo.attributes.position;
  for (let i = 0; i < fPos.count; i += 1) {
    const fx = fPos.getX(i);
    const fy = fPos.getY(i);
    fPos.setZ(i, (fx * fx + fy * fy) * 0.14);
  }
  flowerGeo.computeVertexNormals();
  const flowerMesh = new THREE.Mesh(
    flowerGeo,
    new THREE.MeshStandardMaterial({
      map: createRealFlowerTexture(THREE, (progress - 0.22) / 0.78),
      transparent: true,
      alphaTest: 0.12,
      roughness: 0.48,
      side: THREE.DoubleSide,
    })
  );
  flowerMesh.position.set(-1.5, 4.25, 0.05);
  flowerMesh.rotation.x = -0.55;
  root.add(flowerMesh);

  // Lát cắt ngang thân thật có 12 bó mạch gỗ nhuộm đỏ đặt nghiêng để quan sát
  if (cut) {
    const slice = new THREE.Group();
    const stemCyl = kit.mesh(new THREE.CylinderGeometry(1.38, 1.38, 0.22, 48), "#15803d");
    const faceTop = new THREE.Mesh(
      new THREE.PlaneGeometry(3.05, 3.05),
      new THREE.MeshStandardMaterial({
        map: createRealStemSliceTexture(THREE, Math.min(1, progress * 2)),
        transparent: true,
        alphaTest: 0.14,
        roughness: 0.38,
        side: THREE.DoubleSide,
      })
    );
    faceTop.rotation.x = -Math.PI / 2;
    faceTop.position.y = 0.115;
    slice.add(stemCyl, faceTop);
    slice.position.set(2.55, 2.25, 0);
    slice.rotation.x = 1.08;
    root.add(
      slice,
      kit.label("Lát cắt ngang thật: bó mạch gỗ nhuộm đỏ", [2.55, 4.15, 0], "#b91c1c", 0.45)
    );
  }
  return root;
}

function buildLeafTest(THREE, kit, t) {
  const root = new THREE.Group();
  root.add(kit.labTable(13.5, 5.2, 0));

  // Thí nghiệm 1: So sánh giấy tẩm CoCl₂ kẹp dưới lam kính ở mặt trên & mặt dưới lá
  [
    ["Mặt trên lá", -4.4, UPPER_MIN],
    ["Mặt dưới lá", -1.8, LOWER_MIN],
  ].forEach(([name, x, need]) => {
    root.add(
      createRealLeafCutout(THREE, 1.75, 0, [x, 0.16, 0]),
      kit.mesh(
        new THREE.BoxGeometry(0.85, 0.04, 0.58),
        mix(THREE, "#2563eb", "#f472b6", t / need),
        [x, 0.26, 0]
      ),
      kit.glass(new THREE.BoxGeometry(1.18, 0.05, 0.86), "#e0f2fe", [x, 0.31, 0], 0.42),
      kit.label(name, [x, 1.35, 0], "#334155", 0.45)
    );
  });

  // Thí nghiệm 2: Hai chậu đất nung đối chứng bọc túi nylon trong
  [
    ["Cành có lá", 1.75, true],
    ["Cành bỏ lá (đối chứng)", 4.65, false],
  ].forEach(([name, x, leaves]) => {
    // Chậu gốm đất nung + đất ẩm
    const potPts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.62, 0),
      new THREE.Vector2(0.82, 1.02),
      new THREE.Vector2(0.9, 1.15),
      new THREE.Vector2(0.76, 1.15),
    ];
    root.add(
      kit.mesh(new THREE.LatheGeometry(potPts, 32), "#c2410c", [x, 0, 0]),
      kit.mesh(new THREE.CylinderGeometry(0.74, 0.72, 0.12, 24), "#451a03", [x, 0.98, 0]),
      kit.rod([x, 1.0, 0], [x, 3.65, 0], "#65a30d", 0.085),
      // Túi nylon trong suốt bọc kín phần cành + dây buộc ở cổ túi
      kit.glass(new THREE.SphereGeometry(1.28, 32, 24), "#e0f2fe", [x, 2.85, 0], 0.2),
      kit.mesh(new THREE.TorusGeometry(0.24, 0.04, 10, 20), "#f59e0b", [x, 1.62, 0]).rotateX(Math.PI / 2),
      kit.label(name, [x, 4.65, 0], "#334155", 0.45)
    );
    if (leaves) {
      [
        [-0.45, 2.25, 1.2],
        [0.45, 2.75, -1.2],
        [-0.35, 3.25, 0.5],
      ].forEach(([dx, y, rot]) =>
        root.add(createRealLeafCutout(THREE, 0.78, rot, [x + dx, y, 0]))
      );
      // Các giọt nước ngưng tụ lấp lánh bên trong túi nylon
      for (let i = 0; i < Math.round((t / 30) * 65); i += 1) {
        const a = i * 2.39996;
        const h = -0.75 + ((i * 0.37) % 1.5);
        const r = Math.sqrt(Math.max(0.05, 1.26 ** 2 - h * h));
        root.add(
          kit.glass(new THREE.SphereGeometry(0.06, 10, 8), "#38bdf8", [
            x + r * Math.cos(a),
            2.85 + h,
            r * Math.sin(a),
          ], 0.78)
        );
      }
    }
  });
  return root;
}

export default function Khtn7VanChuyenNuocSim({ experiment, backHref }) {
  const firstActId =
    experiment.activities?.[0]?.id || "van-chuyen-nuoc-mach-go";
  const [activityId, setActivityId] = useState(firstActId);
  const [cut, setCut] = useState(false);
  const [rows, setRows] = useState([]);
  const isStem = activityId === firstActId;
  const max = isStem ? 6 : 30;
  const clock = useClock(max, max / 10);
  const time = Math.round(clock.time * 5) / 5;

  const build = useCallback(
    (THREE, kit) =>
      isStem ? buildStem(THREE, kit, time, cut) : buildLeafTest(THREE, kit, time),
    [isStem, time, cut]
  );

  const handleRecord = () => {
    if (isStem) {
      setRows((prev) => [
        {
          id: Date.now(),
          mode: "Vận chuyển nước ở thân",
          time: `${time.toFixed(1)} giờ`,
          result:
            time >= 3
              ? `Cánh hoa nhuộm hồng${cut ? " • Lát cắt thấy mạch gỗ đỏ" : ""}`
              : "Nước màu đang dâng lên theo mạch gỗ",
        },
        ...prev,
      ]);
    } else {
      setRows((prev) => [
        {
          id: Date.now(),
          mode: "Thoát hơi nước ở lá",
          time: `${Math.round(time)} phút`,
          result: `Mặt dưới: ${time >= LOWER_MIN ? "Hồng" : "Xanh"} • Mặt trên: ${time >= UPPER_MIN ? "Hồng" : "Xanh"}`,
        },
        ...prev,
      ]);
    }
  };

  return (
    <SimulationShell
      title={experiment.title}
      subtitle="Phòng thí nghiệm Sinh học 3D: tách biệt hoạt động minh họa vận chuyển nước qua mạch gỗ ở thân và khảo sát sự thoát hơi nước qua hai mặt lá."
      badge="KHTN 7 • Sinh học 3D"
      backHref={backHref}
      activities={experiment.activities}
      activeActivityId={activityId}
      onActivityChange={(id) => {
        setActivityId(id);
        clock.reset();
        setCut(false);
      }}
      isRunning={clock.running}
      onToggleRun={clock.toggle}
      onRecord={handleRecord}
      onReset={() => {
        clock.reset();
        setCut(false);
      }}
      safetyNote={experiment.safetyNote}
      controls={
        <>
          <ParamSlider
            label="Thời gian quan sát"
            value={Math.round(time)}
            min={0}
            max={max}
            unit={isStem ? "giờ" : "phút"}
            onChange={clock.setTime}
          />
          {isStem && (
            <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-border bg-background px-3 py-2 text-xs font-semibold text-text-primary">
              <input
                type="checkbox"
                checked={cut}
                onChange={(e) => setCut(e.target.checked)}
                className="accent-primary"
              />
              Cắt ngang thân soi bó mạch gỗ dưới kính lúp
            </label>
          )}
        </>
      }
      metrics={
        isStem ? (
          <MetricGrid columns={3}>
            <MetricCard
              label="Thời gian cắm cành"
              value={time.toFixed(1)}
              unit="giờ"
              tone="sky"
            />
            <MetricCard
              label="Màu cánh hoa"
              value={time >= 4 ? "Hồng đậm" : time >= 1.5 ? "Hồng nhạt" : "Trắng"}
              tone="rose"
            />
            <MetricCard
              label="Lát cắt thân"
              value={cut ? "Bó mạch gỗ đỏ" : "Chưa cắt"}
              tone="primary"
            />
          </MetricGrid>
        ) : (
          <MetricGrid columns={3}>
            <MetricCard
              label="Giấy CoCl₂ mặt trên"
              value={time >= UPPER_MIN ? "Hồng" : time > 0 ? "Đang đổi" : "Xanh lam"}
              subtext="Ít khí khổng hơn"
              tone="sky"
            />
            <MetricCard
              label="Giấy CoCl₂ mặt dưới"
              value={time >= LOWER_MIN ? "Hồng ✓" : time > 0 ? "Đang đổi" : "Xanh lam"}
              subtext="Đổi màu nhanh hơn"
              tone="rose"
            />
            <MetricCard
              label="Túi bọc cành có lá"
              value={time >= 5 ? "Đọng nhiều giọt nước" : "Chưa rõ"}
              subtext="Cành bỏ lá: khô ráo"
              tone="primary"
            />
          </MetricGrid>
        )
      }
      bottomPanel={
        <div className="space-y-4">
          <SafetyBanner variant="info" title="Phân biệt hai hiện tượng">
            {isStem
              ? "Cắm cành hoa vào nước màu chỉ dùng để minh họa con đường vận chuyển nước đi lên theo mạch gỗ ở thân (không dùng để đo sự thoát hơi nước)."
              : "Giấy CoCl₂ ở mặt dưới lá chuyển sang hồng nhanh hơn mặt trên vì mặt dưới thường có nhiều khí khổng hơn. Cành có lá làm đọng nhiều giọt nước trong túi nylon."}
          </SafetyBanner>
          <MeasurementTable
            columns={[
              { key: "mode", label: "Hoạt động" },
              { key: "time", label: "Thời gian", align: "center" },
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
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
        <div className="md:col-span-8">
          <Scene3D
            build={build}
            view={VIEW}
            label="Mô hình 3D vận chuyển và thoát hơi nước"
          />
        </div>

        {/* Khung kính lúp quan sát mẫu thực vật thật */}
        <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-900 p-3 text-center md:col-span-4">
          <p className="mb-2 text-[11px] font-bold uppercase tracking-wide text-slate-300">
            {isStem
              ? cut
                ? "Soi kính lúp: Lát cắt thân"
                : "Cận cảnh: Cánh hoa cúc thật"
              : "Cận cảnh: Giấy CoCl₂ mặt dưới lá"}
          </p>
          <div className="relative flex h-48 w-48 items-center justify-center overflow-hidden rounded-full border-4 border-slate-700 bg-white shadow-inner">
            <div
              role="img"
              aria-label="Ảnh mẫu thực vật qua kính lúp"
              className="h-full w-full bg-contain bg-center bg-no-repeat transition-all duration-300"
              style={
                isStem
                  ? cut
                    ? {
                        backgroundImage:
                          "url('/images/simulations/stem-xylem-cross-section.jpg')",
                        transform: "scale(1.12)",
                        filter:
                          time < 0.8 ? "saturate(0.35) brightness(1.05)" : "none",
                      }
                    : {
                        backgroundImage:
                          "url('/images/simulations/white-flower-specimen.jpg')",
                        transform: "scale(1.08)",
                      }
                  : {
                      backgroundImage:
                        "url('/images/simulations/leaf-macro.jpg')",
                      transform: "scale(1.45)",
                    }
              }
            />
            {/* Lớp nhuộm màu hồng nhẹ trên cánh hoa trắng theo thời gian */}
            {isStem && !cut && time > 1.2 && (
              <div
                className="pointer-events-none absolute inset-0 mix-blend-multiply transition-opacity duration-300"
                style={{
                  background:
                    "radial-gradient(circle, rgba(255,255,255,0) 24%, rgba(244,63,94,0.55) 82%)",
                  opacity: Math.min(1, (time - 1.2) / 4.8),
                }}
              />
            )}
            {/* Băng giấy CoCl2 đổi màu xanh -> hồng trên phiến lá thật */}
            {!isStem && (
              <div
                className="pointer-events-none absolute h-12 w-24 rounded-md border-2 border-white/80 shadow-md transition-colors duration-300"
                style={{
                  backgroundColor:
                    time >= LOWER_MIN
                      ? "#f472b6"
                      : time > 0
                        ? "#a855f7"
                        : "#2563eb",
                }}
              />
            )}
            <div className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_26px_rgba(15,23,42,0.45)]" />
          </div>
          <p className="mt-2 text-[11px] font-semibold text-emerald-400">
            {isStem
              ? cut
                ? "✓ 12 bó mạch gỗ nhuộm đỏ xếp vòng"
                : time >= 3
                  ? "✓ Nước màu đã dẫn lên cánh hoa"
                  : "Bấm Chạy mô phỏng để dẫn nước màu"
              : time >= LOWER_MIN
                ? "✓ Giấy CoCl₂ đã chuyển sang hồng"
                : "Giấy CoCl₂ khô có màu xanh lam"}
          </p>
        </div>
      </div>
    </SimulationShell>
  );
}
