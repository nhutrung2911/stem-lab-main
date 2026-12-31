"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import {
  MeasurementTable,
  MetricCard,
  MetricGrid,
  SafetyBanner,
  SimulationShell,
  ThreeStage,
  createLabelSprite,
  createSoftSteamTexture,
  updateLabelSprite,
} from "@/components/simulations/common";

const STAGES = [
  "Chuẩn bị chậu dung dịch & ống chia 5 vạch",
  "Đốt nến cháy sáng ngoài không khí",
  "Úp kín ống thủy tinh chia 5 vạch lên nến",
  "Nến tắt & hệ nguội — Đọc vạch mực nước dâng",
];

function createCorkTexture(THREE) {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#b48a5a";
  ctx.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 650; i += 1) {
    ctx.fillStyle = i % 2 === 0 ? "#8c6239" : "#d4b083";
    ctx.fillRect((i * 37) % 128, (i * 59) % 128, 3, 2);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createFiveScaleTexture(THREE) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, 512, 512);

  // 5 vạch chia thể tích khắc rõ trên thân ống
  for (let v = 1; v <= 5; v += 1) {
    const y = 480 - (v / 5) * 430;
    ctx.strokeStyle = v === 1 ? "rgba(220, 38, 38, 0.95)" : "rgba(15, 23, 42, 0.85)";
    ctx.lineWidth = v === 1 ? 6 : 4;
    ctx.beginPath();
    ctx.moveTo(210, y);
    ctx.lineTo(295, y);
    ctx.stroke();

    ctx.fillStyle = v === 1 ? "#dc2626" : "#0f172a";
    ctx.font = "bold 28px system-ui, sans-serif";
    ctx.textBaseline = "middle";
    ctx.fillText(`${v}/5`, 308, y);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function Khtn6OxygenKhongKhiSim({ experiment }) {
  const [solutionType, setSolutionType] = useState("alkali");
  const [stage, setStage] = useState(0);
  const [progress, setProgress] = useState(0);
  const [records, setRecords] = useState([]);

  useEffect(() => {
    if (stage !== 2) return undefined;
    const id = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setStage(3);
          return 100;
        }
        return prev + 4;
      });
    }, 110);
    return () => clearInterval(id);
  }, [stage]);

  const targetRisePct = solutionType === "alkali" ? 19.6 : 15.8;
  const currentRisePct =
    stage < 2
      ? 0
      : stage === 2
        ? Number(((progress / 100) * targetRisePct).toFixed(1))
        : targetRisePct;

  const flameAlive = stage === 1 || (stage === 2 && progress < 68);
  const flameScale =
    stage === 1 ? 1 : stage === 2 ? Math.max(0.18, 1 - progress / 70) : 0;

  const remainingO2Pct =
    stage < 2
      ? 21.0
      : Number((21.0 - Math.min(1, progress / 68) * 6.4).toFixed(1));

  const liveSnapshot = {
    solutionType,
    stage,
    progress,
    currentRisePct,
    flameAlive,
    flameScale,
  };
  const liveRef = useRef(liveSnapshot);
  useLayoutEffect(() => {
    liveRef.current = liveSnapshot;
  });

  const setupThreeScene = useCallback(({ THREE, scene }) => {
    // 1. Chậu thủy tinh thí nghiệm tiện tròn dày thành (LatheGeometry + PBR glass)
    const troughPts = [
      new THREE.Vector2(0, 0.02),
      new THREE.Vector2(1.44, 0.02),
      new THREE.Vector2(1.52, 0.1),
      new THREE.Vector2(1.58, 0.74),
      new THREE.Vector2(1.64, 0.78),
      new THREE.Vector2(1.56, 0.8),
      new THREE.Vector2(1.51, 0.74),
      new THREE.Vector2(1.46, 0.09),
      new THREE.Vector2(0, 0.09),
    ];
    const pbrGlassMat = new THREE.MeshPhysicalMaterial({
      color: "#f0f9ff",
      transparent: true,
      opacity: 0.34,
      roughness: 0.06,
      metalness: 0.05,
      reflectivity: 0.95,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      depthWrite: false,
    });
    const troughMesh = new THREE.Mesh(
      new THREE.LatheGeometry(troughPts, 48),
      pbrGlassMat
    );
    scene.add(troughMesh);

    // Dung dịch trong chậu (bóng nhẹ, phản chiếu ánh sáng)
    const liquidMat = new THREE.MeshPhysicalMaterial({
      color: "#0ea5e9",
      transparent: true,
      opacity: 0.56,
      roughness: 0.08,
      clearcoat: 0.9,
    });
    const troughLiquid = new THREE.Mesh(
      new THREE.CylinderGeometry(1.5, 1.44, 0.38, 44),
      liquidMat
    );
    troughLiquid.position.y = 0.28;
    scene.add(troughLiquid);

    // 2. Đế phao gỗ bần nổi + cây nến sáp có giọt sáp chảy + bấc + ngọn lửa 3 tầng + PointLight
    const corkFloat = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.34, 0.09, 28),
      new THREE.MeshStandardMaterial({
        map: createCorkTexture(THREE),
        roughness: 0.88,
      })
    );
    corkFloat.position.y = 0.48;
    corkFloat.castShadow = true;
    scene.add(corkFloat);

    const candleWaxMat = new THREE.MeshPhysicalMaterial({
      color: "#fef9c3",
      roughness: 0.42,
      clearcoat: 0.25,
    });
    const candleBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.105, 0.125, 0.54, 24),
      candleWaxMat
    );
    candleBody.position.y = 0.79;
    candleBody.castShadow = true;
    scene.add(candleBody);

    // Giọt sáp chảy nhẹ quanh miệng nến
    const waxCup = new THREE.Mesh(
      new THREE.TorusGeometry(0.095, 0.022, 10, 24),
      candleWaxMat
    );
    waxCup.rotation.x = Math.PI / 2;
    waxCup.position.y = 1.05;
    scene.add(waxCup);

    const wick = new THREE.Mesh(
      new THREE.CylinderGeometry(0.012, 0.015, 0.08, 10),
      new THREE.MeshStandardMaterial({ color: "#1e293b", roughness: 0.9 })
    );
    wick.position.y = 1.09;
    scene.add(wick);

    // Ngọn lửa 3 tầng + nguồn sáng ấm hắt lên thủy tinh
    const flameGroup = new THREE.Group();
    flameGroup.position.y = 1.12;

    const blueCore = new THREE.Mesh(
      new THREE.SphereGeometry(0.032, 14, 14),
      new THREE.MeshBasicMaterial({ color: "#38bdf8", transparent: true, opacity: 0.85 })
    );
    blueCore.position.y = 0.04;
    flameGroup.add(blueCore);

    const yellowMid = new THREE.Mesh(
      new THREE.ConeGeometry(0.052, 0.2, 16),
      new THREE.MeshBasicMaterial({ color: "#fef08a", transparent: true, opacity: 0.94 })
    );
    yellowMid.position.y = 0.11;
    flameGroup.add(yellowMid);

    const orangeOuter = new THREE.Mesh(
      new THREE.ConeGeometry(0.082, 0.34, 18),
      new THREE.MeshBasicMaterial({ color: "#f97316", transparent: true, opacity: 0.72 })
    );
    orangeOuter.position.y = 0.17;
    flameGroup.add(orangeOuter);

    const flameLight = new THREE.PointLight("#fb923c", 2.2, 4.5, 1.8);
    flameLight.position.y = 0.24;
    flameGroup.add(flameLight);
    scene.add(flameGroup);

    // Làn khói trắng nhẹ bay lên ngay sau khi nến tắt
    const smokeTex = createSoftSteamTexture(THREE);
    const smokeSprites = Array.from({ length: 5 }, (_, i) => {
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: smokeTex,
          color: "#cbd5e1",
          transparent: true,
          opacity: 0,
          depthWrite: false,
        })
      );
      sp.userData = { phase: i * 0.22 };
      scene.add(sp);
      return sp;
    });

    // 3. Ống thủy tinh chia 5 vạch chuẩn phòng thí nghiệm (Lathe + nút cao su đen + vạch chia khắc)
    const tubeGroup = new THREE.Group();
    const tubeAirH = 1.8;
    const tubeR = 0.56;

    const bellGlass = new THREE.Mesh(
      new THREE.CylinderGeometry(tubeR, tubeR, tubeAirH + 0.24, 44, 1, true),
      pbrGlassMat
    );
    bellGlass.position.y = 0.47 + tubeAirH / 2 - 0.1;
    tubeGroup.add(bellGlass);

    // Lớp vạch chia 1/5..5/5 khắc trên mặt ngoài ống thủy tinh
    const scaleCyl = new THREE.Mesh(
      new THREE.CylinderGeometry(tubeR + 0.005, tubeR + 0.005, tubeAirH, 44, 1, true),
      new THREE.MeshBasicMaterial({
        map: createFiveScaleTexture(THREE),
        transparent: true,
        depthWrite: false,
      })
    );
    scaleCyl.position.y = 0.47 + tubeAirH / 2;
    scaleCyl.rotation.y = -Math.PI / 2;
    tubeGroup.add(scaleCyl);

    // Vành cổ ống + nút cao su đậy kín phía trên
    const neckRing = new THREE.Mesh(
      new THREE.TorusGeometry(tubeR, 0.028, 12, 40),
      pbrGlassMat
    );
    neckRing.rotation.x = Math.PI / 2;
    neckRing.position.y = 0.47 + tubeAirH + 0.02;
    tubeGroup.add(neckRing);

    const rubberStopper = new THREE.Mesh(
      new THREE.CylinderGeometry(tubeR * 0.98, tubeR * 0.92, 0.18, 36),
      new THREE.MeshStandardMaterial({ color: "#1e293b", roughness: 0.78 })
    );
    rubberStopper.position.y = 0.47 + tubeAirH + 0.08;
    rubberStopper.castShadow = true;
    tubeGroup.add(rubberStopper);

    // Cột chất lỏng dâng lên bên trong ống
    const riseColMat = new THREE.MeshPhysicalMaterial({
      color: "#0284c7",
      transparent: true,
      opacity: 0.68,
      roughness: 0.08,
      clearcoat: 0.9,
    });
    const riseCol = new THREE.Mesh(
      new THREE.CylinderGeometry(tubeR * 0.94, tubeR * 0.94, 1, 36),
      riseColMat
    );
    tubeGroup.add(riseCol);
    scene.add(tubeGroup);

    const statusSprite = createLabelSprite("Mực dâng: 0.0%", {
      bg: "rgba(3, 105, 161, 0.92)",
      scale: 0.34,
    });
    statusSprite.position.set(0, 2.95, 0);
    scene.add(statusSprite);

    let animTubeY = 0.68;

    return {
      update(dt, elapsed) {
        const {
          solutionType: sType,
          stage: st,
          progress: progVal,
          currentRisePct: risePct,
          flameAlive: alive,
          flameScale: fScale,
        } = liveRef.current;

        const liqHex = sType === "alkali" ? "#0ea5e9" : "#3b82f6";
        liquidMat.color.set(liqHex);
        riseColMat.color.set(liqHex);

        const targetTubeY = st >= 2 ? 0 : 0.68;
        animTubeY += (targetTubeY - animTubeY) * Math.min(1, dt * 6);
        tubeGroup.position.y = animTubeY;

        flameGroup.visible = alive;
        if (alive) {
          const flick = 1 + Math.sin(elapsed * 28) * 0.08;
          const sway = Math.sin(elapsed * 14) * 0.04;
          flameGroup.scale.set(fScale, fScale * flick, fScale);
          flameGroup.rotation.z = sway;
          flameLight.intensity = 2.0 * fScale * flick;
        }

        // Làn khói mờ khi nến vừa tắt (stage 2 progress >= 68 hoặc stage 3)
        const showSmoke = (st === 2 && progVal >= 66) || st === 3;
        smokeSprites.forEach((sp) => {
          if (!showSmoke) {
            sp.material.opacity = 0;
            return;
          }
          const p = (elapsed * 0.45 + sp.userData.phase) % 1;
          sp.position.set(
            Math.sin(elapsed * 2.5 + sp.userData.phase * 8) * 0.07,
            1.15 + p * 0.85,
            0
          );
          const sc = 0.14 + p * 0.36;
          sp.scale.set(sc, sc, 1);
          sp.material.opacity = Math.sin(p * Math.PI) * (st === 3 ? 0.22 : 0.45);
        });

        const riseH = (risePct / 100) * tubeAirH;
        riseCol.visible = st >= 2 && riseH > 0.005;
        if (riseCol.visible) {
          riseCol.scale.set(1, riseH, 1);
          riseCol.position.y = 0.47 + riseH / 2;
        }

        updateLabelSprite(
          statusSprite,
          st < 2
            ? st === 0
              ? "Chưa đốt nến"
              : "Nến đang cháy ngoài không khí"
            : `Mực nước dâng: ${risePct.toFixed(1)}% (~${(risePct / 20).toFixed(2)}/5)`,
          {
            bg:
              st === 3
                ? "rgba(21, 128, 61, 0.94)"
                : "rgba(3, 105, 161, 0.92)",
          }
        );
      },
    };
  }, []);

  const handleReset = () => {
    setStage(0);
    setProgress(0);
  };

  const handleRecord = () => {
    setRecords((prev) => [
      {
        id: Date.now(),
        solution:
          solutionType === "alkali"
            ? "Dung dịch kiềm loãng pha màu (hấp thụ CO₂)"
            : "Nước màu thông thường (còn dư CO₂)",
        stageLabel: STAGES[stage],
        rise: `${currentRisePct.toFixed(1)}% (~${(currentRisePct / 20).toFixed(2)}/5 ống)`,
        note:
          stage === 3
            ? "Ước lượng gần đúng ~1/5 thể tích không khí"
            : "Chưa kết thúc quá trình nguội",
      },
      ...prev,
    ]);
  };

  return (
    <SimulationShell
      title={experiment.title}
      subtitle="Phòng thí nghiệm hóa học 3D PBR: quan sát ngọn lửa 3 tầng, làn khói khi tắt nến và mực chất lỏng dâng trên ống thủy tinh khắc 5 vạch."
      badge="KHTN 6 • Không khí 3D"
      onRecord={handleRecord}
      onReset={handleReset}
      steps={STAGES}
      currentStep={stage}
      completedSteps={Array.from({ length: stage }, (_, i) => i)}
      safetyNote={experiment.safetyNote}
      controls={
        <>
          <div>
            <label className="block text-xs font-bold text-text-primary">
              Chất lỏng trong chậu thí nghiệm
            </label>
            <div className="mt-1.5 space-y-1.5">
              <button
                type="button"
                disabled={stage === 2}
                onClick={() => {
                  setSolutionType("alkali");
                  handleReset();
                }}
                className={`w-full cursor-pointer rounded-xl border px-3 py-2 text-left text-xs font-semibold ${
                  solutionType === "alkali"
                    ? "border-primary bg-secondary-light text-primary-dark"
                    : "border-border bg-background text-text-secondary"
                }`}
              >
                ✓ Dung dịch kiềm loãng pha màu (Hấp thụ bớt khí CO₂)
              </button>
              <button
                type="button"
                disabled={stage === 2}
                onClick={() => {
                  setSolutionType("water");
                  handleReset();
                }}
                className={`w-full cursor-pointer rounded-xl border px-3 py-2 text-left text-xs font-semibold ${
                  solutionType === "water"
                    ? "border-amber-400 bg-amber-50 text-amber-900"
                    : "border-border bg-background text-text-secondary"
                }`}
              >
                • Nước pha màu thường (Đối chiếu sai số do CO₂)
              </button>
            </div>
          </div>

          <div className="space-y-2 pt-1">
            {stage === 0 && (
              <button
                type="button"
                onClick={() => setStage(1)}
                className="w-full cursor-pointer rounded-xl bg-accent-orange px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-orange-600"
              >
                🔥 Bước 1: Châm lửa đốt nến
              </button>
            )}
            {stage === 1 && (
              <button
                type="button"
                onClick={() => {
                  setProgress(0);
                  setStage(2);
                }}
                className="w-full cursor-pointer rounded-xl bg-primary px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-primary-hover"
              >
                ⬇ Bước 2: Úp kín ống chia 5 vạch lên nến
              </button>
            )}
            {stage === 2 && (
              <div className="rounded-xl border border-primary/30 bg-secondary-light px-3 py-2 text-center text-xs font-semibold text-primary-dark">
                Đang diễn ra phản ứng cháy &amp; làm nguội ({progress}%)...
              </div>
            )}
            {stage === 3 && (
              <button
                type="button"
                onClick={handleReset}
                className="w-full cursor-pointer rounded-xl border border-border bg-background px-4 py-2 text-xs font-bold text-text-primary hover:bg-surface"
              >
                ↺ Thực hiện lại thí nghiệm
              </button>
            )}
          </div>
        </>
      }
      metrics={
        <MetricGrid columns={3}>
          <MetricCard
            label="Mực chất lỏng dâng trong ống"
            symbol="V_dâng"
            value={currentRisePct.toFixed(1)}
            unit="%"
            subtext={`Xấp xỉ ${(currentRisePct / 20).toFixed(2)} / 5 thể tích ống`}
            tone="primary"
          />
          <MetricCard
            label="Thành phần O₂ thực tế (không khí khô)"
            value="~21%"
            subtext="~78% Nitrogen, ~1% khí khác"
            tone="sky"
          />
          <MetricCard
            label="Lượng O₂ còn lại trong ống"
            value={remainingO2Pct.toFixed(1)}
            unit="%"
            subtext="Nến tắt khi O₂ giảm xuống ~14–15%"
            tone="orange"
          />
        </MetricGrid>
      }
      bottomPanel={
        <div className="space-y-4">
          <SafetyBanner
            variant="info"
            title="Vì sao thí nghiệm úp ống lên nến chỉ cho kết quả gần đúng (~1/5)?"
            message="1) Nến cháy sinh ra khí CO₂ và hơi nước chiếm thể tích (nếu dùng nước thường thay vì dung dịch kiềm, CO₂ còn dư làm nước dâng ít hơn 1/5). 2) Ngọn nến tắt ngay khi nồng độ O₂ giảm xuống khoảng 14–15% chứ không tiêu thụ hết sạch 100% O₂. 3) Không khí nóng lên khi nến cháy rồi co lại khi nguội làm thay đổi áp suất trong ống."
          />

          <MeasurementTable
            columns={[
              { key: "solution", label: "Chất lỏng trong chậu" },
              { key: "stageLabel", label: "Giai đoạn" },
              { key: "rise", label: "Mực chất lỏng dâng", align: "right" },
              { key: "note", label: "Nhận xét khoa học" },
            ]}
            rows={records}
            onRemoveRow={(id) =>
              setRecords((prev) => prev.filter((r) => r.id !== id))
            }
            onClear={() => setRecords([])}
          />
        </div>
      }
    >
      <ThreeStage
        sceneKey="oxygen-3d-pbr"
        height={350}
        cameraPosition={[0.5, 2.0, 4.35]}
        cameraTarget={[0, 1.25, 0]}
        onSetup={setupThreeScene}
      />
    </SimulationShell>
  );
}
