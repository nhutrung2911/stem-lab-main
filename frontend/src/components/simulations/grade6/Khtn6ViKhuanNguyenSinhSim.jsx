"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import {
  MeasurementTable,
  MetricCard,
  MetricGrid,
  SafetyBanner,
  SimulationShell,
  ThreeStage,
  createLabelSprite,
  updateLabelSprite,
} from "@/components/simulations/common";

export default function Khtn6ViKhuanNguyenSinhSim({ experiment }) {
  const [activityId, setActivityId] = useState("quan-sat-nguyen-sinh-vat");
  const [isRunning, setIsRunning] = useState(true);
  const [records, setRecords] = useState([]);

  // Tab 1: Nguyên sinh vật
  const [pondMag, setPondMag] = useState(400);
  const [useCottonFibers, setUseCottonFibers] = useState(true);

  // Tab 2: Vi khuẩn sữa chua
  const [bacteriaMag, setBacteriaMag] = useState(1000);
  const [bacteriaStained, setBacteriaStained] = useState(true);

  const liveSnapshot = {
    activityId,
    isRunning,
    pondMag,
    useCottonFibers,
    bacteriaMag,
    bacteriaStained,
  };
  const liveRef = useRef(liveSnapshot);
  useLayoutEffect(() => {
    liveRef.current = liveSnapshot;
  });

  const setupThreeScene = useCallback(({ THREE, scene, sceneKey }) => {
    const mode =
      sceneKey || liveRef.current.activityId || "quan-sat-nguyen-sinh-vat";

    // Đế vòng quang học kính hiển vi + giọt nước tiêu bản có độ cong bề mặt PBR
    const stageRim = new THREE.Mesh(
      new THREE.TorusGeometry(2.02, 0.065, 16, 60),
      new THREE.MeshStandardMaterial({
        color: "#1e293b",
        metalness: 0.8,
        roughness: 0.25,
      })
    );
    stageRim.rotation.x = Math.PI / 2;
    stageRim.position.y = 0.08;
    scene.add(stageRim);

    const glassPlate = new THREE.Mesh(
      new THREE.CylinderGeometry(1.98, 2.0, 0.09, 56),
      new THREE.MeshPhysicalMaterial({
        color: mode === "quan-sat-nguyen-sinh-vat" ? "#ecfdf5" : "#f0f9ff",
        transparent: true,
        opacity: 0.48,
        roughness: 0.06,
        clearcoat: 1.0,
      })
    );
    glassPlate.position.y = 0.05;
    glassPlate.receiveShadow = true;
    scene.add(glassPlate);

    // Ánh sáng truyền qua từ dưới bàn kính lên tiêu bản
    const underLight = new THREE.PointLight(
      mode === "quan-sat-nguyen-sinh-vat" ? "#d1fae5" : "#e0f2fe",
      1.6,
      5.5,
      1.6
    );
    underLight.position.set(0, 0.45, 0);
    scene.add(underLight);

    const scaleSprite = createLabelSprite("Thước tỉ lệ: 100 μm", {
      bg: "rgba(15, 23, 42, 0.9)",
      scale: 0.3,
    });
    scaleSprite.position.set(0, 1.62, 0);
    scene.add(scaleSprite);

    // ===== TAB 1: NGUYÊN SINH VẬT SỐNG BƠI TRONG GIỌT NƯỚC 3D =====
    if (mode === "quan-sat-nguyen-sinh-vat") {
      // Mạng sợi bông tự nhiên uốn lượn (TubeGeometry) giúp hãm tốc độ bơi
      const cottonGroup = new THREE.Group();
      const cottonMat = new THREE.MeshPhysicalMaterial({
        color: "#f1f5f9",
        transparent: true,
        opacity: 0.62,
        roughness: 0.72,
      });
      const fiberPaths = [
        [
          new THREE.Vector3(-1.75, 0.24, -0.55),
          new THREE.Vector3(-0.6, 0.34, -0.22),
          new THREE.Vector3(0.55, 0.26, -0.48),
          new THREE.Vector3(1.7, 0.3, 0.08),
        ],
        [
          new THREE.Vector3(-1.35, 0.32, 0.95),
          new THREE.Vector3(-0.25, 0.28, 0.35),
          new THREE.Vector3(0.75, 0.38, 0.62),
          new THREE.Vector3(1.55, 0.25, -0.68),
        ],
        [
          new THREE.Vector3(-0.85, 0.22, -1.55),
          new THREE.Vector3(-0.1, 0.35, -0.15),
          new THREE.Vector3(0.35, 0.28, 1.35),
        ],
      ];
      fiberPaths.forEach((pts) => {
        const curve = new THREE.CatmullRomCurve3(pts);
        const tube = new THREE.Mesh(
          new THREE.TubeGeometry(curve, 28, 0.02, 8, false),
          cottonMat
        );
        cottonGroup.add(tube);
      });
      scene.add(cottonGroup);

      const worldGroup = new THREE.Group();
      scene.add(worldGroup);

      const swimmers = [];

      // Tạo Trùng giày (Paramecium) 3D chi tiết: hình đế giày, tiêm mao, nhân lớn/nhỏ, 2 không bào co bóp
      const createParamecium = (x, z, ang) => {
        const g = new THREE.Group();

        // Thân hình đế giày không đối xứng (LatheGeometry + rãnh miệng)
        const paraPts = [
          new THREE.Vector2(0.0, -0.36),
          new THREE.Vector2(0.09, -0.32),
          new THREE.Vector2(0.15, -0.16),
          new THREE.Vector2(0.165, 0.04),
          new THREE.Vector2(0.14, 0.22),
          new THREE.Vector2(0.095, 0.34),
          new THREE.Vector2(0.0, 0.39),
        ];
        const bodyGeo = new THREE.LatheGeometry(paraPts, 24);
        bodyGeo.rotateZ(-Math.PI / 2);
        bodyGeo.scale(1.0, 0.72, 1.0);
        const body = new THREE.Mesh(
          bodyGeo,
          new THREE.MeshPhysicalMaterial({
            color: "#7dd3fc",
            transparent: true,
            opacity: 0.56,
            roughness: 0.14,
            clearcoat: 0.9,
          })
        );
        g.add(body);

        // Nhân lớn hình hạt đậu + nhân nhỏ
        const macroNuc = new THREE.Mesh(
          new THREE.CapsuleGeometry(0.048, 0.09, 8, 14),
          new THREE.MeshStandardMaterial({ color: "#0369a1", roughness: 0.3 })
        );
        macroNuc.rotation.z = Math.PI / 2;
        macroNuc.position.set(-0.03, 0, 0.02);
        g.add(macroNuc);

        const microNuc = new THREE.Mesh(
          new THREE.SphereGeometry(0.024, 10, 10),
          new THREE.MeshStandardMaterial({ color: "#0c4a6e" })
        );
        microNuc.position.set(0.02, 0.02, -0.04);
        g.add(microNuc);

        // 2 Không bào co bóp hình sao ở hai đầu cơ thể
        const buildContractileVacuole = (px) => {
          const vg = new THREE.Group();
          vg.position.set(px, 0.01, 0);
          const core = new THREE.Mesh(
            new THREE.SphereGeometry(0.038, 12, 12),
            new THREE.MeshBasicMaterial({
              color: "#f0f9ff",
              transparent: true,
              opacity: 0.9,
            })
          );
          vg.add(core);
          for (let k = 0; k < 6; k += 1) {
            const ray = new THREE.Mesh(
              new THREE.ConeGeometry(0.012, 0.055, 6),
              new THREE.MeshBasicMaterial({
                color: "#e0f2fe",
                transparent: true,
                opacity: 0.85,
              })
            );
            const a = (k / 6) * Math.PI * 2;
            ray.position.set(Math.cos(a) * 0.045, 0, Math.sin(a) * 0.045);
            ray.rotation.z = -Math.PI / 2;
            ray.rotation.y = -a;
            vg.add(ray);
          }
          g.add(vg);
          return vg;
        };
        const vacFront = buildContractileVacuole(0.2);
        const vacBack = buildContractileVacuole(-0.2);

        // Không bào tiêu hóa nhỏ
        [
          [0.08, -0.02, 0.06],
          [-0.12, 0.02, -0.05],
          [0.02, -0.03, -0.07],
        ].forEach(([fx, fy, fz]) => {
          const fv = new THREE.Mesh(
            new THREE.SphereGeometry(0.022, 8, 8),
            new THREE.MeshStandardMaterial({ color: "#38bdf8" })
          );
          fv.position.set(fx, fy, fz);
          g.add(fv);
        });

        // Vành tiêm mao (cilia) mịn bao quanh thân rung theo sóng
        const ciliaMeshes = [];
        const ciliaMat = new THREE.MeshBasicMaterial({
          color: "#0284c7",
          transparent: true,
          opacity: 0.65,
        });
        for (let k = 0; k < 24; k += 1) {
          const a = (k / 24) * Math.PI * 2;
          const cx = Math.cos(a) * 0.36;
          const cz = Math.sin(a) * 0.165;
          const cilium = new THREE.Mesh(
            new THREE.CylinderGeometry(0.004, 0.002, 0.055, 4),
            ciliaMat
          );
          cilium.position.set(cx, 0, cz);
          cilium.rotation.z = Math.PI / 2;
          cilium.rotation.y = -a;
          cilium.userData = { baseAngle: -a, phase: k * 0.55 };
          g.add(cilium);
          ciliaMeshes.push(cilium);
        }

        g.position.set(x, 0.34, z);
        g.userData = {
          type: "paramecium",
          angle: ang,
          speed: 0.68,
          vacFront,
          vacBack,
          ciliaMeshes,
        };
        worldGroup.add(g);
        return g;
      };

      // Tạo Trùng roi xanh (Euglena) 3D chi tiết: lục lạp, điểm mắt đỏ, roi uốn sóng nhiều đốt
      const createEuglena = (x, z, ang) => {
        const g = new THREE.Group();

        const eugPts = [
          new THREE.Vector2(0.0, -0.32),
          new THREE.Vector2(0.045, -0.22),
          new THREE.Vector2(0.095, -0.04),
          new THREE.Vector2(0.105, 0.1),
          new THREE.Vector2(0.075, 0.22),
          new THREE.Vector2(0.0, 0.27),
        ];
        const bodyGeo = new THREE.LatheGeometry(eugPts, 20);
        bodyGeo.rotateZ(-Math.PI / 2);
        const body = new THREE.Mesh(
          bodyGeo,
          new THREE.MeshPhysicalMaterial({
            color: "#4ade80",
            transparent: true,
            opacity: 0.52,
            roughness: 0.16,
            clearcoat: 0.85,
          })
        );
        g.add(body);

        // Các hạt lục lạp xanh đậm nằm bên trong thân
        const chloroMat = new THREE.MeshStandardMaterial({
          color: "#15803d",
          roughness: 0.35,
        });
        [
          [-0.14, 0.02, 0.02],
          [-0.06, -0.02, -0.04],
          [0.02, 0.03, 0.04],
          [0.09, -0.01, -0.03],
          [-0.02, -0.03, 0.04],
          [0.12, 0.02, 0.03],
        ].forEach(([cx, cy, cz]) => {
          const ch = new THREE.Mesh(
            new THREE.SphereGeometry(0.034, 10, 10),
            chloroMat
          );
          ch.scale.set(1.4, 0.55, 0.8);
          ch.position.set(cx, cy, cz);
          g.add(ch);
        });

        // Nhân tế bào + Điểm mắt đỏ cảm thụ ánh sáng
        const nuc = new THREE.Mesh(
          new THREE.SphereGeometry(0.042, 12, 12),
          new THREE.MeshStandardMaterial({ color: "#14532d" })
        );
        nuc.position.set(-0.04, 0, 0);
        g.add(nuc);

        const eye = new THREE.Mesh(
          new THREE.SphereGeometry(0.024, 10, 10),
          new THREE.MeshBasicMaterial({ color: "#ef4444" })
        );
        eye.position.set(0.18, 0.04, 0.035);
        g.add(eye);

        // Roi bơi (Flagellum) 5 đốt nối tiếp uốn hình sin tự nhiên
        const flagSegments = [];
        const flagMat = new THREE.MeshBasicMaterial({ color: "#14532d" });
        let parentNode = g;
        for (let sIdx = 0; sIdx < 5; sIdx += 1) {
          const segPivot = new THREE.Group();
          segPivot.position.set(sIdx === 0 ? 0.26 : 0.085, 0, 0);
          const segMesh = new THREE.Mesh(
            new THREE.CylinderGeometry(
              0.0085 - sIdx * 0.0011,
              0.007 - sIdx * 0.001,
              0.09,
              6
            ),
            flagMat
          );
          segMesh.rotation.z = Math.PI / 2;
          segMesh.position.x = 0.045;
          segPivot.add(segMesh);
          parentNode.add(segPivot);
          flagSegments.push(segPivot);
          parentNode = segPivot;
        }

        g.position.set(x, 0.48, z);
        g.userData = {
          type: "euglena",
          angle: ang,
          speed: 0.9,
          flagSegments,
        };
        worldGroup.add(g);
        return g;
      };

      swimmers.push(createParamecium(-0.62, -0.38, 0.4));
      swimmers.push(createParamecium(0.56, 0.62, -2.2));
      swimmers.push(createEuglena(0.15, -0.1, 1.3));
      swimmers.push(createEuglena(-0.85, 0.45, -0.6));
      swimmers.push(createEuglena(0.75, -0.55, 2.4));

      return {
        update(dt, elapsed) {
          const {
            isRunning: running,
            pondMag: mag,
            useCottonFibers: cotton,
          } = liveRef.current;

          cottonGroup.visible = cotton;
          const s = mag === 400 ? 1.15 : 0.72;
          worldGroup.scale.set(s, s, s);
          const spdFactor = !running ? 0 : cotton ? 0.34 : 1.15;

          swimmers.forEach((m, idx) => {
            const u = m.userData;
            if (spdFactor > 0) {
              m.position.x += Math.cos(u.angle) * u.speed * spdFactor * dt;
              m.position.z += Math.sin(u.angle) * u.speed * spdFactor * dt;
              const dist = Math.hypot(m.position.x, m.position.z);
              if (dist > 1.44 / s) {
                u.angle =
                  Math.atan2(-m.position.z, -m.position.x) +
                  (Math.random() - 0.5) * 0.7;
              }
            }
            m.rotation.y = -u.angle;
            m.position.y =
              (u.type === "paramecium" ? 0.34 : 0.48) +
              Math.sin(elapsed * 2.8 + idx) * 0.04;

            if (u.type === "paramecium") {
              // Nhịp co bóp luân phiên của 2 không bào co bóp
              const p1 = 0.75 + 0.35 * Math.sin(elapsed * 3.2 + idx);
              const p2 = 0.75 + 0.35 * Math.sin(elapsed * 3.2 + idx + Math.PI);
              u.vacFront.scale.setScalar(p1);
              u.vacBack.scale.setScalar(p2);

              if (running) {
                u.ciliaMeshes.forEach((c) => {
                  c.rotation.y =
                    c.userData.baseAngle +
                    Math.sin(elapsed * 18 + c.userData.phase) * 0.28;
                });
              }
            }

            if (u.flagSegments && running) {
              u.flagSegments.forEach((seg, sIdx) => {
                seg.rotation.y =
                  Math.sin(elapsed * 15 - sIdx * 0.9 + idx) * 0.32;
              });
            }
          });

          updateLabelSprite(
            scaleSprite,
            `Nguyên sinh vật (${mag}x) • Thước tỉ lệ: ${mag === 400 ? "100 μm" : "250 μm"}`
          );
        },
      };
    }

    // ===== TAB 2: VI KHUẨN LACTIC SỮA CHUA 3D (NHUỘM DẦU 1000x) =====
    const bacGroup = new THREE.Group();
    scene.add(bacGroup);

    const rodMat = new THREE.MeshPhysicalMaterial({
      color: "#1d4ed8",
      roughness: 0.22,
      clearcoat: 0.75,
      transparent: true,
      opacity: 0.92,
    });
    const coccusMat = new THREE.MeshPhysicalMaterial({
      color: "#4338ca",
      roughness: 0.24,
      clearcoat: 0.7,
      transparent: true,
      opacity: 0.92,
    });

    // 16 Trực khuẩn hình que (Lactobacillus) — đơn lẻ, xếp đôi và xếp chùm tự nhiên
    const rodConfigs = [
      [-0.86, -0.52, 0.4, 0.22],
      [-0.78, -0.36, 0.52, 0.2],
      [-0.22, -0.82, -0.6, 0.24],
      [0.64, -0.48, 1.1, 0.23],
      [0.74, -0.35, 1.24, 0.19],
      [-0.98, 0.34, 0.22, 0.22],
      [0.14, 0.24, -0.88, 0.25],
      [0.24, 0.12, -0.82, 0.21],
      [0.86, 0.42, 0.7, 0.22],
      [-0.36, 0.86, -0.22, 0.24],
      [0.44, 0.92, 0.5, 0.21],
      [0.04, -0.22, 0.85, 0.22],
      [-0.48, -0.24, -1.1, 0.2],
      [0.42, -0.88, 0.15, 0.23],
      [-0.88, -0.05, 1.4, 0.18],
      [0.95, -0.08, -0.45, 0.21],
    ];
    rodConfigs.forEach(([rx, rz, ang, len]) => {
      const rod = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.048, len, 10, 16),
        rodMat
      );
      rod.rotation.z = Math.PI / 2;
      rod.rotation.y = ang;
      rod.position.set(rx, 0.2, rz);
      rod.castShadow = true;
      bacGroup.add(rod);
    });

    // 5 Chuỗi liên cầu khuẩn (Streptococcus thermophilus) uốn cong tự nhiên
    const chainSpecs = [
      { cx: -0.58, cz: 0.14, ang: 0.32, count: 6, curve: 0.22 },
      { cx: 0.54, cz: 0.06, ang: -0.48, count: 5, curve: -0.24 },
      { cx: -0.06, cz: 0.62, ang: 0.72, count: 7, curve: 0.2 },
      { cx: 0.12, cz: -0.58, ang: -0.25, count: 5, curve: 0.26 },
      { cx: -0.68, cz: 0.72, ang: 1.05, count: 5, curve: -0.18 },
    ];
    chainSpecs.forEach(({ cx, cz, ang, count, curve }) => {
      const cg = new THREE.Group();
      for (let k = 0; k < count; k += 1) {
        const t = k - (count - 1) / 2;
        const coccus = new THREE.Mesh(
          new THREE.SphereGeometry(0.046, 16, 16),
          coccusMat
        );
        coccus.position.set(t * 0.092, 0, Math.sin(t * 0.55) * curve * 0.35);
        coccus.castShadow = true;
        cg.add(coccus);
      }
      cg.position.set(cx, 0.2, cz);
      cg.rotation.y = ang;
      bacGroup.add(cg);
    });

    return {
      update() {
        const { bacteriaMag: bMag, bacteriaStained: stained } = liveRef.current;
        const sc = bMag === 100 ? 0.32 : bMag === 400 ? 0.68 : 1.18;
        bacGroup.scale.set(sc, sc, sc);
        rodMat.color.set(stained ? "#1d4ed8" : "#94a3b8");
        coccusMat.color.set(stained ? "#4338ca" : "#94a3b8");
        rodMat.opacity = stained ? 0.92 : 0.3;
        coccusMat.opacity = stained ? 0.92 : 0.3;

        const barLbl =
          bMag === 1000 ? "10 μm" : bMag === 400 ? "25 μm" : "100 μm";
        updateLabelSprite(
          scaleSprite,
          `Vi khuẩn sữa chua (${bMag}x) • Thước tỉ lệ: ${barLbl}`
        );
      },
    };
  }, []);

  const handleReset = () => {
    setIsRunning(true);
    setPondMag(400);
    setUseCottonFibers(true);
    setBacteriaMag(1000);
    setBacteriaStained(true);
  };

  const handleRecord = () => {
    if (activityId === "quan-sat-nguyen-sinh-vat") {
      setRecords((prev) => [
        {
          id: Date.now(),
          sample: "Giọt nước ao hồ (Nguyên sinh vật sống 3D)",
          mag: `${pondMag}x`,
          size: "30 – 300 μm (Nhân thực đơn bào)",
          note: useCottonFibers
            ? "Có sợi bông hãm tốc độ bơi — thấy rõ trùng giày & trùng roi"
            : "Bơi nhanh, khó giữ trong thị trường",
        },
        ...prev,
      ]);
    } else {
      setRecords((prev) => [
        {
          id: Date.now(),
          sample: "Tiêu bản cố định sữa chua (Vi khuẩn lactic 3D)",
          mag: `${bacteriaMag}x`,
          size: "1 – 5 μm (Nhân sơ)",
          note: !bacteriaStained
            ? "Chưa nhuộm màu nên gần như trong suốt"
            : bacteriaMag === 100
              ? "100x quá nhỏ, không phân biệt được hình dạng"
              : "Thấy hình que (Lactobacillus) & chuỗi cầu (Streptococcus)",
        },
        ...prev,
      ]);
    }
  };

  return (
    <SimulationShell
      title={experiment.title}
      subtitle="Phòng vi sinh vật 3D: xoay 360° quan sát trùng giày, trùng roi bơi trong giọt nước và đối chiếu kích thước vi khuẩn lactic sữa chua."
      badge="KHTN 6 • Vi sinh vật 3D"
      activities={experiment.activities}
      activeActivityId={activityId}
      onActivityChange={setActivityId}
      isRunning={activityId === "quan-sat-nguyen-sinh-vat" ? isRunning : undefined}
      onToggleRun={
        activityId === "quan-sat-nguyen-sinh-vat"
          ? () => setIsRunning((r) => !r)
          : undefined
      }
      onRecord={handleRecord}
      onReset={handleReset}
      safetyNote={experiment.safetyNote}
      controls={
        activityId === "quan-sat-nguyen-sinh-vat" ? (
          <>
            <div>
              <label className="block text-xs font-bold text-text-primary">
                Chọn độ phóng đại kính hiển vi
              </label>
              <div className="mt-1.5 grid grid-cols-2 gap-2">
                {[100, 400].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setPondMag(m)}
                    className={`cursor-pointer rounded-xl border py-2 text-xs font-bold ${
                      pondMag === m
                        ? "border-primary bg-primary text-white"
                        : "border-border bg-background text-text-secondary"
                    }`}
                  >
                    {m}x
                  </button>
                ))}
              </div>
            </div>

            <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-border bg-background px-3 py-2 text-xs font-semibold text-text-primary">
              <input
                type="checkbox"
                checked={useCottonFibers}
                onChange={(e) => setUseCottonFibers(e.target.checked)}
                className="accent-primary"
              />
              Đặt vài sợi bông mỏng để hãm tốc độ bơi
            </label>
          </>
        ) : (
          <>
            <div>
              <label className="block text-xs font-bold text-text-primary">
                Độ phóng đại quan sát vi khuẩn
              </label>
              <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                {[100, 400, 1000].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setBacteriaMag(m)}
                    className={`cursor-pointer rounded-xl border py-2 text-xs font-bold ${
                      bacteriaMag === m
                        ? "border-primary bg-primary text-white"
                        : "border-border bg-background text-text-secondary"
                    }`}
                  >
                    {m === 1000 ? "1000x (dầu)" : `${m}x`}
                  </button>
                ))}
              </div>
            </div>

            <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-border bg-background px-3 py-2 text-xs font-semibold text-text-primary">
              <input
                type="checkbox"
                checked={bacteriaStained}
                onChange={(e) => setBacteriaStained(e.target.checked)}
                className="accent-primary"
              />
              Nhuộm tiêu bản bằng dung dịch xanh methylene
            </label>
          </>
        )
      }
      metrics={
        activityId === "quan-sat-nguyen-sinh-vat" ? (
          <MetricGrid columns={3}>
            <MetricCard
              label="Đối tượng quan sát"
              value="Trùng giày & Trùng roi"
              subtext="Nguyên sinh vật (Nhân thực)"
              tone="primary"
            />
            <MetricCard
              label="Kích thước đặc trưng"
              value="30 – 300"
              unit="μm"
              subtext="Lớn gấp ~50 lần vi khuẩn"
              tone="sky"
            />
            <MetricCard
              label="Trạng thái mẫu"
              value={isRunning ? "Sống, đang bơi" : "Đang tạm dừng"}
              subtext={useCottonFibers ? "Đã đặt sợi bông" : "Bơi tự do rất nhanh"}
              tone="orange"
            />
          </MetricGrid>
        ) : (
          <MetricGrid columns={3}>
            <MetricCard
              label="Vi khuẩn sữa chua"
              value="Trực khuẩn & Cầu khuẩn"
              subtext="Lactobacillus & Streptococcus"
              tone="violet"
            />
            <MetricCard
              label="Kích thước đặc trưng"
              value="1 – 5"
              unit="μm"
              subtext="Nhân sơ — cực nhỏ"
              tone="sky"
            />
            <MetricCard
              label="Mức độ quan sát"
              value={
                !bacteriaStained
                  ? "Khó thấy (chưa nhuộm)"
                  : bacteriaMag === 100
                    ? "Quá nhỏ (100x)"
                    : "Thấy hình dạng ngoài"
              }
              subtext="KHV quang học không thấy nội bào"
              tone={bacteriaMag >= 400 && bacteriaStained ? "primary" : "orange"}
            />
          </MetricGrid>
        )
      }
      bottomPanel={
        <div className="space-y-4">
          {activityId === "quan-sat-vi-khuan" && (
            <SafetyBanner
              variant="info"
              title="Giới hạn phân giải của kính hiển vi quang học phổ thông"
              message="Vi khuẩn chỉ lớn khoảng 1–5 μm. Kính hiển vi quang học trường THCS (400x) hay vật kính dầu 1000x chỉ giúp nhận diện hình dạng bên ngoài (hình que, hình cầu) sau khi cố định và nhuộm màu, không thể quan sát rõ cấu trúc bên trong tế bào vi khuẩn."
            />
          )}

          <MeasurementTable
            columns={[
              { key: "sample", label: "Mẫu quan sát" },
              { key: "mag", label: "Phóng đại", align: "center" },
              { key: "size", label: "Kích thước" },
              { key: "note", label: "Nhận xét" },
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
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
        <div className="md:col-span-8">
          <ThreeStage
            sceneKey={activityId}
            height={340}
            cameraPosition={[0, 2.9, 2.8]}
            cameraTarget={[0, 0.24, 0]}
            onSetup={setupThreeScene}
          />
        </div>

        {/* Ô thị trường kính hiển vi ảnh chụp vi sinh vật thật */}
        <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-900 p-3 text-center md:col-span-4">
          <p className="mb-2 text-[11px] font-bold uppercase tracking-wide text-slate-300">
            {activityId === "quan-sat-nguyen-sinh-vat"
              ? `Ảnh mẫu nước ao thật (${pondMag}x)`
              : `Ảnh tiêu bản sữa chua (${bacteriaMag}x)`}
          </p>
          <div className="relative flex h-48 w-48 items-center justify-center overflow-hidden rounded-full border-4 border-slate-700 bg-[#f4f6f3] shadow-inner">
            <div
              role="img"
              aria-label={
                activityId === "quan-sat-nguyen-sinh-vat"
                  ? "Ảnh hiển vi trùng giày và trùng roi xanh trong nước ao"
                  : "Ảnh hiển vi trực khuẩn Lactobacillus và liên cầu khuẩn Streptococcus"
              }
              className="h-full w-full bg-cover bg-center bg-no-repeat transition-all duration-200"
              style={
                activityId === "quan-sat-nguyen-sinh-vat"
                  ? {
                      backgroundImage:
                        "url('/images/simulations/protists-pond-microscope.jpg')",
                      transform: `scale(${pondMag === 400 ? 1.25 : 0.82})`,
                      filter:
                        !useCottonFibers && isRunning ? "blur(0.9px)" : "none",
                    }
                  : {
                      backgroundImage:
                        "url('/images/simulations/yogurt-bacteria-microscope.jpg')",
                      transform: `scale(${
                        bacteriaMag === 1000
                          ? 1.42
                          : bacteriaMag === 400
                            ? 0.92
                            : 0.45
                      })`,
                      filter: bacteriaStained
                        ? "none"
                        : "grayscale(0.95) contrast(0.22) brightness(1.32)",
                    }
              }
            />

            {/* Các sợi bông mảnh vắt ngang thị trường khi đặt bông hãm tốc độ bơi */}
            {activityId === "quan-sat-nguyen-sinh-vat" && useCottonFibers && (
              <svg
                viewBox="0 0 160 160"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
              >
                <path
                  d="M-10 42 Q 72 68 170 30"
                  fill="none"
                  stroke="#cbd5e1"
                  strokeWidth="3.2"
                />
                <path
                  d="M15 145 Q 85 92 165 118"
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth="2.6"
                />
              </svg>
            )}

            <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-slate-900/80 px-2.5 py-0.5 text-[10px] font-bold text-white">
              {activityId === "quan-sat-nguyen-sinh-vat"
                ? pondMag === 400
                  ? "— 100 μm"
                  : "— 250 μm"
                : bacteriaMag === 1000
                  ? "— 10 μm (Dầu)"
                  : bacteriaMag === 400
                    ? "— 25 μm"
                    : "— 100 μm"}
            </div>
            <div className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_28px_rgba(15,23,42,0.55)]" />
          </div>
          <p className="mt-2 text-[11px] font-semibold text-emerald-400">
            {activityId === "quan-sat-nguyen-sinh-vat"
              ? useCottonFibers
                ? "✓ Sợi bông giữ mẫu rõ nét"
                : "Mẫu bơi nhanh trong thị trường"
              : !bacteriaStained
                ? "Chưa nhuộm — Rất khó nhận diện"
                : bacteriaMag === 100
                  ? "100x quá nhỏ để thấy hình dạng"
                  : "✓ Thấy rõ trực khuẩn & chuỗi cầu"}
          </p>
        </div>
      </div>
    </SimulationShell>
  );
}
