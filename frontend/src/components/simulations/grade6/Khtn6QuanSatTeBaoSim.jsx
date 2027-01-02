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

const ORGANELLE_INFO = {
  wall: {
    name: "Thành tế bào (Chỉ có ở tế bào thực vật)",
    desc: "Bao bên ngoài màng tế bào, cấu tạo chủ yếu từ cellulose giúp quy định hình đa giác xếp khít cứng cáp và bảo vệ tế bào biểu bì hành.",
  },
  membrane: {
    name: "Màng tế bào",
    desc: "Bao bọc tế bào chất (ở tế bào thực vật nằm sát phía trong thành tế bào), kiểm soát sự trao đổi chất ra vào tế bào.",
  },
  cytoplasm: {
    name: "Tế bào chất",
    desc: "Chất keo lỏng nằm giữa màng tế bào và nhân, chứa các bào quan như không bào (thực vật) hay ti thể. Lưu ý: tế bào biểu bì vảy hành tây không có lục lạp!",
  },
  nucleus: {
    name: "Nhân tế bào & Nhân con",
    desc: "Bào quan bắt màu đậm nhất khi nhuộm bằng dung dịch iodine loãng hoặc xanh methylene; chứa vật chất di truyền điều khiển hoạt động sống của tế bào.",
  },
};

function createElongatedHexShape(THREE, rx, rz) {
  const s = new THREE.Shape();
  s.moveTo(-rx * 0.58, -rz);
  s.lineTo(rx * 0.58, -rz);
  s.lineTo(rx, 0);
  s.lineTo(rx * 0.58, rz);
  s.lineTo(-rx * 0.58, rz);
  s.lineTo(-rx, 0);
  s.closePath();
  return s;
}

export default function Khtn6QuanSatTeBaoSim({ experiment }) {
  const [activityId, setActivityId] = useState("te-bao-thuc-vat");
  const [stained, setStained] = useState(true);
  const [lamenAngle, setLamenAngle] = useState("45");
  const [mag, setMag] = useState(400);
  const [selectedPart, setSelectedPart] = useState("nucleus");
  const [records, setRecords] = useState([]);

  const isPlant = activityId === "te-bao-thuc-vat";
  const activePartKey =
    !isPlant && selectedPart === "wall" ? "membrane" : selectedPart;
  const partMeta = ORGANELLE_INFO[activePartKey];

  const liveSnapshot = {
    isPlant,
    stained,
    lamenAngle,
    mag,
    activePartKey,
  };
  const liveRef = useRef(liveSnapshot);
  useLayoutEffect(() => {
    liveRef.current = liveSnapshot;
  });

  const setupThreeScene = useCallback(({ THREE, scene, sceneKey }) => {
    const plantMode = sceneKey
      ? sceneKey === "te-bao-thuc-vat"
      : liveRef.current.isPlant;

    // Lam kính thủy tinh borosilicate + tem nhãn trắng đầu lam kính
    const slide = new THREE.Mesh(
      new THREE.BoxGeometry(5.2, 0.08, 2.35),
      new THREE.MeshPhysicalMaterial({
        color: "#e0f2fe",
        transparent: true,
        opacity: 0.36,
        roughness: 0.05,
        metalness: 0.04,
        clearcoat: 1.0,
      })
    );
    slide.position.y = 0.04;
    slide.receiveShadow = true;
    scene.add(slide);

    const slideLabel = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 0.086, 2.15),
      new THREE.MeshStandardMaterial({ color: "#f8fafc", roughness: 0.92 })
    );
    slideLabel.position.set(-2.05, 0.045, 0);
    scene.add(slideLabel);

    const cellGroup = new THREE.Group();
    cellGroup.position.set(0.25, 0.09, 0);
    scene.add(cellGroup);

    const focusSprite = createLabelSprite("Nhân tế bào", {
      bg: "rgba(21, 128, 61, 0.94)",
      scale: 0.34,
    });
    scene.add(focusSprite);

    if (plantMode) {
      // ===== 1. MÔ BIỂU BÌ VẢY HÀNH TÂY 7 TẾ BÀO XẾP KHÍT NHƯ VIÊN GẠCH =====
      const outerShape = createElongatedHexShape(THREE, 1.24, 0.72);
      const innerHole = createElongatedHexShape(THREE, 1.12, 0.62);
      outerShape.holes.push(innerHole);

      const wallGeo = new THREE.ExtrudeGeometry(outerShape, {
        depth: 0.44,
        bevelEnabled: true,
        bevelThickness: 0.025,
        bevelSize: 0.02,
        bevelSegments: 2,
      });
      wallGeo.rotateX(-Math.PI / 2);

      const wallMat = new THREE.MeshStandardMaterial({
        color: "#d97706",
        roughness: 0.45,
        metalness: 0.04,
        transparent: true,
        opacity: 0.9,
      });
      const wallMesh = new THREE.Mesh(wallGeo, wallMat);
      wallMesh.castShadow = true;
      wallMesh.receiveShadow = true;
      cellGroup.add(wallMesh);

      // Màng tế bào áp sát phía trong thành tế bào
      const memOuter = createElongatedHexShape(THREE, 1.1, 0.6);
      const memHole = createElongatedHexShape(THREE, 1.03, 0.54);
      memOuter.holes.push(memHole);
      const memGeo = new THREE.ExtrudeGeometry(memOuter, {
        depth: 0.4,
        bevelEnabled: false,
      });
      memGeo.rotateX(-Math.PI / 2);
      const memMat = new THREE.MeshStandardMaterial({
        color: "#f59e0b",
        roughness: 0.32,
        transparent: true,
        opacity: 0.72,
      });
      const membrane = new THREE.Mesh(memGeo, memMat);
      membrane.position.y = 0.01;
      cellGroup.add(membrane);

      // Tế bào chất dạng keo bán trong suốt (KHÔNG có lục lạp!)
      const cytoShape = createElongatedHexShape(THREE, 1.03, 0.54);
      const cytoGeo = new THREE.ExtrudeGeometry(cytoShape, {
        depth: 0.35,
        bevelEnabled: false,
      });
      cytoGeo.rotateX(-Math.PI / 2);
      const cytoMat = new THREE.MeshPhysicalMaterial({
        color: "#fef3c7",
        transparent: true,
        opacity: 0.56,
        roughness: 0.18,
        clearcoat: 0.3,
      });
      const cytoplasm = new THREE.Mesh(cytoGeo, cytoMat);
      cytoplasm.position.y = 0.015;
      cellGroup.add(cytoplasm);

      // Không bào trung tâm lớn (chiếm phần lớn thể tích tế bào thực vật)
      const vacuole = new THREE.Mesh(
        new THREE.SphereGeometry(0.56, 28, 20),
        new THREE.MeshPhysicalMaterial({
          color: "#e0f2fe",
          transparent: true,
          opacity: 0.42,
          roughness: 0.08,
          clearcoat: 0.9,
        })
      );
      vacuole.scale.set(1.25, 0.46, 0.68);
      vacuole.position.set(-0.22, 0.23, 0.02);
      cellGroup.add(vacuole);

      // Nhân tế bào nhuộm iodine + Nhân con (hạch nhân) sẫm màu bên trong
      const nucMat = new THREE.MeshPhysicalMaterial({
        color: "#92400e",
        roughness: 0.25,
        transparent: true,
        opacity: 0.88,
        emissive: "#78350f",
        emissiveIntensity: 0.14,
      });
      const nucleus = new THREE.Mesh(
        new THREE.SphereGeometry(0.21, 24, 24),
        nucMat
      );
      nucleus.scale.set(1.05, 0.85, 0.98);
      nucleus.position.set(0.62, 0.28, -0.1);
      nucleus.castShadow = true;
      cellGroup.add(nucleus);

      const nucleolus = new THREE.Mesh(
        new THREE.SphereGeometry(0.075, 16, 16),
        new THREE.MeshStandardMaterial({ color: "#451a03", roughness: 0.35 })
      );
      nucleolus.position.set(0.64, 0.3, -0.09);
      cellGroup.add(nucleolus);

      // 6 tế bào biểu bì lân cận xếp khít dạng tổ ong/viên gạch
      const nbWallMat = new THREE.MeshStandardMaterial({
        color: "#d97706",
        transparent: true,
        opacity: 0.34,
        roughness: 0.5,
      });
      const nbNucMat = new THREE.MeshStandardMaterial({
        color: "#92400e",
        transparent: true,
        opacity: 0.45,
      });
      const neighborOffsets = [
        [1.96, 0.72],
        [1.96, -0.72],
        [-1.96, 0.72],
        [-1.96, -0.72],
        [0, 1.44],
        [0, -1.44],
      ];
      neighborOffsets.forEach(([nx, nz], idx) => {
        const nb = new THREE.Mesh(wallGeo, nbWallMat);
        nb.position.set(nx, 0, nz);
        nb.scale.set(1, 0.86, 1);
        cellGroup.add(nb);

        const nbNuc = new THREE.Mesh(
          new THREE.SphereGeometry(0.16, 16, 16),
          nbNucMat
        );
        nbNuc.position.set(nx + (idx % 2 === 0 ? 0.35 : -0.35), 0.2, nz);
        cellGroup.add(nbNuc);
      });

      // Bọt khí 3D có viền tối khúc xạ rõ nét khi đậy lamen góc 0°
      const bubblesGroup = new THREE.Group();
      const bubbleShellMat = new THREE.MeshPhysicalMaterial({
        color: "#0f172a",
        transparent: true,
        opacity: 0.72,
        roughness: 0.04,
        clearcoat: 1.0,
      });
      const bubbleCoreMat = new THREE.MeshBasicMaterial({
        color: "#f8fafc",
        transparent: true,
        opacity: 0.65,
      });
      [
        [-0.78, 0.56, 0.42, 0.22],
        [0.82, 0.54, 0.34, 0.16],
        [0.05, 0.58, -0.58, 0.24],
      ].forEach(([bx, by, bz, br]) => {
        const bg = new THREE.Group();
        bg.position.set(bx, by, bz);
        bg.add(new THREE.Mesh(new THREE.SphereGeometry(br, 24, 24), bubbleShellMat));
        bg.add(new THREE.Mesh(new THREE.SphereGeometry(br * 0.58, 16, 16), bubbleCoreMat));
        bubblesGroup.add(bg);
      });
      cellGroup.add(bubblesGroup);

      return {
        update(_, elapsed) {
          const {
            stained: st,
            lamenAngle: ang,
            mag: m,
            activePartKey: part,
          } = liveRef.current;

          const s = m === 400 ? 1.02 : 0.72;
          cellGroup.scale.set(s, s, s);
          bubblesGroup.visible = ang === "0";

          wallMat.color.set(
            part === "wall" ? "#16a34a" : st ? "#d97706" : "#94a3b8"
          );
          nbWallMat.color.set(st ? "#d97706" : "#94a3b8");
          nbNucMat.color.set(st ? "#92400e" : "#cbd5e1");
          memMat.color.set(
            part === "membrane" ? "#0284c7" : st ? "#f59e0b" : "#cbd5e1"
          );
          cytoMat.color.set(
            part === "cytoplasm" ? "#86efac" : st ? "#fef3c7" : "#f1f5f9"
          );
          nucMat.color.set(
            part === "nucleus" ? "#dc2626" : st ? "#92400e" : "#cbd5e1"
          );
          nucMat.emissiveIntensity =
            part === "nucleus" ? 0.35 + Math.sin(elapsed * 5) * 0.15 : 0.08;

          const posMap = {
            wall: [0.25 + 1.18 * s, 0.88 * s, 0],
            membrane: [0.25 + 0.92 * s, 0.82 * s, 0.38 * s],
            cytoplasm: [0.25 - 0.2 * s, 0.86 * s, 0.08 * s],
            nucleus: [0.25 + 0.62 * s, 0.92 * s, -0.1 * s],
          };
          const p = posMap[part] || posMap.nucleus;
          focusSprite.position.set(p[0], p[1], p[2]);
          const labelMap = {
            wall: "Thành tế bào (Cellulose)",
            membrane: "Màng tế bào",
            cytoplasm: "Tế bào chất (Không có lục lạp)",
            nucleus: "Nhân tế bào & nhân con (nhuộm iodine)",
          };
          updateLabelSprite(focusSprite, labelMap[part] || "Nhân tế bào");
        },
      };
    }

    // ===== 2. TẾ BÀO ĐỘNG VẬT 3D (NIÊM MẠC MIỆNG — MỀM MẠI, CẮT LỚP BÀO QUAN) =====
    // Biến dạng đỉnh hình cầu để tạo dáng tế bào biểu mô dẹt hữu cơ tự nhiên
    const animalGeo = new THREE.SphereGeometry(1.18, 40, 28);
    const aPos = animalGeo.attributes.position;
    for (let i = 0; i < aPos.count; i += 1) {
      const vx = aPos.getX(i);
      const vy = aPos.getY(i);
      const vz = aPos.getZ(i);
      const angle = Math.atan2(vz, vx);
      const wave =
        1 +
        0.09 * Math.sin(angle * 3 + 0.6) +
        0.06 * Math.cos(angle * 5 - 0.4);
      aPos.setXYZ(i, vx * 1.18 * wave, vy * 0.36, vz * 0.94 * wave);
    }
    animalGeo.computeVertexNormals();

    const memMat = new THREE.MeshPhysicalMaterial({
      color: "#38bdf8",
      transparent: true,
      opacity: 0.4,
      roughness: 0.14,
      clearcoat: 0.8,
      clearcoatRoughness: 0.12,
    });
    const animalBody = new THREE.Mesh(animalGeo, memMat);
    animalBody.position.y = 0.42;
    animalBody.castShadow = true;
    cellGroup.add(animalBody);

    // Tế bào chất bán trong suốt bên trong
    const innerGeo = animalGeo.clone();
    innerGeo.scale(0.88, 0.82, 0.88);
    const cytoMat = new THREE.MeshStandardMaterial({
      color: "#bae6fd",
      transparent: true,
      opacity: 0.48,
      roughness: 0.3,
    });
    const innerCyto = new THREE.Mesh(innerGeo, cytoMat);
    innerCyto.position.y = 0.4;
    cellGroup.add(innerCyto);

    // Nhân tế bào nhuộm xanh methylene + nhân con sẫm màu
    const nucMat = new THREE.MeshPhysicalMaterial({
      color: "#1d4ed8",
      roughness: 0.22,
      transparent: true,
      opacity: 0.86,
      emissive: "#1e40af",
      emissiveIntensity: 0.16,
    });
    const nucleus = new THREE.Mesh(
      new THREE.SphereGeometry(0.28, 28, 24),
      nucMat
    );
    nucleus.scale.set(1.06, 0.84, 1.0);
    nucleus.position.set(0.08, 0.45, 0.04);
    nucleus.castShadow = true;
    cellGroup.add(nucleus);

    const nucleolus = new THREE.Mesh(
      new THREE.SphereGeometry(0.095, 18, 18),
      new THREE.MeshStandardMaterial({ color: "#172554", roughness: 0.3 })
    );
    nucleolus.position.set(0.12, 0.47, 0.06);
    cellGroup.add(nucleolus);

    // Lưới nội chất / Bộ máy Golgi bao quanh nhân
    const erMat = new THREE.MeshStandardMaterial({
      color: "#60a5fa",
      roughness: 0.35,
      transparent: true,
      opacity: 0.72,
    });
    [0.39, 0.49].forEach((r, idx) => {
      const arc = new THREE.Mesh(
        new THREE.TorusGeometry(r, 0.024, 10, 28, Math.PI * 1.15),
        erMat
      );
      arc.rotation.x = Math.PI / 2;
      arc.rotation.z = idx * 2.1 + 0.5;
      arc.position.set(0.08, 0.43, 0.04);
      cellGroup.add(arc);
    });

    // 6 Ti thể (Mitochondria) hình hạt đậu phân bố trong tế bào chất
    const mitoMat = new THREE.MeshStandardMaterial({
      color: "#fb923c",
      roughness: 0.38,
      transparent: true,
      opacity: 0.82,
    });
    [
      [-0.62, 0.42, -0.25, 0.6],
      [0.65, 0.41, 0.28, -0.8],
      [-0.48, 0.43, 0.42, 1.2],
      [0.54, 0.42, -0.38, 0.3],
      [-0.15, 0.4, -0.52, -0.4],
      [0.24, 0.41, 0.52, 0.9],
    ].forEach(([mx, my, mz, rot]) => {
      const mito = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.045, 0.11, 8, 14),
        mitoMat
      );
      mito.rotation.z = Math.PI / 2;
      mito.rotation.y = rot;
      mito.position.set(mx, my, mz);
      cellGroup.add(mito);
    });

    // 2 tế bào biểu mô lân cận mờ giúp cảm giác tiêu bản thực
    const ghostMat = new THREE.MeshPhysicalMaterial({
      color: "#7dd3fc",
      transparent: true,
      opacity: 0.2,
      roughness: 0.25,
    });
    [
      [1.85, 0.35, -0.55],
      [-1.75, 0.35, 0.6],
    ].forEach(([gx, gy, gz]) => {
      const gCell = new THREE.Mesh(animalGeo, ghostMat);
      gCell.position.set(gx, gy, gz);
      gCell.scale.set(0.75, 0.75, 0.75);
      cellGroup.add(gCell);
    });

    return {
      update(_, elapsed) {
        const { stained: st, mag: m, activePartKey: part } = liveRef.current;
        const s = m === 400 ? 1.08 : 0.74;
        cellGroup.scale.set(s, s, s);

        // Chuyển động uốn mềm nhẹ thể hiện màng tế bào động vật không có thành cứng
        animalBody.scale.set(
          1 + Math.sin(elapsed * 2) * 0.018,
          1,
          1 + Math.cos(elapsed * 2) * 0.018
        );

        memMat.color.set(
          part === "membrane" ? "#0284c7" : st ? "#38bdf8" : "#cbd5e1"
        );
        cytoMat.color.set(
          part === "cytoplasm" ? "#7dd3fc" : st ? "#bae6fd" : "#e2e8f0"
        );
        nucMat.color.set(
          part === "nucleus" ? "#dc2626" : st ? "#1d4ed8" : "#94a3b8"
        );
        nucMat.emissiveIntensity =
          part === "nucleus" ? 0.38 + Math.sin(elapsed * 5) * 0.15 : 0.08;
        erMat.color.set(st ? "#60a5fa" : "#cbd5e1");

        const posMap = {
          membrane: [0.25 + 1.18 * s, 0.76 * s, 0],
          cytoplasm: [0.25 - 0.5 * s, 0.86 * s, 0.22 * s],
          nucleus: [0.25 + 0.08 * s, 1.02 * s, 0.04 * s],
        };
        const p = posMap[part] || posMap.nucleus;
        focusSprite.position.set(p[0], p[1], p[2]);
        const labelMap = {
          membrane: "Màng tế bào (Không có thành tế bào)",
          cytoplasm: "Tế bào chất (chứa ti thể & bào quan)",
          nucleus: "Nhân tế bào & nhân con (xanh methylene)",
        };
        updateLabelSprite(focusSprite, labelMap[part] || "Nhân tế bào");
      },
    };
  }, []);

  const handleReset = () => {
    setStained(true);
    setLamenAngle("45");
    setMag(400);
    setSelectedPart("nucleus");
  };

  const handleRecord = () => {
    setRecords((prev) => [
      {
        id: Date.now(),
        sample: isPlant
          ? "Biểu bì vảy hành tây (Thực vật)"
          : "Niêm mạc miệng cố định (Động vật)",
        stain: !stained
          ? "Chưa nhuộm (nhân mờ)"
          : isPlant
            ? "Dung dịch iodine loãng"
            : "Dung dịch xanh methylene",
        mag: `${mag}x`,
        feature: isPlant
          ? "Hình đa giác xếp khít, có thành tế bào, không có lục lạp"
          : "Hình bầu dục mềm mại, không có thành tế bào",
      },
      ...prev,
    ]);
  };

  return (
    <SimulationShell
      title={experiment.title}
      subtitle="Mô hình tế bào cắt lớp 3D: xoay 360° so sánh thành tế bào cứng cáp ở biểu bì hành tây với màng tế bào mềm mại ở tế bào động vật."
      badge="KHTN 6 • Tế bào 3D"
      activities={experiment.activities}
      activeActivityId={activityId}
      onActivityChange={(id) => {
        setActivityId(id);
        if (id === "te-bao-dong-vat" && selectedPart === "wall") {
          setSelectedPart("membrane");
        }
      }}
      onRecord={handleRecord}
      onReset={handleReset}
      safetyNote={experiment.safetyNote}
      controls={
        <>
          <div>
            <label className="block text-xs font-bold text-text-primary">
              Độ phóng đại kính hiển vi
            </label>
            <div className="mt-1.5 grid grid-cols-2 gap-2">
              {[100, 400].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMag(m)}
                  className={`cursor-pointer rounded-xl border py-2 text-xs font-bold ${
                    mag === m
                      ? "border-primary bg-primary text-white"
                      : "border-border bg-background text-text-secondary"
                  }`}
                >
                  {m}x (10x × {m / 10}x)
                </button>
              ))}
            </div>
          </div>

          <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-border bg-background px-3 py-2 text-xs font-semibold text-text-primary">
            <input
              type="checkbox"
              checked={stained}
              onChange={(e) => setStained(e.target.checked)}
              className="accent-primary"
            />
            {isPlant
              ? "Nhuộm dung dịch iodine (lugol) loãng"
              : "Tiêu bản đã nhuộm xanh methylene"}
          </label>

          {isPlant && (
            <div>
              <label className="block text-xs font-bold text-text-primary">
                Kỹ thuật đậy lamen lên giọt tiêu bản
              </label>
              <div className="mt-1.5 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setLamenAngle("45")}
                  className={`cursor-pointer rounded-xl border px-2.5 py-2 text-xs font-semibold ${
                    lamenAngle === "45"
                      ? "border-primary bg-secondary-light text-primary-dark"
                      : "border-border bg-background text-text-secondary"
                  }`}
                >
                  ✓ Nghiêng 45° hạ từ từ
                </button>
                <button
                  type="button"
                  onClick={() => setLamenAngle("0")}
                  className={`cursor-pointer rounded-xl border px-2.5 py-2 text-xs font-semibold ${
                    lamenAngle === "0"
                      ? "border-amber-400 bg-amber-50 text-amber-900"
                      : "border-border bg-background text-text-secondary"
                  }`}
                >
                  • Thả sập ngang (bọt khí)
                </button>
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-text-primary">
              Bấm chọn thành phần để tô sáng trên mô hình 3D
            </label>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {isPlant && (
                <button
                  type="button"
                  onClick={() => setSelectedPart("wall")}
                  className={`cursor-pointer rounded-lg border px-2.5 py-1.5 text-xs font-semibold ${
                    activePartKey === "wall"
                      ? "border-primary bg-primary text-white"
                      : "border-border bg-background text-text-secondary"
                  }`}
                >
                  Thành tế bào
                </button>
              )}
              {[
                { k: "membrane", lbl: "Màng tế bào" },
                { k: "cytoplasm", lbl: "Tế bào chất" },
                { k: "nucleus", lbl: "Nhân tế bào" },
              ].map((item) => (
                <button
                  key={item.k}
                  type="button"
                  onClick={() => setSelectedPart(item.k)}
                  className={`cursor-pointer rounded-lg border px-2.5 py-1.5 text-xs font-semibold ${
                    activePartKey === item.k
                      ? "border-primary bg-primary text-white"
                      : "border-border bg-background text-text-secondary"
                  }`}
                >
                  {item.lbl}
                </button>
              ))}
            </div>
          </div>
        </>
      }
      metrics={
        <MetricGrid columns={3}>
          <MetricCard
            label="Mẫu tiêu bản"
            value={isPlant ? "Biểu bì vảy hành" : "Niêm mạc miệng"}
            subtext={isPlant ? "Tế bào thực vật" : "Tế bào động vật"}
            tone="primary"
          />
          <MetricCard
            label="Thuốc nhuộm sử dụng"
            value={
              !stained
                ? "Chưa nhuộm"
                : isPlant
                  ? "Iodine loãng"
                  : "Xanh methylene"
            }
            subtext="Giúp nhân tế bào nổi rõ"
            tone="sky"
          />
          <MetricCard
            label="Thành tế bào & Lục lạp"
            value={isPlant ? "Có thành / Không lục lạp" : "Không có cả hai"}
            tone="orange"
          />
        </MetricGrid>
      }
      bottomPanel={
        <div className="space-y-4">
          <div className="rounded-2xl border border-primary/30 bg-secondary-light/60 p-4 text-xs leading-relaxed">
            <p className="font-extrabold text-primary-dark">
              🔍 {partMeta.name}
            </p>
            <p className="mt-1 text-text-secondary">{partMeta.desc}</p>
          </div>

          <MeasurementTable
            columns={[
              { key: "sample", label: "Mẫu quan sát" },
              { key: "stain", label: "Thuốc nhuộm" },
              { key: "mag", label: "Phóng đại", align: "center" },
              { key: "feature", label: "Đặc điểm nhận dạng" },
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
      <div className="space-y-3">
        {isPlant && lamenAngle === "0" && (
          <SafetyBanner
            variant="warning"
            title="Xuất hiện bọt khí che khuất tiêu bản!"
            message="Khi thả lamen nằm ngang (0°) sẽ kẹt các bọt khí tròn tối màu trên lam kính. Hãy chọn kỹ thuật đậy lamen nghiêng 45° hạ từ từ."
          />
        )}

        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="md:col-span-8">
            <ThreeStage
              sceneKey={activityId}
              height={340}
              cameraPosition={[0.35, 2.55, 3.2]}
              cameraTarget={[0.2, 0.35, 0]}
              onSetup={setupThreeScene}
            />
          </div>

          {/* Ô thị trường kính hiển vi ảnh chụp tiêu bản thật */}
          <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-900 p-3 text-center md:col-span-4">
            <p className="mb-2 text-[11px] font-bold uppercase tracking-wide text-slate-300">
              Ảnh tiêu bản thật ({mag}x)
            </p>
            <div className="relative flex h-48 w-48 items-center justify-center overflow-hidden rounded-full border-4 border-slate-700 bg-stone-100 shadow-inner">
              <div
                role="img"
                aria-label={
                  isPlant
                    ? "Ảnh chụp hiển vi biểu bì vảy hành tây"
                    : "Ảnh chụp hiển vi tế bào niêm mạc miệng người"
                }
                className="h-full w-full bg-cover bg-center bg-no-repeat transition-all duration-200"
                style={{
                  backgroundImage: isPlant
                    ? "url('/images/simulations/onion-epidermis-microscope.jpg')"
                    : "url('/images/simulations/cheek-cells-microscope.jpg')",
                  transform: `scale(${mag === 400 ? 1.52 : 1.0})`,
                  filter: stained
                    ? "none"
                    : "grayscale(0.9) contrast(0.38) brightness(1.25)",
                }}
              />

              {/* Bọt khí viền đen khúc xạ khi thả sập lamen góc 0° */}
              {isPlant && lamenAngle === "0" && (
                <div className="pointer-events-none absolute inset-0">
                  <span className="absolute left-7 top-8 h-11 w-11 rounded-full border-[5px] border-slate-900/90 bg-white/75 shadow-md" />
                  <span className="absolute bottom-9 right-8 h-8 w-8 rounded-full border-[4px] border-slate-900/90 bg-white/75 shadow-md" />
                  <span className="absolute bottom-7 left-14 h-6 w-6 rounded-full border-[3.5px] border-slate-900/90 bg-white/70 shadow-sm" />
                </div>
              )}

              {/* Thước tỉ lệ hiển vi & viền tối quang học */}
              <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-slate-900/80 px-2.5 py-0.5 text-[10px] font-bold text-white">
                {mag === 400 ? "— 50 μm" : "— 150 μm"}
              </div>
              <div className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_28px_rgba(15,23,42,0.55)]" />
            </div>
            <p className="mt-2 text-[11px] font-semibold text-emerald-400">
              {stained
                ? isPlant
                  ? "✓ Đã nhuộm iodine — Nhân nổi rõ"
                  : "✓ Đã nhuộm xanh methylene"
                : "Chưa nhuộm — Tương phản thấp"}
            </p>
          </div>
        </div>
      </div>
    </SimulationShell>
  );
}
