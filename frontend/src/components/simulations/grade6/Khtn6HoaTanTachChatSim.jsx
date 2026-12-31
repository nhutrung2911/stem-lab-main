"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import {
  MeasurementTable,
  MetricCard,
  MetricGrid,
  ParamSlider,
  SimulationShell,
  ThreeStage,
  createBeakerScaleTexture,
  createLabelSprite,
  createSoftSteamTexture,
} from "@/components/simulations/common";

const STEPS = [
  {
    title: "Bước 1: Cho hỗn hợp muối ăn & cát vào nước",
    text: "Đổ hỗn hợp gồm muối ăn và cát sạch vào cốc chứa 100 mL nước cất tạo hỗn hợp không đồng nhất.",
  },
  {
    title: "Bước 2: Khuấy đều bằng đũa thủy tinh",
    text: "Muối ăn là chất tan sẽ hòa tan hoàn toàn vào nước; cát là chất không tan lắng xuống đáy cốc.",
  },
  {
    title: "Bước 3: Lọc qua phễu lót giấy lọc",
    text: "Rót từ từ hỗn hợp dọc theo đũa thủy tinh vào phễu lọc: cát bị giữ lại trên giấy lọc, dung dịch nước muối trong suốt chảy xuống bình hứng.",
  },
  {
    title: "Bước 4: Đun cô cạn dung dịch nước lọc",
    text: "Đun dịch lọc trong bát sứ trên lưới tản nhiệt và khuấy đều lúc gần cạn: nước bay hơi hết, thu hồi muối ăn kết tinh trong bát sứ.",
  },
];

export default function Khtn6HoaTanTachChatSim({ experiment }) {
  const [saltG, setSaltG] = useState(15);
  const [sandG, setSandG] = useState(10);
  const [stepIndex, setStepIndex] = useState(0);
  const [records, setRecords] = useState([]);

  const totalMixG = saltG + sandG;
  const recoveredSandG = stepIndex >= 2 ? sandG.toFixed(1) : "0.0";
  const recoveredSaltG = stepIndex === 3 ? (saltG * 0.98).toFixed(1) : "0.0";

  const liveSnapshot = { saltG, sandG, stepIndex };
  const liveRef = useRef(liveSnapshot);
  useLayoutEffect(() => {
    liveRef.current = liveSnapshot;
  });

  const setupThreeScene = useCallback(({ THREE, scene, sceneKey }) => {
    const step = Number(sceneKey ?? liveRef.current.stepIndex ?? 0);

    const pbrGlassMat = new THREE.MeshPhysicalMaterial({
      color: "#f0f9ff",
      transparent: true,
      opacity: 0.32,
      roughness: 0.05,
      metalness: 0.04,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const chromeMat = new THREE.MeshStandardMaterial({
      color: "#cbd5e1",
      metalness: 0.88,
      roughness: 0.16,
    });
    const ironMat = new THREE.MeshStandardMaterial({
      color: "#334155",
      metalness: 0.72,
      roughness: 0.34,
    });

    // ===== BƯỚC 0 & 1: CỐC BEAKER VẠCH CHIA + HÀNG TRĂM HẠT CÁT & TINH THỂ MUỐI XOAY LỐC =====
    if (step === 0 || step === 1) {
      const beakerPts = [
        new THREE.Vector2(0, 0.02),
        new THREE.Vector2(0.8, 0.02),
        new THREE.Vector2(0.85, 0.08),
        new THREE.Vector2(0.87, 1.56),
        new THREE.Vector2(0.92, 1.62),
        new THREE.Vector2(0.84, 1.62),
        new THREE.Vector2(0.82, 1.54),
        new THREE.Vector2(0.8, 0.09),
        new THREE.Vector2(0, 0.09),
      ];
      const beaker = new THREE.Mesh(
        new THREE.LatheGeometry(beakerPts, 44),
        pbrGlassMat
      );
      scene.add(beaker);

      // Vạch chia mL khắc sắc nét trên thành cốc
      const scaleMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.878, 0.858, 1.32, 40, 1, true),
        new THREE.MeshBasicMaterial({
          map: createBeakerScaleTexture(THREE),
          transparent: true,
          depthWrite: false,
        })
      );
      scaleMesh.position.y = 0.82;
      scaleMesh.rotation.y = -Math.PI / 2;
      scene.add(scaleMesh);

      const water = new THREE.Mesh(
        new THREE.CylinderGeometry(0.81, 0.79, 1.08, 40),
        new THREE.MeshPhysicalMaterial({
          color: step === 1 ? "#7dd3fc" : "#bae6fd",
          transparent: true,
          opacity: 0.52,
          roughness: 0.08,
          clearcoat: 0.9,
        })
      );
      water.position.y = 0.63;
      scene.add(water);

      // 180 hạt cát vàng nâu (InstancedMesh)
      const sandCount = 180;
      const sandGeo = new THREE.DodecahedronGeometry(0.036, 0);
      const sandMat = new THREE.MeshStandardMaterial({
        color: "#b45309",
        roughness: 0.92,
      });
      const sandInst = new THREE.InstancedMesh(sandGeo, sandMat, sandCount);
      const dummy = new THREE.Object3D();
      const sandSeeds = [];
      for (let i = 0; i < sandCount; i += 1) {
        const ang = i * 2.39996;
        const r = 0.08 + Math.sqrt((i + 1) / sandCount) * 0.68;
        const yBase = 0.12 + (i % 4) * 0.025;
        const sc = 0.7 + (i % 5) * 0.16;
        sandSeeds.push({ ang, r, yBase, sc });
        dummy.position.set(Math.cos(ang) * r, yBase, Math.sin(ang) * r);
        dummy.rotation.set(i, i * 0.6, 0);
        dummy.scale.setScalar(sc);
        dummy.updateMatrix();
        sandInst.setMatrixAt(i, dummy.matrix);
      }
      sandInst.instanceMatrix.needsUpdate = true;
      scene.add(sandInst);

      // 90 tinh thể muối lập phương trắng lấp lánh ở Bước 0 (tan hoàn toàn ở Bước 1)
      let saltInst = null;
      if (step === 0) {
        const saltCount = 90;
        saltInst = new THREE.InstancedMesh(
          new THREE.BoxGeometry(0.042, 0.042, 0.042),
          new THREE.MeshPhysicalMaterial({
            color: "#ffffff",
            roughness: 0.18,
            clearcoat: 0.8,
          }),
          saltCount
        );
        for (let i = 0; i < saltCount; i += 1) {
          const ang = i * 1.9;
          const r = 0.12 + Math.sqrt((i + 1) / saltCount) * 0.62;
          dummy.position.set(
            Math.cos(ang) * r,
            0.2 + (i % 4) * 0.032,
            Math.sin(ang) * r
          );
          dummy.rotation.set(i * 0.4, i * 0.9, 0.2);
          dummy.scale.setScalar(0.8 + (i % 3) * 0.25);
          dummy.updateMatrix();
          saltInst.setMatrixAt(i, dummy.matrix);
        }
        saltInst.instanceMatrix.needsUpdate = true;
        scene.add(saltInst);
      }

      // Đũa thủy tinh xoay khuấy tạo dòng xoáy 3D ở Bước 1
      let stirRod = null;
      if (step === 1) {
        stirRod = new THREE.Mesh(
          new THREE.CylinderGeometry(0.03, 0.03, 2.15, 18),
          new THREE.MeshPhysicalMaterial({
            color: "#e0f2fe",
            transparent: true,
            opacity: 0.72,
            roughness: 0.06,
            clearcoat: 1,
          })
        );
        stirRod.rotation.z = 0.17;
        stirRod.position.set(0.2, 1.2, 0);
        scene.add(stirRod);
      }

      const lbl = createLabelSprite(
        step === 0
          ? "Chưa khuấy: Tinh thể muối & Hạt cát lắng đáy"
          : "Khuấy đều: Muối tan hết — Hạt cát xoay theo dòng",
        { bg: "rgba(3, 105, 161, 0.92)", scale: 0.34 }
      );
      lbl.position.set(0, 2.25, 0);
      scene.add(lbl);

      return {
        update(_, elapsed) {
          if (step === 1 && stirRod) {
            stirRod.position.x = Math.cos(elapsed * 4.2) * 0.26;
            stirRod.position.z = Math.sin(elapsed * 4.2) * 0.26;

            // Hạt cát xoay lốc nhẹ dưới đáy cốc theo đũa khuấy
            for (let i = 0; i < sandCount; i += 1) {
              const s = sandSeeds[i];
              const a = s.ang + elapsed * (1.8 - s.r * 0.8);
              const lift =
                Math.max(0, Math.sin(elapsed * 2 + i * 0.3)) * 0.16 * (1 - s.r * 0.5);
              dummy.position.set(
                Math.cos(a) * s.r,
                s.yBase + lift,
                Math.sin(a) * s.r
              );
              dummy.rotation.set(a, i, 0);
              dummy.scale.setScalar(s.sc);
              dummy.updateMatrix();
              sandInst.setMatrixAt(i, dummy.matrix);
            }
            sandInst.instanceMatrix.needsUpdate = true;
          }
        },
      };
    }

    // ===== BƯỚC 2: GIÁ THÍ NGHIỆM + PHỄU GIẤY LỌC + BÌNH TAM GIÁC ERLENMEYER 3D =====
    if (step === 2) {
      const base = new THREE.Mesh(
        new THREE.BoxGeometry(2.05, 0.11, 1.28),
        ironMat
      );
      base.position.set(-0.22, 0.055, 0);
      base.receiveShadow = true;
      base.castShadow = true;
      scene.add(base);

      const pillar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.042, 0.042, 2.75, 20),
        chromeMat
      );
      pillar.position.set(-0.92, 1.42, 0);
      pillar.castShadow = true;
      scene.add(pillar);

      const clampBoss = new THREE.Mesh(
        new THREE.BoxGeometry(0.16, 0.16, 0.16),
        ironMat
      );
      clampBoss.position.set(-0.92, 1.66, 0);
      scene.add(clampBoss);

      const arm = new THREE.Mesh(
        new THREE.CylinderGeometry(0.025, 0.025, 0.54, 14),
        chromeMat
      );
      arm.rotation.z = Math.PI / 2;
      arm.position.set(-0.62, 1.66, 0);
      scene.add(arm);

      const ringClamp = new THREE.Mesh(
        new THREE.TorusGeometry(0.42, 0.026, 12, 32),
        chromeMat
      );
      ringClamp.rotation.x = Math.PI / 2;
      ringClamp.position.set(0.05, 1.66, 0);
      scene.add(ringClamp);

      // Phễu thủy tinh chuẩn (LatheGeometry liền khối nón + cuống vát)
      const funnelPts = [
        new THREE.Vector2(0.055, 1.05),
        new THREE.Vector2(0.068, 1.44),
        new THREE.Vector2(0.56, 2.04),
        new THREE.Vector2(0.59, 2.06),
      ];
      const funnel = new THREE.Mesh(
        new THREE.LatheGeometry(funnelPts, 40),
        pbrGlassMat
      );
      funnel.position.x = 0.05;
      scene.add(funnel);

      // Giấy lọc trắng xếp nếp + lớp hạt cát đọng trên giấy lọc
      const filterPaper = new THREE.Mesh(
        new THREE.ConeGeometry(0.5, 0.58, 32, 1, true),
        new THREE.MeshStandardMaterial({
          color: "#fefce8",
          roughness: 0.92,
          side: THREE.DoubleSide,
        })
      );
      filterPaper.rotation.x = Math.PI;
      filterPaper.position.set(0.05, 1.78, 0);
      scene.add(filterPaper);

      const trappedSand = new THREE.Mesh(
        new THREE.ConeGeometry(0.32, 0.28, 28),
        new THREE.MeshStandardMaterial({ color: "#b45309", roughness: 0.96 })
      );
      trappedSand.rotation.x = Math.PI;
      trappedSand.position.set(0.05, 1.65, 0);
      scene.add(trappedSand);

      // Bình tam giác Erlenmeyer chuẩn (LatheGeometry) hứng nước lọc bên dưới
      const erlenPts = [
        new THREE.Vector2(0, 0.11),
        new THREE.Vector2(0.64, 0.11),
        new THREE.Vector2(0.66, 0.18),
        new THREE.Vector2(0.24, 0.96),
        new THREE.Vector2(0.24, 1.18),
        new THREE.Vector2(0.28, 1.22),
      ];
      const erlenmeyer = new THREE.Mesh(
        new THREE.LatheGeometry(erlenPts, 44),
        pbrGlassMat
      );
      erlenmeyer.position.x = 0.05;
      scene.add(erlenmeyer);

      // Dung dịch nước muối trong suốt trong bình tam giác
      const filtrate = new THREE.Mesh(
        new THREE.CylinderGeometry(0.46, 0.61, 0.36, 36),
        new THREE.MeshPhysicalMaterial({
          color: "#38bdf8",
          transparent: true,
          opacity: 0.56,
          roughness: 0.08,
          clearcoat: 0.9,
        })
      );
      filtrate.position.set(0.05, 0.32, 0);
      scene.add(filtrate);

      // Giọt dịch lọc rơi liên tục từ cuống phễu xuống bình tam giác
      const drops = Array.from({ length: 3 }, (_, i) => {
        const d = new THREE.Mesh(
          new THREE.SphereGeometry(0.036, 12, 12),
          new THREE.MeshPhysicalMaterial({
            color: "#0ea5e9",
            roughness: 0.08,
            clearcoat: 1,
          })
        );
        d.userData = { phase: i / 3 };
        scene.add(d);
        return d;
      });

      const sandLbl = createLabelSprite("Cát giữ trên giấy lọc", {
        bg: "rgba(180, 83, 9, 0.92)",
        scale: 0.28,
      });
      sandLbl.position.set(1.18, 1.82, 0);
      scene.add(sandLbl);

      const liqLbl = createLabelSprite("Bình tam giác hứng nước lọc", {
        bg: "rgba(3, 105, 161, 0.92)",
        scale: 0.28,
      });
      liqLbl.position.set(1.25, 0.52, 0);
      scene.add(liqLbl);

      return {
        update(_, elapsed) {
          drops.forEach((d) => {
            const p = (elapsed * 1.45 + d.userData.phase) % 1;
            d.position.set(0.05, 1.04 - p * 0.52, 0);
            d.scale.set(0.85, 1.35, 0.85);
          });
        },
      };
    }

    // ===== BƯỚC 3: KIỀNG ĐUN + ĐÈN CỒN BẦU TRÒN + BÁT SỨ CÔ CẠN + TINH THỂ MUỐI + HƠI NƯỚC MỀM =====
    const standH = 0.95;
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.58, 0.032, 14, 36),
      ironMat
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = standH;
    scene.add(ring);

    for (let i = 0; i < 3; i += 1) {
      const a = (i * Math.PI * 2) / 3 + 0.35;
      const leg = new THREE.Mesh(
        new THREE.CylinderGeometry(0.026, 0.026, standH + 0.05, 14),
        ironMat
      );
      leg.position.set(Math.cos(a) * 0.58, standH / 2, Math.sin(a) * 0.58);
      leg.castShadow = true;
      scene.add(leg);
    }

    // Đèn cồn thủy tinh bầu tròn + cổ đồng + ngọn lửa 3 tầng + PointLight
    const lampPts = [
      new THREE.Vector2(0, 0.02),
      new THREE.Vector2(0.32, 0.02),
      new THREE.Vector2(0.36, 0.14),
      new THREE.Vector2(0.28, 0.34),
      new THREE.Vector2(0.11, 0.4),
      new THREE.Vector2(0.11, 0.46),
    ];
    const lampBody = new THREE.Mesh(
      new THREE.LatheGeometry(lampPts, 32),
      pbrGlassMat
    );
    scene.add(lampBody);

    const lampAlcohol = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.32, 0.2, 28),
      new THREE.MeshPhysicalMaterial({
        color: "#38bdf8",
        transparent: true,
        opacity: 0.52,
        roughness: 0.1,
      })
    );
    lampAlcohol.position.y = 0.14;
    scene.add(lampAlcohol);

    const ferrule = new THREE.Mesh(
      new THREE.CylinderGeometry(0.075, 0.095, 0.1, 18),
      new THREE.MeshStandardMaterial({
        color: "#d97706",
        metalness: 0.8,
        roughness: 0.22,
      })
    );
    ferrule.position.y = 0.47;
    scene.add(ferrule);

    const flameGroup = new THREE.Group();
    flameGroup.position.y = 0.51;
    const outerFlame = new THREE.Mesh(
      new THREE.ConeGeometry(0.11, 0.38, 18),
      new THREE.MeshBasicMaterial({ color: "#f97316", transparent: true, opacity: 0.78 })
    );
    outerFlame.position.y = 0.19;
    flameGroup.add(outerFlame);

    const innerFlame = new THREE.Mesh(
      new THREE.ConeGeometry(0.06, 0.22, 16),
      new THREE.MeshBasicMaterial({ color: "#fef08a", transparent: true, opacity: 0.94 })
    );
    innerFlame.position.y = 0.11;
    flameGroup.add(innerFlame);

    const fireLight = new THREE.PointLight("#fb923c", 2.0, 4.0, 1.8);
    fireLight.position.y = 0.22;
    flameGroup.add(fireLight);
    scene.add(flameGroup);

    // Bát sứ dày thành (LatheGeometry) màu trắng bóng
    const dishPts = [
      new THREE.Vector2(0, 0.98),
      new THREE.Vector2(0.32, 0.98),
      new THREE.Vector2(0.58, 1.18),
      new THREE.Vector2(0.68, 1.38),
      new THREE.Vector2(0.63, 1.4),
      new THREE.Vector2(0.53, 1.22),
      new THREE.Vector2(0.3, 1.04),
      new THREE.Vector2(0, 1.04),
    ];
    const dish = new THREE.Mesh(
      new THREE.LatheGeometry(dishPts, 40),
      new THREE.MeshPhysicalMaterial({
        color: "#ffffff",
        roughness: 0.16,
        clearcoat: 0.85,
      })
    );
    dish.castShadow = true;
    scene.add(dish);

    // Cụm 85 tinh thể muối ăn trắng lấp lánh kết tinh trong lòng bát sứ
    const crystCount = 85;
    const crystInst = new THREE.InstancedMesh(
      new THREE.BoxGeometry(0.048, 0.048, 0.048),
      new THREE.MeshPhysicalMaterial({
        color: "#ffffff",
        roughness: 0.18,
        clearcoat: 0.9,
      }),
      crystCount
    );
    const dummy = new THREE.Object3D();
    for (let i = 0; i < crystCount; i += 1) {
      const a = i * 2.39996;
      const r = Math.sqrt((i + 1) / crystCount) * 0.42;
      dummy.position.set(
        Math.cos(a) * r,
        1.07 + (1 - r / 0.48) * 0.09 + (i % 3) * 0.015,
        Math.sin(a) * r
      );
      dummy.rotation.set(i * 0.5, i * 0.8, 0.3);
      dummy.scale.setScalar(0.65 + (i % 4) * 0.22);
      dummy.updateMatrix();
      crystInst.setMatrixAt(i, dummy.matrix);
    }
    crystInst.instanceMatrix.needsUpdate = true;
    scene.add(crystInst);

    // Làn hơi nước mềm mại (Soft Radial Sprite) bay cuộn lên
    const steamTex = createSoftSteamTexture(THREE);
    const steamSprites = Array.from({ length: 8 }, (_, i) => {
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: steamTex,
          transparent: true,
          opacity: 0.5,
          depthWrite: false,
        })
      );
      sp.userData = { ox: ((i % 4) - 1.5) * 0.16, phase: i * 0.18 };
      scene.add(sp);
      return sp;
    });

    const lbl = createLabelSprite("Nước bay hơi — Thu muối kết tinh trắng", {
      bg: "rgba(21, 128, 61, 0.94)",
      scale: 0.34,
    });
    lbl.position.set(0, 2.48, 0);
    scene.add(lbl);

    return {
      update(_, elapsed) {
        const flick = 1 + Math.sin(elapsed * 26) * 0.1;
        flameGroup.scale.set(1, flick, 1);
        fireLight.intensity = 1.9 * flick;

        steamSprites.forEach((sp) => {
          const p = (elapsed * 0.48 + sp.userData.phase) % 1;
          sp.position.set(
            sp.userData.ox + Math.sin(elapsed * 2.4 + sp.userData.phase * 10) * 0.08,
            1.35 + p * 0.95,
            Math.cos(elapsed * 2 + sp.userData.phase * 7) * 0.06
          );
          const sc = 0.25 + p * 0.58;
          sp.scale.set(sc, sc, 1);
          sp.material.opacity = Math.sin(p * Math.PI) * 0.52;
        });
      },
    };
  }, []);

  const handleReset = () => {
    setStepIndex(0);
  };

  const handleRecord = () => {
    setRecords((prev) => [
      {
        id: Date.now(),
        mix: `${saltG} g muối + ${sandG} g cát`,
        stepName: STEPS[stepIndex].title,
        sandOut: `${recoveredSandG} g`,
        saltOut: `${recoveredSaltG} g`,
      },
      ...prev,
    ]);
  };

  return (
    <SimulationShell
      title={experiment.title}
      subtitle="Phòng thí nghiệm hóa học 3D PBR: cốc beaker khắc vạch mL, hàng trăm hạt cát – muối xoay lốc, bình tam giác lọc và bát sứ cô cạn."
      badge="KHTN 6 • Tách chất 3D"
      onRecord={handleRecord}
      onReset={handleReset}
      steps={STEPS}
      currentStep={stepIndex}
      completedSteps={Array.from({ length: stepIndex }, (_, i) => i)}
      onSelectStep={setStepIndex}
      safetyNote={experiment.safetyNote}
      controls={
        <>
          <ParamSlider
            label="Lượng muối ăn ban đầu (chất tan)"
            symbol="m_muối"
            value={saltG}
            min={5}
            max={25}
            step={5}
            unit="g"
            disabled={stepIndex > 0}
            onChange={setSaltG}
          />

          <ParamSlider
            label="Lượng cát sạch ban đầu (không tan)"
            symbol="m_cát"
            value={sandG}
            min={5}
            max={25}
            step={5}
            unit="g"
            disabled={stepIndex > 0}
            onChange={setSandG}
          />

          <div className="flex gap-2 pt-1">
            <button
              type="button"
              disabled={stepIndex === 0}
              onClick={() => setStepIndex((s) => Math.max(0, s - 1))}
              className="cursor-pointer rounded-xl border border-border bg-background px-3 py-2 text-xs font-bold text-text-secondary disabled:opacity-40"
            >
              ← Bước trước
            </button>
            <button
              type="button"
              disabled={stepIndex === 3}
              onClick={() => setStepIndex((s) => Math.min(3, s + 1))}
              className="flex-1 cursor-pointer rounded-xl bg-primary px-3 py-2 text-xs font-bold text-white shadow-xs hover:bg-primary-hover disabled:opacity-40"
            >
              {stepIndex < 3 ? "Thực hiện bước tiếp →" : "✓ Đã hoàn tất"}
            </button>
          </div>
        </>
      }
      metrics={
        <MetricGrid columns={3}>
          <MetricCard
            label="Khối lượng hỗn hợp đầu"
            symbol="m_hh"
            value={totalMixG}
            unit="g"
            subtext="Trong 100 mL nước cất"
            tone="sky"
          />
          <MetricCard
            label="Cát giữ trên giấy lọc"
            symbol="m_cát_thu"
            value={recoveredSandG}
            unit="g"
            subtext="Phương pháp lọc"
            tone="orange"
          />
          <MetricCard
            label="Muối ăn kết tinh thu hồi"
            symbol="m_muối_thu"
            value={recoveredSaltG}
            unit="g"
            subtext="Phương pháp cô cạn"
            tone="primary"
          />
        </MetricGrid>
      }
      bottomPanel={
        <MeasurementTable
          columns={[
            { key: "mix", label: "Hỗn hợp ban đầu" },
            { key: "stepName", label: "Bước thực hiện" },
            { key: "sandOut", label: "Cát tách được", align: "right" },
            { key: "saltOut", label: "Muối kết tinh", align: "right" },
          ]}
          rows={records}
          onRemoveRow={(id) =>
            setRecords((prev) => prev.filter((r) => r.id !== id))
          }
          onClear={() => setRecords([])}
        />
      }
    >
      <ThreeStage
        sceneKey={String(stepIndex)}
        height={350}
        cameraPosition={[0.45, 2.05, 4.15]}
        cameraTarget={[0.1, 1.15, 0]}
        onSetup={setupThreeScene}
      />
    </SimulationShell>
  );
}
