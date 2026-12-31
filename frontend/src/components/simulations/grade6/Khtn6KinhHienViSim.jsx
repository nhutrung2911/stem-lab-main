"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import {
  MeasurementTable,
  MetricCard,
  MetricGrid,
  ParamSlider,
  SafetyBanner,
  SimulationShell,
  ThreeStage,
  createLabelSprite,
  updateLabelSprite,
} from "@/components/simulations/common";

const LENS_POWERS = [
  { power: 5, idealCm: 10 },
  { power: 10, idealCm: 6 },
];

const OBJECTIVES = [
  { power: 4, idealCoarse: 55, label: "4x (Ngắn - Quét mẫu)", color: "#ef4444", len: 0.28, angle: 0 },
  { power: 10, idealCoarse: 48, label: "10x (Trung bình)", color: "#eab308", len: 0.4, angle: (Math.PI * 2) / 3 },
  { power: 40, idealCoarse: 36, label: "40x (Dài - Chi tiết)", color: "#2563eb", len: 0.54, angle: (Math.PI * 4) / 3 },
];

function createCutoutLeafMesh(THREE) {
  // Mặt lá 3D cong nhẹ tự nhiên theo gân chính (PlaneGeometry uốn lượn)
  const leafGeo = new THREE.PlaneGeometry(1.78, 2.32, 24, 32);
  leafGeo.rotateX(-Math.PI / 2);
  const pos = leafGeo.attributes.position;
  for (let i = 0; i < pos.count; i += 1) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    // Độ võng tự nhiên theo chữ V nông dọc gân giữa + cong nhẹ ở đầu lá
    const archY = Math.abs(x) * 0.065 + Math.cos(z * 1.15) * 0.035;
    pos.setY(i, archY);
  }
  leafGeo.computeVertexNormals();

  const leafMat = new THREE.MeshPhysicalMaterial({
    color: "#ffffff",
    transparent: true,
    alphaTest: 0.12,
    roughness: 0.42,
    metalness: 0.02,
    clearcoat: 0.28,
    clearcoatRoughness: 0.35,
    side: THREE.DoubleSide,
  });

  const leafMesh = new THREE.Mesh(leafGeo, leafMat);
  leafMesh.position.set(0, 0.095, 0.02);
  leafMesh.castShadow = true;
  leafMesh.receiveShadow = true;

  // Tải ảnh lá thật, tách nền trắng tinh (#FFFFFF) sang alpha trong suốt và tạo bumpMap gân lá
  if (typeof window !== "undefined") {
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const w = 512;
      const h = Math.round((img.height / img.width) * w) || 680;
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, w, h);

      const imgData = ctx.getImageData(0, 0, w, h);
      const data = imgData.data;

      const bumpCanvas = document.createElement("canvas");
      bumpCanvas.width = w;
      bumpCanvas.height = h;
      const bCtx = bumpCanvas.getContext("2d");
      const bumpData = bCtx.createImageData(w, h);
      const bPixels = bumpData.data;

      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        // Tách nền trắng mượt theo độ chênh xanh lục và độ sáng
        const minC = Math.min(r, g, b);
        const greenExcess = g - Math.max(r, b);
        if (minC > 240 && greenExcess < 12) {
          data[i + 3] = 0;
        } else if (minC > 215 && greenExcess < 18) {
          const t = (240 - minC) / 25;
          data[i + 3] = Math.round(Math.max(0, Math.min(1, t)) * 255);
        }

        // Độ sáng dùng làm bumpMap giúp gân lá nổi khối khi xoay dưới ánh sáng PBR
        const lum = Math.round(0.299 * r + 0.587 * g + 0.114 * b);
        bPixels[i] = lum;
        bPixels[i + 1] = lum;
        bPixels[i + 2] = lum;
        bPixels[i + 3] = 255;
      }

      ctx.putImageData(imgData, 0, 0);
      bCtx.putImageData(bumpData, 0, 0);

      const colorTex = new THREE.CanvasTexture(canvas);
      colorTex.colorSpace = THREE.SRGBColorSpace;
      colorTex.anisotropy = 4;

      const bumpTex = new THREE.CanvasTexture(bumpCanvas);

      leafMat.map = colorTex;
      leafMat.bumpMap = bumpTex;
      leafMat.bumpScale = 0.025;
      leafMat.needsUpdate = true;
    };
    img.src = "/images/simulations/leaf-macro.jpg";
  }

  return leafMesh;
}

function createWoodHandleTexture(THREE) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#7c2d12";
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 42; i += 1) {
    ctx.strokeStyle = i % 2 === 0 ? "rgba(154,52,18,0.45)" : "rgba(67,20,7,0.38)";
    ctx.lineWidth = 2 + (i % 4);
    ctx.beginPath();
    ctx.moveTo(0, i * 6.2);
    ctx.bezierCurveTo(85, i * 6.2 + 5, 170, i * 6.2 - 5, 256, i * 6.2);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function Khtn6KinhHienViSim({ experiment }) {
  const [activityId, setActivityId] = useState("su-dung-kinh-lup");
  const [records, setRecords] = useState([]);

  // Tab 1: Kính lúp cầm tay
  const [magnifierPower, setMagnifierPower] = useState(5);
  const [distanceCm, setDistanceCm] = useState(10);

  // Tab 2: Kính hiển vi quang học (thị kính 10x)
  const eyepiecePower = 10;
  const [lampOn, setLampOn] = useState(true);
  const [slideClamped, setSlideClamped] = useState(true);
  const [objPower, setObjPower] = useState(4);
  const [coarseKnob, setCoarseKnob] = useState(54);
  const [fineKnob, setFineKnob] = useState(0);

  const lensMeta =
    LENS_POWERS.find((l) => l.power === magnifierPower) || LENS_POWERS[0];
  const lensBlurPx = Number(
    Math.min(7, Math.abs(distanceCm - lensMeta.idealCm) * 0.85).toFixed(1)
  );

  const objMeta =
    OBJECTIVES.find((o) => o.power === objPower) || OBJECTIVES[0];
  const totalMag = eyepiecePower * objPower;

  const slideCracked = objPower === 40 && coarseKnob < 15;
  const focusDiff = Math.abs(coarseKnob + fineKnob * 0.4 - objMeta.idealCoarse);
  const microscopeBlurPx = !lampOn
    ? 0
    : Number(Math.min(9, focusDiff * 0.35).toFixed(1));
  const isSharp =
    activityId === "su-dung-kinh-lup"
      ? lensBlurPx <= 0.9
      : lampOn && !slideCracked && microscopeBlurPx <= 1.1;

  const liveSnapshot = {
    activityId,
    magnifierPower,
    distanceCm,
    lampOn,
    slideClamped,
    objPower,
    coarseKnob,
    fineKnob,
    slideCracked,
    isSharp,
    totalMag,
  };
  const liveRef = useRef(liveSnapshot);
  useLayoutEffect(() => {
    liveRef.current = liveSnapshot;
  });

  const setupThreeScene = useCallback(({ THREE, scene, sceneKey }) => {
    const mode = sceneKey || liveRef.current.activityId || "su-dung-kinh-lup";

    // ===== 1. KÍNH LÚP CẦM TAY 3D CHÂN THỰC =====
    if (mode === "su-dung-kinh-lup") {
      // Đĩa Petri thủy tinh borosilicate có thành nổi (LatheGeometry)
      const petriPts = [
        new THREE.Vector2(0.0, 0.0),
        new THREE.Vector2(1.38, 0.0),
        new THREE.Vector2(1.42, 0.03),
        new THREE.Vector2(1.42, 0.2),
        new THREE.Vector2(1.36, 0.2),
        new THREE.Vector2(1.36, 0.05),
        new THREE.Vector2(0.0, 0.05),
      ];
      const petriDish = new THREE.Mesh(
        new THREE.LatheGeometry(petriPts, 56),
        new THREE.MeshPhysicalMaterial({
          color: "#f0f9ff",
          transparent: true,
          opacity: 0.42,
          roughness: 0.05,
          metalness: 0.04,
          clearcoat: 1.0,
          clearcoatRoughness: 0.05,
          side: THREE.DoubleSide,
        })
      );
      petriDish.position.y = 0.01;
      petriDish.receiveShadow = true;
      scene.add(petriDish);

      // Tấm lót giấy lọc trắng đặt trong đĩa Petri
      const filterPaper = new THREE.Mesh(
        new THREE.CylinderGeometry(1.31, 1.31, 0.012, 48),
        new THREE.MeshStandardMaterial({ color: "#f8fafc", roughness: 0.88 })
      );
      filterPaper.position.y = 0.068;
      filterPaper.receiveShadow = true;
      scene.add(filterPaper);

      // Phiến lá cây thật (ảnh macro tách nền + bumpMap gân lá nổi khối trên đĩa Petri)
      const realLeafMesh = createCutoutLeafMesh(THREE);
      scene.add(realLeafMesh);

      // Vòng phản hồi tiêu cự trên mặt lá
      const focusRingMat = new THREE.MeshBasicMaterial({
        color: "#22c55e",
        transparent: true,
        opacity: 0.45,
        side: THREE.DoubleSide,
      });
      const focusRing = new THREE.Mesh(
        new THREE.RingGeometry(0.46, 0.52, 40),
        focusRingMat
      );
      focusRing.rotation.x = -Math.PI / 2;
      focusRing.position.y = 0.135;
      scene.add(focusRing);

      // Kính lúp cầm tay 3D: vành đồng/thép đánh bóng + thấu kính lồi + cán gỗ tiện
      const magGroup = new THREE.Group();
      const brassMat = new THREE.MeshStandardMaterial({
        color: "#cbd5e1",
        metalness: 0.92,
        roughness: 0.16,
      });
      const accentRingMat = new THREE.MeshStandardMaterial({
        color: "#b45309",
        metalness: 0.85,
        roughness: 0.22,
      });

      const outerRim = new THREE.Mesh(
        new THREE.TorusGeometry(0.7, 0.055, 20, 52),
        brassMat
      );
      outerRim.rotation.x = Math.PI / 2;
      outerRim.castShadow = true;
      magGroup.add(outerRim);

      const innerBezel = new THREE.Mesh(
        new THREE.TorusGeometry(0.65, 0.024, 14, 48),
        accentRingMat
      );
      innerBezel.rotation.x = Math.PI / 2;
      magGroup.add(innerBezel);

      // Thấu kính hội tụ hai mặt lồi (PBR clearcoat)
      const glassLens = new THREE.Mesh(
        new THREE.SphereGeometry(0.66, 36, 20),
        new THREE.MeshPhysicalMaterial({
          color: "#e0f2fe",
          transparent: true,
          opacity: 0.38,
          roughness: 0.04,
          metalness: 0.02,
          clearcoat: 1.0,
          clearcoatRoughness: 0.04,
          ior: 1.52,
        })
      );
      glassLens.scale.set(1, 0.19, 1);
      magGroup.add(glassLens);

      // Cổ nối kim loại giữa vành kính và cán gỗ
      const ferrule = new THREE.Mesh(
        new THREE.CylinderGeometry(0.068, 0.082, 0.22, 20),
        accentRingMat
      );
      ferrule.rotation.z = Math.PI / 2;
      ferrule.position.set(0.81, 0, 0);
      magGroup.add(ferrule);

      // Cán gỗ tiện ergonomics (LatheGeometry + vân gỗ)
      const handlePts = [
        new THREE.Vector2(0.072, 0.0),
        new THREE.Vector2(0.064, 0.18),
        new THREE.Vector2(0.082, 0.45),
        new THREE.Vector2(0.095, 0.78),
        new THREE.Vector2(0.078, 0.96),
        new THREE.Vector2(0.0, 1.02),
      ];
      const handleMesh = new THREE.Mesh(
        new THREE.LatheGeometry(handlePts, 28),
        new THREE.MeshStandardMaterial({
          map: createWoodHandleTexture(THREE),
          roughness: 0.42,
          metalness: 0.05,
        })
      );
      handleMesh.rotation.z = -Math.PI / 2;
      handleMesh.position.set(0.91, 0, 0);
      handleMesh.castShadow = true;
      magGroup.add(handleMesh);
      scene.add(magGroup);

      const distSprite = createLabelSprite("d = 10.0 cm (Rõ nét)", {
        bg: "rgba(21, 128, 61, 0.92)",
        scale: 0.34,
      });
      scene.add(distSprite);

      return {
        update(_, elapsed) {
          const {
            distanceCm: dCm,
            magnifierPower: pwr,
            isSharp: sharp,
          } = liveRef.current;

          const yPos = 0.28 + (dCm / 20) * 1.45;
          magGroup.position.set(0, yPos, 0);
          magGroup.rotation.z = Math.sin(elapsed * 1.4) * 0.015;
          glassLens.scale.set(1, pwr === 10 ? 0.24 : 0.17, 1);

          focusRingMat.color.set(sharp ? "#16a34a" : "#f97316");
          focusRingMat.opacity = sharp ? 0.55 : 0.22;
          const rScale = 0.8 + (dCm / 20) * 0.5;
          focusRing.scale.set(rScale, rScale, 1);

          distSprite.position.set(0, yPos + 0.44, 0);
          updateLabelSprite(
            distSprite,
            `Kính lúp ${pwr}x • d = ${dCm.toFixed(1)} cm (${sharp ? "Rõ nét ✓" : "Mờ"})`,
            {
              bg: sharp
                ? "rgba(21, 128, 61, 0.94)"
                : "rgba(194, 65, 12, 0.92)",
            }
          );
        },
      };
    }

    // ===== 2. KÍNH HIỂN VI QUANG HỌC 3D PHÒNG THÍ NGHIỆM =====
    const whiteEnamelMat = new THREE.MeshPhysicalMaterial({
      color: "#f8fafc",
      roughness: 0.24,
      metalness: 0.1,
      clearcoat: 0.55,
      clearcoatRoughness: 0.18,
    });
    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: "#1e293b",
      roughness: 0.32,
      metalness: 0.68,
    });
    const chromeMat = new THREE.MeshStandardMaterial({
      color: "#e2e8f0",
      metalness: 0.92,
      roughness: 0.14,
    });
    const rubberMat = new THREE.MeshStandardMaterial({
      color: "#0f172a",
      roughness: 0.85,
      metalness: 0.05,
    });

    // Chân đế kính hiển vi vát cạnh + 4 đế cao su
    const baseShape = new THREE.Shape();
    baseShape.moveTo(-0.72, -0.82);
    baseShape.lineTo(0.72, -0.82);
    baseShape.quadraticCurveTo(0.84, -0.82, 0.84, -0.68);
    baseShape.lineTo(0.78, 0.86);
    baseShape.quadraticCurveTo(0.76, 1.0, 0.58, 1.0);
    baseShape.lineTo(-0.58, 1.0);
    baseShape.quadraticCurveTo(-0.76, 1.0, -0.78, 0.86);
    baseShape.lineTo(-0.84, -0.68);
    baseShape.quadraticCurveTo(-0.84, -0.82, -0.72, -0.82);

    const baseGeo = new THREE.ExtrudeGeometry(baseShape, {
      depth: 0.16,
      bevelEnabled: true,
      bevelThickness: 0.035,
      bevelSize: 0.035,
      bevelSegments: 3,
    });
    baseGeo.rotateX(Math.PI / 2);
    const baseMesh = new THREE.Mesh(baseGeo, darkMetalMat);
    baseMesh.position.set(0, 0.2, 0.05);
    baseMesh.castShadow = true;
    baseMesh.receiveShadow = true;
    scene.add(baseMesh);

    [
      [-0.68, -0.68],
      [0.68, -0.68],
      [-0.6, 0.84],
      [0.6, 0.84],
    ].forEach(([fx, fz]) => {
      const foot = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.09, 0.04, 16),
        rubberMat
      );
      foot.position.set(fx, 0.02, fz);
      scene.add(foot);
    });

    // Đèn LED công tắc bên hông chân đế
    const powerLedMat = new THREE.MeshBasicMaterial({ color: "#22c55e" });
    const powerLed = new THREE.Mesh(
      new THREE.SphereGeometry(0.032, 12, 12),
      powerLedMat
    );
    powerLed.position.set(0.84, 0.14, 0.55);
    scene.add(powerLed);

    // Cụm đèn tụ quang Abbe dưới bàn kính + ánh sáng chiếu lên tiêu bản
    const lampBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.26, 0.16, 28),
      darkMetalMat
    );
    lampBase.position.set(0, 0.26, 0.42);
    scene.add(lampBase);

    const lampCollar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.19, 0.21, 0.06, 24),
      chromeMat
    );
    lampCollar.position.set(0, 0.35, 0.42);
    scene.add(lampCollar);

    const lampBulbMat = new THREE.MeshBasicMaterial({ color: "#fef08a" });
    const lampBulb = new THREE.Mesh(
      new THREE.CircleGeometry(0.16, 24),
      lampBulbMat
    );
    lampBulb.rotation.x = -Math.PI / 2;
    lampBulb.position.set(0, 0.382, 0.42);
    scene.add(lampBulb);

    const condenserLight = new THREE.PointLight("#fef08a", 2.2, 3.2, 1.8);
    condenserLight.position.set(0, 0.52, 0.42);
    scene.add(condenserLight);

    const lightCone = new THREE.Mesh(
      new THREE.ConeGeometry(0.3, 0.92, 28, 1, true),
      new THREE.MeshBasicMaterial({
        color: "#fde047",
        transparent: true,
        opacity: 0.2,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    lightCone.rotation.x = Math.PI;
    lightCone.position.set(0, 0.84, 0.42);
    scene.add(lightCone);

    // Thân tay cầm cong chữ C đúc nguyên khối (ExtrudeGeometry)
    const armShape = new THREE.Shape();
    armShape.moveTo(-0.72, 0.18);
    armShape.lineTo(-0.36, 0.18);
    armShape.bezierCurveTo(-0.38, 0.95, -0.52, 1.55, -0.22, 1.98);
    armShape.lineTo(0.48, 2.02);
    armShape.lineTo(0.48, 2.34);
    armShape.lineTo(-0.32, 2.34);
    armShape.bezierCurveTo(-0.88, 2.05, -0.94, 0.98, -0.72, 0.18);

    const armGeo = new THREE.ExtrudeGeometry(armShape, {
      depth: 0.3,
      bevelEnabled: true,
      bevelThickness: 0.035,
      bevelSize: 0.03,
      bevelSegments: 3,
    });
    armGeo.rotateY(-Math.PI / 2);
    const armMesh = new THREE.Mesh(armGeo, whiteEnamelMat);
    armMesh.position.set(0.15, 0, 0);
    armMesh.castShadow = true;
    armMesh.receiveShadow = true;
    scene.add(armMesh);

    // Thanh ray trượt bàn kính bằng thép không gỉ
    const rail = new THREE.Mesh(
      new THREE.BoxGeometry(0.1, 1.02, 0.06),
      chromeMat
    );
    rail.position.set(0, 1.05, -0.26);
    scene.add(rail);

    // Đầu ống quang học & ống thị kính 10x nghiêng 38° kèm thấu kính phản quang xanh
    const headBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.26, 0.24, 24),
      whiteEnamelMat
    );
    headBase.position.set(0, 2.38, 0.18);
    headBase.castShadow = true;
    scene.add(headBase);

    const eyepieceGroup = new THREE.Group();
    eyepieceGroup.position.set(0, 2.46, 0.02);
    eyepieceGroup.rotation.x = -0.66;

    const ocularTube = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.13, 0.72, 24),
      darkMetalMat
    );
    ocularTube.position.y = 0.34;
    ocularTube.castShadow = true;
    eyepieceGroup.add(ocularTube);

    const ocularRing = new THREE.Mesh(
      new THREE.CylinderGeometry(0.135, 0.115, 0.12, 24),
      rubberMat
    );
    ocularRing.position.y = 0.72;
    eyepieceGroup.add(ocularRing);

    const ocularLens = new THREE.Mesh(
      new THREE.CircleGeometry(0.092, 24),
      new THREE.MeshPhysicalMaterial({
        color: "#38bdf8",
        metalness: 0.2,
        roughness: 0.05,
        clearcoat: 1.0,
      })
    );
    ocularLens.rotation.x = -Math.PI / 2;
    ocularLens.position.y = 0.782;
    eyepieceGroup.add(ocularLens);
    scene.add(eyepieceGroup);

    // Cụm ốc sơ cấp & ốc vi cấp đồng trục có khía cầm
    const coarseGroup = new THREE.Group();
    coarseGroup.position.set(0, 0.78, -0.58);
    const coarseShaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.18, 0.64, 24),
      darkMetalMat
    );
    coarseShaft.rotation.z = Math.PI / 2;
    coarseGroup.add(coarseShaft);
    for (let k = 0; k < 12; k += 1) {
      const a = (k / 12) * Math.PI * 2;
      const rib = new THREE.Mesh(
        new THREE.BoxGeometry(0.66, 0.022, 0.022),
        rubberMat
      );
      rib.position.set(0, Math.cos(a) * 0.18, Math.sin(a) * 0.18);
      coarseGroup.add(rib);
    }
    scene.add(coarseGroup);

    const fineMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.105, 0.105, 0.82, 20),
      new THREE.MeshStandardMaterial({
        color: "#0284c7",
        metalness: 0.7,
        roughness: 0.22,
      })
    );
    fineMesh.rotation.z = Math.PI / 2;
    fineMesh.position.set(0, 0.78, -0.58);
    scene.add(fineMesh);

    // Mâm xoay gắn 3 vật kính tiêu chuẩn ISO (4x đỏ, 10x vàng, 40x xanh dương)
    const turret = new THREE.Group();
    turret.position.set(0, 1.98, 0.42);
    const turretDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.34, 0.12, 32),
      darkMetalMat
    );
    turret.add(turretDisc);

    OBJECTIVES.forEach((obj) => {
      const objHolder = new THREE.Group();
      const rOffset = 0.165;
      objHolder.position.set(
        Math.sin(obj.angle) * rOffset,
        -0.06,
        Math.cos(obj.angle) * rOffset
      );

      // Thân vật kính thon dần bằng chrome đánh bóng
      const upperBarrel = new THREE.Mesh(
        new THREE.CylinderGeometry(0.072, 0.068, obj.len * 0.62, 20),
        chromeMat
      );
      upperBarrel.position.y = -obj.len * 0.31;
      objHolder.add(upperBarrel);

      const lowerTip = new THREE.Mesh(
        new THREE.CylinderGeometry(0.064, 0.044, obj.len * 0.38, 20),
        chromeMat
      );
      lowerTip.position.y = -obj.len * 0.81;
      objHolder.add(lowerTip);

      // Vòng màu phân loại độ phóng đại chuẩn ISO
      const band = new THREE.Mesh(
        new THREE.CylinderGeometry(0.074, 0.074, 0.052, 20),
        new THREE.MeshStandardMaterial({ color: obj.color, roughness: 0.25 })
      );
      band.position.y = -obj.len * 0.56;
      objHolder.add(band);

      // Đuôi thấu kính vật kính
      const frontLens = new THREE.Mesh(
        new THREE.CylinderGeometry(0.032, 0.032, 0.02, 16),
        darkMetalMat
      );
      frontLens.position.y = -obj.len - 0.005;
      objHolder.add(frontLens);

      turret.add(objHolder);
    });
    scene.add(turret);

    // Bàn kính cơ học nâng hạ + tụ quang dưới bàn + lam kính có nhãn & lamen
    const stageGroup = new THREE.Group();
    const stagePlate = new THREE.Mesh(
      new THREE.BoxGeometry(1.18, 0.085, 1.08),
      darkMetalMat
    );
    stagePlate.position.set(0, 0, 0.35);
    stagePlate.castShadow = true;
    stagePlate.receiveShadow = true;
    stageGroup.add(stagePlate);

    // Lỗ truyền sáng giữa bàn kính + bộ tụ quang dưới bàn
    const apertureRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.14, 0.018, 12, 28),
      chromeMat
    );
    apertureRing.rotation.x = Math.PI / 2;
    apertureRing.position.set(0, 0.045, 0.42);
    stageGroup.add(apertureRing);

    const subCondenser = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.14, 0.14, 24),
      darkMetalMat
    );
    subCondenser.position.set(0, -0.11, 0.42);
    stageGroup.add(subCondenser);

    // Lam kính thủy tinh + tem nhãn giấy trắng bên trái + mẫu nhuộm + lamen
    const slideMat = new THREE.MeshPhysicalMaterial({
      color: "#e0f2fe",
      transparent: true,
      opacity: 0.65,
      roughness: 0.06,
      clearcoat: 1.0,
    });
    const glassSlide = new THREE.Mesh(
      new THREE.BoxGeometry(0.92, 0.024, 0.34),
      slideMat
    );
    glassSlide.position.set(0, 0.056, 0.42);
    stageGroup.add(glassSlide);

    const slideLabel = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 0.027, 0.3),
      new THREE.MeshStandardMaterial({ color: "#f8fafc", roughness: 0.9 })
    );
    slideLabel.position.set(-0.33, 0.058, 0.42);
    stageGroup.add(slideLabel);

    const specimenSpot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.085, 0.085, 0.006, 20),
      new THREE.MeshStandardMaterial({
        color: "#d97706",
        transparent: true,
        opacity: 0.78,
      })
    );
    specimenSpot.position.set(0.02, 0.072, 0.42);
    stageGroup.add(specimenSpot);

    const coverslip = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.008, 0.24),
      new THREE.MeshPhysicalMaterial({
        color: "#f0f9ff",
        transparent: true,
        opacity: 0.45,
        roughness: 0.05,
        clearcoat: 1.0,
      })
    );
    coverslip.position.set(0.02, 0.079, 0.42);
    stageGroup.add(coverslip);

    // Hai kẹp giữ tiêu bản thép đàn hồi uốn cong
    const buildClip = (side) => {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.42, 0.05, 0.08),
        new THREE.Vector3(side * 0.4, 0.11, 0.24),
        new THREE.Vector3(side * 0.32, 0.076, 0.42),
        new THREE.Vector3(side * 0.28, 0.095, 0.5),
      ]);
      return new THREE.Mesh(
        new THREE.TubeGeometry(curve, 16, 0.015, 8, false),
        chromeMat
      );
    };
    const clipL = buildClip(-1);
    const clipR = buildClip(1);
    stageGroup.add(clipL);
    stageGroup.add(clipR);
    scene.add(stageGroup);

    const statusSprite = createLabelSprite("40x (10x × 4x)", {
      bg: "rgba(30, 27, 75, 0.92)",
      scale: 0.34,
    });
    statusSprite.position.set(0, 3.32, 0);
    scene.add(statusSprite);

    let animTurretY = 0;

    return {
      update(dt, elapsed) {
        const {
          lampOn: lamp,
          slideClamped: clamped,
          objPower: oPwr,
          coarseKnob: coarse,
          fineKnob: fine,
          slideCracked: cracked,
          isSharp: sharp,
          totalMag: magVal,
        } = liveRef.current;

        lampBulbMat.color.set(lamp ? "#fef08a" : "#334155");
        powerLedMat.color.set(lamp ? "#22c55e" : "#475569");
        condenserLight.intensity = lamp ? 2.2 : 0;
        lightCone.visible = lamp;
        clipL.visible = clamped;
        clipR.visible = clamped;

        const targetObj =
          OBJECTIVES.find((o) => o.power === oPwr) || OBJECTIVES[0];
        const targetRotY = -targetObj.angle;
        animTurretY += (targetRotY - animTurretY) * Math.min(1, dt * 8);
        turret.rotation.y = animTurretY;

        // Nâng hạ bàn kính (coarse càng nhỏ -> bàn kính nâng càng sát vật kính!)
        const stageY = 0.72 + ((90 - coarse) / 85) * 0.58 - fine * 0.004;
        stageGroup.position.y = stageY;
        coarseGroup.rotation.x = coarse * 0.12;
        fineMesh.rotation.x = fine * 0.3;

        if (cracked) {
          slideMat.color.set(Math.sin(elapsed * 20) > 0 ? "#ef4444" : "#fca5a5");
        } else {
          slideMat.color.set("#e0f2fe");
        }

        updateLabelSprite(
          statusSprite,
          cracked
            ? "⚠ VỠ LAMEN! Hạ bàn kính ngay!"
            : !lamp
              ? `Độ phóng đại ${magVal}x • Đang tắt đèn`
              : `${magVal}x • ${sharp ? "Ảnh sắc nét ✓" : "Chưa rõ nét"}`,
          {
            bg: cracked
              ? "rgba(190, 18, 60, 0.95)"
              : sharp
                ? "rgba(21, 128, 61, 0.94)"
                : "rgba(30, 41, 59, 0.9)",
          }
        );
      },
    };
  }, []);

  const handleReset = () => {
    setMagnifierPower(5);
    setDistanceCm(10);
    setLampOn(true);
    setSlideClamped(true);
    setObjPower(4);
    setCoarseKnob(55);
    setFineKnob(0);
  };

  const handleRecord = () => {
    if (activityId === "su-dung-kinh-lup") {
      setRecords((prev) => [
        {
          id: Date.now(),
          device: `Kính lúp cầm tay ${magnifierPower}x`,
          mag: `${magnifierPower}x`,
          setting: `Khoảng cách kính – lá = ${distanceCm} cm`,
          quality:
            lensBlurPx <= 0.9 ? "Ảnh rõ nét" : `Ảnh mờ (blur ${lensBlurPx}px)`,
        },
        ...prev,
      ]);
    } else {
      setRecords((prev) => [
        {
          id: Date.now(),
          device: `Kính hiển vi (Thị kính 10x × Vật kính ${objPower}x)`,
          mag: `${totalMag}x`,
          setting: `Ốc sơ cấp ${coarseKnob}, vi cấp ${fineKnob}`,
          quality: slideCracked
            ? "LỖI: Chạm vỡ lamen!"
            : !lampOn
              ? "Tối (chưa bật đèn)"
              : isSharp
                ? "Ảnh sắc nét"
                : "Chưa đúng tiêu cự",
        },
        ...prev,
      ]);
    }
  };

  return (
    <SimulationShell
      title={experiment.title}
      subtitle="Phòng thí nghiệm Sinh học 3D: xoay 360° quan sát thao tác kính lúp cầm tay và vận hành kính hiển vi quang học kèm thị trường ngắm."
      badge="KHTN 6 • Quang cụ 3D"
      activities={experiment.activities}
      activeActivityId={activityId}
      onActivityChange={setActivityId}
      onRecord={handleRecord}
      onReset={handleReset}
      safetyNote={experiment.safetyNote}
      controls={
        activityId === "su-dung-kinh-lup" ? (
          <>
            <div>
              <label className="block text-xs font-bold text-text-primary">
                Chọn kính lúp cầm tay
              </label>
              <div className="mt-1.5 grid grid-cols-2 gap-2">
                {LENS_POWERS.map((lp) => (
                  <button
                    key={lp.power}
                    type="button"
                    onClick={() => setMagnifierPower(lp.power)}
                    className={`cursor-pointer rounded-xl border py-2 text-xs font-bold ${
                      magnifierPower === lp.power
                        ? "border-primary bg-primary text-white"
                        : "border-border bg-background text-text-secondary"
                    }`}
                  >
                    Kính lúp {lp.power}x
                  </button>
                ))}
              </div>
            </div>

            <ParamSlider
              label="Khoảng cách từ kính lúp tới gân lá"
              symbol="d"
              value={distanceCm}
              min={2}
              max={20}
              step={0.5}
              unit="cm"
              onChange={setDistanceCm}
              hint="Đặt kính gần mẫu vật rồi từ từ đưa kính ra xa cho tới khi nhìn thấy hệ gân lá rõ nét nhất."
            />
          </>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setLampOn((v) => !v)}
                className={`cursor-pointer rounded-xl border px-3 py-2 text-xs font-bold ${
                  lampOn
                    ? "border-amber-400 bg-amber-50 text-amber-900"
                    : "border-border bg-background text-text-muted"
                }`}
              >
                {lampOn ? "💡 Đèn: Đang bật" : "💡 Đèn: Đang tắt"}
              </button>

              <button
                type="button"
                onClick={() => setSlideClamped((v) => !v)}
                className={`cursor-pointer rounded-xl border px-3 py-2 text-xs font-bold ${
                  slideClamped
                    ? "border-primary bg-secondary-light text-primary-dark"
                    : "border-rose-300 bg-rose-50 text-rose-800"
                }`}
              >
                {slideClamped ? "✓ Đã kẹp tiêu bản" : "Chưa kẹp tiêu bản"}
              </button>
            </div>

            <div>
              <label className="block text-xs font-bold text-text-primary">
                Xoay mâm chọn vật kính (luôn chọn 4x trước)
              </label>
              <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                {OBJECTIVES.map((o) => (
                  <button
                    key={o.power}
                    type="button"
                    onClick={() => setObjPower(o.power)}
                    className={`cursor-pointer rounded-xl border py-2 text-xs font-bold ${
                      objPower === o.power
                        ? "border-primary bg-primary text-white"
                        : "border-border bg-background text-text-secondary"
                    }`}
                  >
                    {o.power}x
                  </button>
                ))}
              </div>
            </div>

            <ParamSlider
              label="Ốc sơ cấp (nâng/hạ bàn kính)"
              value={coarseKnob}
              min={5}
              max={90}
              step={1}
              onChange={setCoarseKnob}
              hint="Không vặn quá thấp (< 15) khi đang dùng vật kính dài 40x!"
            />

            <ParamSlider
              label="Ốc vi cấp (tinh chỉnh sắc nét)"
              value={fineKnob}
              min={-10}
              max={10}
              step={1}
              onChange={setFineKnob}
            />
          </>
        )
      }
      metrics={
        activityId === "su-dung-kinh-lup" ? (
          <MetricGrid columns={3}>
            <MetricCard
              label="Độ phóng đại kính lúp"
              value={`${magnifierPower}x`}
              subtext="Quan sát hình thái bề mặt"
              tone="sky"
            />
            <MetricCard
              label="Khoảng cách kính – mẫu"
              symbol="d"
              value={distanceCm.toFixed(1)}
              unit="cm"
              tone="orange"
            />
            <MetricCard
              label="Độ nét hình ảnh"
              value={isSharp ? "Rõ nét ✓" : "Đang mờ"}
              tone={isSharp ? "primary" : "rose"}
            />
          </MetricGrid>
        ) : (
          <MetricGrid columns={3}>
            <MetricCard
              label="Độ phóng đại toàn phần"
              value={`${totalMag}x`}
              subtext={`Thị kính ${eyepiecePower}x × Vật kính ${objPower}x`}
              tone="violet"
            />
            <MetricCard
              label="Vật kính đang dùng"
              value={`${objPower}x`}
              subtext={objMeta.label}
              tone="sky"
            />
            <MetricCard
              label="Trạng thái ảnh qua thị kính"
              value={
                slideCracked
                  ? "Vỡ lamen!"
                  : !lampOn
                    ? "Tối (chưa bật đèn)"
                    : isSharp
                      ? "Sắc nét ✓"
                      : "Chưa đúng tiêu cự"
              }
              tone={slideCracked || !lampOn ? "rose" : isSharp ? "primary" : "orange"}
            />
          </MetricGrid>
        )
      }
      bottomPanel={
        <MeasurementTable
          columns={[
            { key: "device", label: "Quang cụ" },
            { key: "mag", label: "Phóng đại", align: "center" },
            { key: "setting", label: "Thông số điều chỉnh" },
            { key: "quality", label: "Chất lượng ảnh" },
          ]}
          rows={records}
          onRemoveRow={(id) =>
            setRecords((prev) => prev.filter((r) => r.id !== id))
          }
          onClear={() => setRecords([])}
        />
      }
    >
      <div className="space-y-3">
        {activityId === "su-dung-kinh-hien-vi" && slideCracked && (
          <SafetyBanner
            variant="danger"
            title="Cảnh báo thao tác sai: Vật kính 40x đã chạm vỡ lamen!"
            message="Vật kính 40x rất dài. Khi hạ bàn kính/vật kính luôn phải quan sát từ bên ngoài và chỉ tinh chỉnh bằng ốc vi cấp khi đã lấy nét ở vật kính nhỏ."
          />
        )}

        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="md:col-span-8">
            <ThreeStage
              sceneKey={activityId}
              height={335}
              cameraPosition={
                activityId === "su-dung-kinh-lup"
                  ? [0.7, 2.3, 3.15]
                  : [2.45, 2.25, 3.05]
              }
              cameraTarget={
                activityId === "su-dung-kinh-lup"
                  ? [0.15, 0.65, 0]
                  : [0, 1.4, 0.1]
              }
              onSetup={setupThreeScene}
            />
          </div>

          {/* Ô thị trường ngắm trực tiếp (Hybrid 3D thiết bị + 2D thị trường quang học) */}
          <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-900 p-3 text-center md:col-span-4">
            <p className="mb-2 text-[11px] font-bold uppercase tracking-wide text-slate-300">
              {activityId === "su-dung-kinh-lup"
                ? "Ảnh qua mặt kính lúp"
                : "Ảnh nhìn qua thị kính 10x"}
            </p>
            <div className="relative flex h-44 w-44 items-center justify-center overflow-hidden rounded-full border-4 border-slate-700 bg-white shadow-inner">
              {activityId === "su-dung-kinh-hien-vi" && !lampOn ? (
                <div className="flex h-full w-full items-center justify-center bg-slate-950">
                  <span className="text-xs font-bold text-slate-400">
                    Tối (Hãy bật đèn)
                  </span>
                </div>
              ) : activityId === "su-dung-kinh-hien-vi" && slideCracked ? (
                <div className="flex h-full w-full items-center justify-center bg-rose-50">
                  <span className="px-3 text-xs font-extrabold text-rose-600">
                    💥 Nứt vỡ lamen!
                  </span>
                </div>
              ) : (
                <div
                  role="img"
                  aria-label={
                    activityId === "su-dung-kinh-lup"
                      ? "Ảnh macro gân lá cây qua kính lúp"
                      : "Ảnh tiêu bản biểu bì vảy hành tây nhuộm iodine qua kính hiển vi"
                  }
                  className="h-full w-full bg-center bg-no-repeat transition-all duration-150"
                  style={{
                    backgroundImage:
                      activityId === "su-dung-kinh-lup"
                        ? "url('/images/simulations/leaf-macro.jpg')"
                        : "url('/images/simulations/onion-epidermis-microscope.jpg')",
                    backgroundSize:
                      activityId === "su-dung-kinh-lup" ? "contain" : "cover",
                    filter: `blur(${
                      activityId === "su-dung-kinh-lup"
                        ? lensBlurPx
                        : microscopeBlurPx
                    }px)`,
                    transform: `scale(${
                      activityId === "su-dung-kinh-lup"
                        ? magnifierPower === 10
                          ? 1.95
                          : 1.25
                        : objPower === 40
                          ? 2.25
                          : objPower === 10
                            ? 1.45
                            : 1.0
                    })`,
                  }}
                />
              )}
              {/* Viền quang học tối nhẹ quanh thị trường */}
              <div className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_26px_rgba(15,23,42,0.5)]" />
            </div>
            <p className="mt-2 text-[11px] font-semibold text-emerald-400">
              {isSharp
                ? "✓ Đúng tiêu cự — Ảnh sắc nét"
                : "Chỉnh khoảng cách / ốc lấy nét"}
            </p>
          </div>
        </div>
      </div>
    </SimulationShell>
  );
}
