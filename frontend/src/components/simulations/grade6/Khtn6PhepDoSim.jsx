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
  ParamSlider,
  SafetyBanner,
  SimulationShell,
  ThreeStage,
  createBeakerScaleTexture,
  createLabelSprite,
  updateLabelSprite,
} from "@/components/simulations/common";

const LENGTH_SAMPLES = [
  { id: "pencil", name: "Bút chì gỗ", trueCm: 14.5, color: "#f59e0b" },
  { id: "magnet", name: "Thanh nam châm", trueCm: 8.2, color: "#0284c7" },
  { id: "battery", name: "Pin tiểu AA", trueCm: 5.0, color: "#16a34a" },
  { id: "leaf", name: "Chiếc lá bàng", trueCm: 11.8, color: "#15803d" },
];

const EYE_ANGLES = [
  { id: "left", label: "Nhìn xiên từ trái", errorCm: -0.3 },
  { id: "straight", label: "Nhìn vuông góc (Chuẩn)", errorCm: 0 },
  { id: "right", label: "Nhìn xiên từ phải", errorCm: 0.3 },
];

const MASS_SAMPLES = [
  { id: "w100", name: "Quả cân chuẩn 100 g", massG: 100.0, color: "#64748b" },
  { id: "apple", name: "Quả táo tươi", massG: 135.5, color: "#dc2626" },
  { id: "salt", name: "Túi muối ăn", massG: 62.0, color: "#0ea5e9" },
  { id: "rock", name: "Viên đá cuội", massG: 184.0, color: "#78716c" },
];

const WATER_SAMPLES = [
  { id: "ice", name: "Nước đá đang tan", tempC: 0, color: "#bae6fd" },
  { id: "cool", name: "Nước mát phòng học", tempC: 24, color: "#7dd3fc" },
  { id: "warm", name: "Nước ấm", tempC: 38, color: "#fde68a" },
  { id: "hot", name: "Nước đun nóng", tempC: 76, color: "#fca5a5" },
];

function createHorizontalRulerTexture(THREE) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 192;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#fef9c3";
  ctx.fillRect(0, 0, 1024, 192);
  ctx.strokeStyle = "#ca8a04";
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, 1016, 184);

  // 0..20 cm trải từ x=40 đến x=984 (1 cm = 47.2 px)
  for (let mm = 0; mm <= 200; mm += 1) {
    const x = 40 + (mm / 200) * 944;
    const isCm = mm % 10 === 0;
    const isHalf = mm % 5 === 0;
    const h = isCm ? 72 : isHalf ? 48 : 28;
    ctx.strokeStyle = "#713f12";
    ctx.lineWidth = isCm ? 4 : 2;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();

    if (isCm && mm % 20 === 0) {
      ctx.fillStyle = "#713f12";
      ctx.font = "bold 34px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`${mm / 10}`, x, 118);
    }
  }
  ctx.fillStyle = "#854d0e";
  ctx.font = "bold 26px system-ui, sans-serif";
  ctx.textAlign = "right";
  ctx.fillText("cm (ĐCNN: 1 mm)", 980, 165);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createLcdTexture(THREE) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 160;
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return { canvas, tex };
}

function drawLcd(canvas, tex, text, subText, accent = "#22c55e") {
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#0f172a";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = "#334155";
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, canvas.width - 8, canvas.height - 8);

  ctx.fillStyle = accent;
  ctx.font = "bold 66px monospace";
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  ctx.fillText(text, canvas.width - 28, 72);

  ctx.fillStyle = "#94a3b8";
  ctx.font = "bold 24px system-ui, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(subText, 24, 132);

  tex.needsUpdate = true;
}

export default function Khtn6PhepDoSim({ experiment }) {
  const [activityId, setActivityId] = useState("do-chieu-dai");
  const [records, setRecords] = useState([]);

  // Tab 1: Chiều dài
  const [lengthSampleId, setLengthSampleId] = useState("pencil");
  const [rulerOffsetCm, setRulerOffsetCm] = useState(0);
  const [eyeMode, setEyeMode] = useState("straight");

  // Tab 2: Khối lượng
  const [massSampleId, setMassSampleId] = useState("apple");
  const [isTared, setIsTared] = useState(false);
  const [onScale, setOnScale] = useState(true);
  const [massUnit, setMassUnit] = useState("g");
  const trayTareG = 15.0;

  // Tab 3: Thời gian
  const [slopeDeg, setSlopeDeg] = useState(20);
  const [swRunning, setSwRunning] = useState(false);
  const [swElapsed, setSwElapsed] = useState(0);
  const [ballFinishedAt, setBallFinishedAt] = useState(null);
  const rafRef = useRef(null);
  const startTsRef = useRef(0);

  // Tab 4: Nhiệt độ
  const [waterId, setWaterId] = useState("warm");
  const [thermometerType, setThermometerType] = useState("lab");
  const [touchesBottom, setTouchesBottom] = useState(false);

  const lengthSample =
    LENGTH_SAMPLES.find((s) => s.id === lengthSampleId) || LENGTH_SAMPLES[0];
  const eyeInfo = EYE_ANGLES.find((e) => e.id === eyeMode) || EYE_ANGLES[1];
  const readLengthCm = Number(
    (lengthSample.trueCm - rulerOffsetCm + eyeInfo.errorCm).toFixed(1)
  );

  const massSample =
    MASS_SAMPLES.find((s) => s.id === massSampleId) || MASS_SAMPLES[0];
  const rawScaleG =
    (isTared ? 0 : trayTareG) + (onScale ? massSample.massG : 0);
  const displayedMass =
    massUnit === "kg" ? (rawScaleG / 1000).toFixed(4) : rawScaleG.toFixed(1);

  const expectedRollTime = Number((3.6 / Math.sqrt(slopeDeg / 10)).toFixed(2));
  const ballProgress = Math.min(1, swElapsed / expectedRollTime);

  useEffect(() => {
    if (!swRunning) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      return undefined;
    }
    startTsRef.current = performance.now() - swElapsed * 1000;
    const tick = (now) => {
      const sec = (now - startTsRef.current) / 1000;
      setSwElapsed(sec);
      if (sec >= expectedRollTime) {
        setBallFinishedAt((prev) => (prev === null ? expectedRollTime : prev));
      }
      if (sec < 12) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setSwRunning(false);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [swRunning, expectedRollTime, swElapsed]);

  const waterSample =
    WATER_SAMPLES.find((w) => w.id === waterId) || WATER_SAMPLES[2];
  const isMedicalOverheat =
    thermometerType === "medical" && waterSample.tempC > 42;
  const isMedicalUnderRange =
    thermometerType === "medical" && waterSample.tempC < 35;

  const bottomHeatBias = touchesBottom && waterSample.tempC > 30 ? 3 : 0;
  const measuredTempC = isMedicalOverheat
    ? null
    : isMedicalUnderRange
      ? 35.0
      : waterSample.tempC + bottomHeatBias;

  const liveSnapshot = {
    activityId,
    lengthSample,
    rulerOffsetCm,
    eyeMode,
    readLengthCm,
    massSample,
    isTared,
    onScale,
    displayedMass,
    massUnit,
    slopeDeg,
    swElapsed,
    ballProgress,
    waterSample,
    thermometerType,
    touchesBottom,
    isMedicalOverheat,
    measuredTempC,
  };
  const liveRef = useRef(liveSnapshot);
  useLayoutEffect(() => {
    liveRef.current = liveSnapshot;
  });

  const setupThreeScene = useCallback(({ THREE, scene, sceneKey }) => {
    const mode = sceneKey || liveRef.current.activityId || "do-chieu-dai";

    // ===== 1. ĐO CHIỀU DÀI 3D =====
    if (mode === "do-chieu-dai") {
      // 1 cm = 0.2 đơn vị 3D (20 cm = 4.0 đơn vị, vạch 0 tại x = -2.0)
      const cmToW = 0.2;
      const rulerTex = createHorizontalRulerTexture(THREE);
      const rulerBody = new THREE.Mesh(
        new THREE.BoxGeometry(4.32, 0.08, 0.72),
        [
          new THREE.MeshStandardMaterial({ color: "#fde047", roughness: 0.5 }),
          new THREE.MeshStandardMaterial({ color: "#fde047", roughness: 0.5 }),
          new THREE.MeshStandardMaterial({ map: rulerTex, roughness: 0.4 }),
          new THREE.MeshStandardMaterial({ color: "#fef08a", roughness: 0.5 }),
          new THREE.MeshStandardMaterial({ color: "#fde047", roughness: 0.5 }),
          new THREE.MeshStandardMaterial({ color: "#fde047", roughness: 0.5 }),
        ]
      );
      rulerBody.position.set(0, 0.04, 0.35);
      rulerBody.castShadow = true;
      rulerBody.receiveShadow = true;
      scene.add(rulerBody);

      // 4 Vật mẫu 3D thực tế đặt song song mép thước (đầu trái tại x = -2.0, chuẩn hóa chiều dài = 1 đơn vị theo trục X từ 0..1)
      const objGroup = new THREE.Group();
      scene.add(objGroup);

      // 1) Bút chì gỗ 6 cạnh có tẩy hồng, khâu nhôm, đầu gỗ gọt và ngòi chì đen
      const pencilUnit = new THREE.Group();
      const eraser = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.11, 0.08, 18),
        new THREE.MeshStandardMaterial({ color: "#f472b6", roughness: 0.7 })
      );
      eraser.rotation.z = Math.PI / 2;
      eraser.position.x = 0.04;
      const ferrule = new THREE.Mesh(
        new THREE.CylinderGeometry(0.114, 0.114, 0.06, 18),
        new THREE.MeshStandardMaterial({ color: "#cbd5e1", metalness: 0.9, roughness: 0.18 })
      );
      ferrule.rotation.z = Math.PI / 2;
      ferrule.position.x = 0.11;
      const shaft = new THREE.Mesh(
        new THREE.CylinderGeometry(0.112, 0.112, 0.72, 6),
        new THREE.MeshStandardMaterial({ color: "#f59e0b", roughness: 0.35 })
      );
      shaft.rotation.z = Math.PI / 2;
      shaft.position.x = 0.5;
      const woodCone = new THREE.Mesh(
        new THREE.ConeGeometry(0.112, 0.1, 18),
        new THREE.MeshStandardMaterial({ color: "#fde68a", roughness: 0.6 })
      );
      woodCone.rotation.z = -Math.PI / 2;
      woodCone.position.x = 0.91;
      const graphite = new THREE.Mesh(
        new THREE.ConeGeometry(0.042, 0.045, 14),
        new THREE.MeshStandardMaterial({ color: "#1e293b", roughness: 0.3 })
      );
      graphite.rotation.z = -Math.PI / 2;
      graphite.position.x = 0.978;
      pencilUnit.add(eraser, ferrule, shaft, woodCone, graphite);
      objGroup.add(pencilUnit);

      // 2) Thanh nam châm sơn 2 cực Đỏ (N) – Xanh (S)
      const magnetUnit = new THREE.Group();
      const magS = new THREE.Mesh(
        new THREE.BoxGeometry(0.5, 0.22, 0.34),
        new THREE.MeshStandardMaterial({ color: "#2563eb", roughness: 0.32, metalness: 0.25 })
      );
      magS.position.x = 0.25;
      const magN = new THREE.Mesh(
        new THREE.BoxGeometry(0.5, 0.22, 0.34),
        new THREE.MeshStandardMaterial({ color: "#dc2626", roughness: 0.32, metalness: 0.25 })
      );
      magN.position.x = 0.75;
      magnetUnit.add(magS, magN);
      objGroup.add(magnetUnit);

      // 3) Pin tiểu AA vỏ kim loại bóng + đầu cực dương nhô ra
      const batteryUnit = new THREE.Group();
      const batBody = new THREE.Mesh(
        new THREE.CylinderGeometry(0.145, 0.145, 0.84, 24),
        new THREE.MeshPhysicalMaterial({ color: "#16a34a", metalness: 0.45, roughness: 0.2, clearcoat: 0.9 })
      );
      batBody.rotation.z = Math.PI / 2;
      batBody.position.x = 0.43;
      const batGoldBand = new THREE.Mesh(
        new THREE.CylinderGeometry(0.147, 0.147, 0.12, 24),
        new THREE.MeshStandardMaterial({ color: "#eab308", metalness: 0.8, roughness: 0.2 })
      );
      batGoldBand.rotation.z = Math.PI / 2;
      batGoldBand.position.x = 0.88;
      const batPip = new THREE.Mesh(
        new THREE.CylinderGeometry(0.06, 0.06, 0.06, 18),
        new THREE.MeshStandardMaterial({ color: "#e2e8f0", metalness: 0.92, roughness: 0.15 })
      );
      batPip.rotation.z = Math.PI / 2;
      batPip.position.x = 0.97;
      batteryUnit.add(batBody, batGoldBand, batPip);
      objGroup.add(batteryUnit);

      // 4) Chiếc lá cây thật tách nền từ ảnh macro (/images/simulations/leaf-macro.jpg)
      const leafUnit = new THREE.Group();
      const leafTexCanvas = document.createElement("canvas");
      leafTexCanvas.width = 256;
      leafTexCanvas.height = 512;
      const leafTex = new THREE.CanvasTexture(leafTexCanvas);
      leafTex.colorSpace = THREE.SRGBColorSpace;
      if (typeof window !== "undefined") {
        const img = new window.Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
          const lCtx = leafTexCanvas.getContext("2d");
          lCtx.drawImage(img, 0, 0, 256, 512);
          const id = lCtx.getImageData(0, 0, 256, 512);
          const px = id.data;
          for (let i = 0; i < px.length; i += 4) {
            if (Math.min(px[i], px[i + 1], px[i + 2]) > 236 && px[i + 1] - Math.max(px[i], px[i + 2]) < 12) {
              px[i + 3] = 0;
            }
          }
          lCtx.putImageData(id, 0, 0);
          leafTex.needsUpdate = true;
        };
        img.src = "/images/simulations/leaf-macro.jpg";
      }
      const leafPlane = new THREE.Mesh(
        new THREE.PlaneGeometry(0.68, 1.0, 12, 12),
        new THREE.MeshStandardMaterial({
          map: leafTex,
          transparent: true,
          alphaTest: 0.14,
          roughness: 0.45,
          side: THREE.DoubleSide,
        })
      );
      leafPlane.rotation.x = -Math.PI / 2;
      leafPlane.rotation.z = -Math.PI / 2;
      leafPlane.position.set(0.5, -0.04, 0);
      leafUnit.add(leafPlane);
      objGroup.add(leafUnit);

      // Tia ngắm từ mắt xuống đầu phải vật (hiển thị sai số thị sai 3D)
      const eyeSphere = new THREE.Mesh(
        new THREE.SphereGeometry(0.12, 16, 16),
        new THREE.MeshStandardMaterial({ color: "#0284c7", roughness: 0.25 })
      );
      scene.add(eyeSphere);

      const sightLineMat = new THREE.LineBasicMaterial({ color: "#16a34a" });
      const sightLine = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(0, 1.5, 0),
          new THREE.Vector3(0, 0.1, 0),
        ]),
        sightLineMat
      );
      scene.add(sightLine);

      const readSprite = createLabelSprite("14.5 cm", {
        bg: "rgba(22, 101, 52, 0.92)",
        scale: 0.36,
      });
      scene.add(readSprite);

      return {
        update() {
          const {
            lengthSample: sample,
            rulerOffsetCm: offsetCm,
            eyeMode: eye,
            readLengthCm: readCm,
          } = liveRef.current;

          rulerBody.position.x = offsetCm * cmToW;

          const lenW = sample.trueCm * cmToW;
          objGroup.position.set(-2.0, 0.16, -0.25);
          objGroup.scale.set(lenW, 1, 1);

          pencilUnit.visible = sample.id === "pencil";
          magnetUnit.visible = sample.id === "magnet";
          batteryUnit.visible = sample.id === "battery";
          leafUnit.visible = sample.id === "leaf";

          const rightTipX = -2.0 + lenW;
          const eyeShiftX = eye === "left" ? -0.65 : eye === "right" ? 0.65 : 0;
          const readX = -2.0 + (readCm + offsetCm) * cmToW;
          eyeSphere.position.set(rightTipX + eyeShiftX, 1.48, -0.05);

          const pts = [
            new THREE.Vector3(rightTipX + eyeShiftX, 1.48, -0.05),
            new THREE.Vector3(readX, 0.09, 0.02),
          ];
          sightLine.geometry.dispose();
          sightLine.geometry = new THREE.BufferGeometry().setFromPoints(pts);

          const isPerfect = offsetCm === 0 && eye === "straight";
          sightLineMat.color.set(isPerfect ? "#16a34a" : "#ea580c");

          readSprite.position.set(rightTipX + eyeShiftX * 0.5, 1.85, 0);
          updateLabelSprite(readSprite, `Đọc: ${readCm.toFixed(1)} cm`, {
            bg: isPerfect
              ? "rgba(21, 128, 61, 0.92)"
              : "rgba(194, 65, 12, 0.92)",
          });
        },
      };
    }

    // ===== 2. ĐO KHỐI LƯỢNG 3D (CÂN ĐIỆN TỬ) =====
    if (mode === "do-khoi-luong") {
      // Thân cân điện tử 3D
      const body = new THREE.Mesh(
        new THREE.BoxGeometry(2.3, 0.42, 2.0),
        new THREE.MeshStandardMaterial({
          color: "#e2e8f0",
          roughness: 0.35,
          metalness: 0.15,
        })
      );
      body.position.set(0, 0.21, 0);
      body.castShadow = true;
      body.receiveShadow = true;
      scene.add(body);

      // Màn hình LCD nghiêng phía trước cân
      const { canvas: lcdCanvas, tex: lcdTex } = createLcdTexture(THREE);
      const lcdScreen = new THREE.Mesh(
        new THREE.PlaneGeometry(1.5, 0.44),
        new THREE.MeshBasicMaterial({ map: lcdTex })
      );
      lcdScreen.position.set(0, 0.24, 1.015);
      scene.add(lcdScreen);

      // Đĩa cân inox
      const pan = new THREE.Mesh(
        new THREE.CylinderGeometry(0.86, 0.82, 0.08, 36),
        new THREE.MeshStandardMaterial({
          color: "#cbd5e1",
          metalness: 0.85,
          roughness: 0.18,
        })
      );
      pan.position.set(0, 0.48, -0.05);
      pan.castShadow = true;
      pan.receiveShadow = true;
      scene.add(pan);

      // Khay đựng bì (15 g)
      const tray = new THREE.Mesh(
        new THREE.CylinderGeometry(0.68, 0.58, 0.16, 32, 1, true),
        new THREE.MeshPhysicalMaterial({
          color: "#bae6fd",
          transparent: true,
          opacity: 0.65,
          side: THREE.DoubleSide,
          roughness: 0.15,
        })
      );
      tray.position.set(0, 0.6, -0.05);
      scene.add(tray);

      // 4 Vật mẫu thực tế đặt trên đĩa cân điện tử
      const sampleGroup = new THREE.Group();
      scene.add(sampleGroup);

      // 1) Quả táo tươi 3D bóng (LatheGeometry lõm 2 đầu + cuống gỗ + lá xanh)
      const appleGroup = new THREE.Group();
      const applePts = [];
      for (let i = 0; i <= 20; i += 1) {
        const t = (i / 20) * Math.PI;
        const r = Math.sin(t) * (0.36 + 0.08 * Math.sin(t * 0.85));
        const y = -Math.cos(t) * 0.31 - (i > 16 ? 0.04 : 0);
        applePts.push(new THREE.Vector2(Math.max(0.001, r), y));
      }
      const appleBody = new THREE.Mesh(
        new THREE.LatheGeometry(applePts, 32),
        new THREE.MeshPhysicalMaterial({ color: "#dc2626", roughness: 0.18, clearcoat: 0.9, clearcoatRoughness: 0.1 })
      );
      appleBody.castShadow = true;
      const appleStem = new THREE.Mesh(
        new THREE.CylinderGeometry(0.022, 0.03, 0.18, 10),
        new THREE.MeshStandardMaterial({ color: "#78350f", roughness: 0.8 })
      );
      appleStem.position.set(0.02, 0.3, 0);
      appleStem.rotation.z = -0.25;
      const appleLeaf = new THREE.Mesh(
        new THREE.SphereGeometry(0.09, 12, 10),
        new THREE.MeshStandardMaterial({ color: "#16a34a", roughness: 0.45 })
      );
      appleLeaf.scale.set(1.4, 0.25, 0.7);
      appleLeaf.position.set(0.12, 0.33, 0);
      appleLeaf.rotation.z = 0.35;
      appleGroup.add(appleBody, appleStem, appleLeaf);
      sampleGroup.add(appleGroup);

      // 2) Quả cân chuẩn 100 g bằng đồng/thép tiện có núm cầm
      const weightPts = [
        new THREE.Vector2(0, -0.32),
        new THREE.Vector2(0.28, -0.32),
        new THREE.Vector2(0.28, 0.14),
        new THREE.Vector2(0.12, 0.18),
        new THREE.Vector2(0.12, 0.26),
        new THREE.Vector2(0.18, 0.32),
        new THREE.Vector2(0.18, 0.38),
        new THREE.Vector2(0, 0.4),
      ];
      const weightMesh = new THREE.Mesh(
        new THREE.LatheGeometry(weightPts, 32),
        new THREE.MeshStandardMaterial({ color: "#d97706", metalness: 0.88, roughness: 0.18 })
      );
      weightMesh.castShadow = true;
      sampleGroup.add(weightMesh);

      // 3) Túi muối ăn tinh thể trắng bọc túi nylon trong suốt
      const saltGroup = new THREE.Group();
      const saltCore = new THREE.Mesh(
        new THREE.SphereGeometry(0.32, 20, 16),
        new THREE.MeshStandardMaterial({ color: "#f8fafc", roughness: 0.75 })
      );
      saltCore.scale.set(1.2, 0.62, 0.95);
      const saltBag = new THREE.Mesh(
        new THREE.SphereGeometry(0.35, 20, 16),
        new THREE.MeshPhysicalMaterial({ color: "#bae6fd", transparent: true, opacity: 0.36, roughness: 0.08, clearcoat: 1.0 })
      );
      saltBag.scale.set(1.26, 0.68, 1.02);
      saltGroup.add(saltCore, saltBag);
      sampleGroup.add(saltGroup);

      // 4) Viên đá cuội tự nhiên góc cạnh bất đối xứng
      const rockGeo = new THREE.DodecahedronGeometry(0.38, 1);
      const rPos = rockGeo.attributes.position;
      for (let i = 0; i < rPos.count; i += 1) {
        const vx = rPos.getX(i);
        const vy = rPos.getY(i);
        const vz = rPos.getZ(i);
        const n = 1 + 0.12 * Math.sin(vx * 7 + vz * 5);
        rPos.setXYZ(i, vx * 1.15 * n, vy * 0.76 * n, vz * 0.95 * n);
      }
      rockGeo.computeVertexNormals();
      const rockMesh = new THREE.Mesh(
        rockGeo,
        new THREE.MeshStandardMaterial({ color: "#78716c", roughness: 0.88, metalness: 0.06 })
      );
      rockMesh.castShadow = true;
      sampleGroup.add(rockMesh);

      const sampleLabel = createLabelSprite("Quả táo tươi", {
        bg: "rgba(15, 23, 42, 0.86)",
        scale: 0.34,
      });
      scene.add(sampleLabel);

      let lastLcdKey = "";
      let animY = 0.9;

      return {
        update(dt) {
          const {
            massSample: s,
            isTared: tared,
            onScale: placed,
            displayedMass: valStr,
            massUnit: unit,
          } = liveRef.current;

          appleGroup.visible = s.id === "apple";
          weightMesh.visible = s.id === "w100";
          saltGroup.visible = s.id === "salt";
          rockMesh.visible = s.id === "rock";

          const targetY = placed ? 0.86 : 1.78;
          animY += (targetY - animY) * Math.min(1, dt * 10);
          sampleGroup.position.set(0, animY, -0.05);

          sampleLabel.position.set(0, animY + 0.52, -0.05);
          updateLabelSprite(
            sampleLabel,
            placed ? `${s.name} (${s.massG} g)` : `${s.name} (Đã nhấc ra)`
          );

          const lcdKey = `${valStr}|${unit}|${tared}`;
          if (lcdKey !== lastLcdKey) {
            lastLcdKey = lcdKey;
            drawLcd(
              lcdCanvas,
              lcdTex,
              `${valStr} ${unit}`,
              tared ? "TARE: 0.0 g (CHUẨN)" : "CHƯA TRỪ BÌ (+15 g)",
              tared ? "#4ade80" : "#fbbf24"
            );
          }
        },
      };
    }

    // ===== 3. ĐO THỜI GIAN 3D (MÁNG NGHIÊNG + BI THÉP + ĐỒNG HỒ BẤM GIÂY) =====
    if (mode === "do-thoi-gian") {
      const rampGroup = new THREE.Group();
      scene.add(rampGroup);

      const railMat = new THREE.MeshStandardMaterial({
        color: "#64748b",
        metalness: 0.7,
        roughness: 0.3,
      });
      const rampBed = new THREE.Mesh(
        new THREE.BoxGeometry(3.6, 0.1, 0.72),
        new THREE.MeshStandardMaterial({ color: "#cbd5e1", roughness: 0.35 })
      );
      rampBed.receiveShadow = true;
      rampGroup.add(rampBed);

      const railL = new THREE.Mesh(
        new THREE.BoxGeometry(3.6, 0.18, 0.06),
        railMat
      );
      railL.position.set(0, 0.09, -0.33);
      rampGroup.add(railL);

      const railR = new THREE.Mesh(
        new THREE.BoxGeometry(3.6, 0.18, 0.06),
        railMat
      );
      railR.position.set(0, 0.09, 0.33);
      rampGroup.add(railR);

      // Vạch xuất phát & vạch đích
      const finishFlag = new THREE.Mesh(
        new THREE.BoxGeometry(0.05, 0.45, 0.72),
        new THREE.MeshStandardMaterial({
          color: "#ef4444",
          transparent: true,
          opacity: 0.45,
        })
      );
      finishFlag.position.set(1.68, 0.25, 0);
      rampGroup.add(finishFlag);

      // Viên bi thép 3D lăn trên máng
      const ball = new THREE.Mesh(
        new THREE.SphereGeometry(0.18, 28, 28),
        new THREE.MeshStandardMaterial({
          color: "#f97316",
          metalness: 0.65,
          roughness: 0.22,
        })
      );
      ball.castShadow = true;
      rampGroup.add(ball);

      // Đồng hồ bấm giây kỹ thuật số 3D đặt cạnh máng
      const swSprite = createLabelSprite("⏱ 00.00 s", {
        bg: "rgba(15, 23, 42, 0.94)",
        color: "#4ade80",
        scale: 0.46,
      });
      swSprite.position.set(0, 2.25, 0);
      scene.add(swSprite);

      return {
        update() {
          const {
            slopeDeg: deg,
            swElapsed: elapsedSec,
            ballProgress: prog,
          } = liveRef.current;

          const rad = (deg * Math.PI) / 180;
          rampGroup.rotation.z = -rad;
          rampGroup.position.set(0, 0.15 + Math.sin(rad) * 1.8, 0);

          const localX = -1.62 + prog * 3.24;
          ball.position.set(localX, 0.23, 0);
          ball.rotation.z = -prog * Math.PI * 10;

          updateLabelSprite(swSprite, `⏱ ${elapsedSec.toFixed(2)} s`, {
            color: prog >= 1 ? "#fbbf24" : "#4ade80",
          });
        },
      };
    }

    // ===== 4. ĐO NHIỆT ĐỘ 3D (CỐC THỦY TINH BOROSILICATE CÓ VẠCH + NHIỆT KẾ RƯỢU / Y TẾ) =====
    const beakerPts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.72, 0.0),
      new THREE.Vector2(0.73, 0.04),
      new THREE.Vector2(0.76, 1.44),
      new THREE.Vector2(0.81, 1.49),
    ];
    const beakerGlass = new THREE.Mesh(
      new THREE.LatheGeometry(beakerPts, 44),
      new THREE.MeshPhysicalMaterial({
        color: "#f0f9ff",
        transparent: true,
        opacity: 0.34,
        roughness: 0.05,
        clearcoat: 1.0,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    beakerGlass.position.set(0, 0.02, 0);
    scene.add(beakerGlass);

    const beakerScale = new THREE.Mesh(
      new THREE.CylinderGeometry(0.765, 0.738, 1.15, 40, 1, true),
      new THREE.MeshBasicMaterial({
        map: createBeakerScaleTexture(THREE),
        transparent: true,
        opacity: 0.8,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
    );
    beakerScale.position.set(0, 0.72, 0);
    scene.add(beakerScale);

    const waterMat = new THREE.MeshPhysicalMaterial({
      color: "#fde68a",
      transparent: true,
      opacity: 0.62,
      roughness: 0.08,
      clearcoat: 0.9,
    });
    const waterCyl = new THREE.Mesh(
      new THREE.CylinderGeometry(0.71, 0.69, 1.02, 36),
      waterMat
    );
    waterCyl.position.set(0, 0.54, 0);
    scene.add(waterCyl);

    // Nhiệt kế 3D cắm thẳng đứng trong cốc (thân thủy tinh + vạch chia trắng phía sau)
    const thermoGroup = new THREE.Group();
    const thermoStem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.058, 0.058, 2.28, 22),
      new THREE.MeshPhysicalMaterial({
        color: "#f8fafc",
        transparent: true,
        opacity: 0.5,
        roughness: 0.06,
        clearcoat: 1.0,
      })
    );
    thermoStem.position.y = 1.22;
    thermoGroup.add(thermoStem);

    const thermoBack = new THREE.Mesh(
      new THREE.BoxGeometry(0.065, 1.9, 0.012),
      new THREE.MeshStandardMaterial({ color: "#f8fafc", roughness: 0.4 })
    );
    thermoBack.position.set(0, 1.28, -0.028);
    thermoGroup.add(thermoBack);

    const bulbMat = new THREE.MeshStandardMaterial({
      color: "#dc2626",
      roughness: 0.2,
    });
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 20, 20), bulbMat);
    bulb.position.y = 0.08;
    thermoGroup.add(bulb);

    // Chỗ thắt đặc trưng của nhiệt kế y tế
    const constriction = new THREE.Mesh(
      new THREE.TorusGeometry(0.055, 0.018, 10, 20),
      new THREE.MeshStandardMaterial({ color: "#f59e0b", metalness: 0.6 })
    );
    constriction.rotation.x = Math.PI / 2;
    constriction.position.y = 0.25;
    thermoGroup.add(constriction);

    const redColMat = new THREE.MeshBasicMaterial({ color: "#dc2626" });
    const redCol = new THREE.Mesh(
      new THREE.CylinderGeometry(0.025, 0.025, 1, 14),
      redColMat
    );
    thermoGroup.add(redCol);
    scene.add(thermoGroup);

    const tempSprite = createLabelSprite("38.0 °C", {
      bg: "rgba(3, 105, 161, 0.92)",
      scale: 0.38,
    });
    tempSprite.position.set(0, 2.75, 0);
    scene.add(tempSprite);

    return {
      update(_, elapsed) {
        const {
          waterSample: w,
          thermometerType: tType,
          touchesBottom: bottom,
          isMedicalOverheat: broken,
          measuredTempC: tVal,
        } = liveRef.current;

        waterMat.color.set(w.color);
        thermoGroup.position.set(0, bottom ? 0.04 : 0.34, 0);
        constriction.visible = tType === "medical";

        if (broken) {
          const flash = Math.sin(elapsed * 18) > 0;
          bulbMat.color.set(flash ? "#ef4444" : "#991b1b");
          redCol.scale.set(1, 1.9, 1);
          redCol.position.y = 0.16 + 0.95;
          updateLabelSprite(tempSprite, "⚠ VỠ BẦU (> 42 °C)!", {
            bg: "rgba(190, 18, 60, 0.95)",
          });
        } else {
          bulbMat.color.set(tType === "medical" ? "#64748b" : "#dc2626");
          redColMat.color.set(tType === "medical" ? "#475569" : "#dc2626");
          const norm =
            tType === "medical"
              ? Math.max(0.08, Math.min(1, ((tVal ?? 35) - 35) / 7))
              : Math.max(0.08, Math.min(1, ((tVal ?? 0) + 10) / 120));
          const colH = 0.25 + norm * 1.65;
          redCol.scale.set(1, colH, 1);
          redCol.position.y = 0.14 + colH / 2;
          updateLabelSprite(
            tempSprite,
            `${(tVal ?? 35).toFixed(1)} °C (${tType === "lab" ? "PTN" : "Y tế"})`,
            {
              bg: bottom
                ? "rgba(194, 65, 12, 0.92)"
                : "rgba(3, 105, 161, 0.92)",
            }
          );
        }
      },
    };
  }, []);

  const handleReset = () => {
    setRulerOffsetCm(0);
    setEyeMode("straight");
    setIsTared(true);
    setOnScale(true);
    setSwRunning(false);
    setSwElapsed(0);
    setBallFinishedAt(null);
    setThermometerType("lab");
    setTouchesBottom(false);
  };

  const handleRecord = () => {
    let row = null;
    if (activityId === "do-chieu-dai") {
      row = {
        id: Date.now(),
        type: "Chiều dài",
        target: lengthSample.name,
        tool: "Thước mm (ĐCNN 0,1 cm)",
        result: `${readLengthCm} cm (${(readLengthCm * 10).toFixed(0)} mm)`,
        note:
          rulerOffsetCm === 0 && eyeMode === "straight"
            ? "Đúng quy tắc"
            : "Sai số đặt thước / đặt mắt",
      };
    } else if (activityId === "do-khoi-luong") {
      row = {
        id: Date.now(),
        type: "Khối lượng",
        target: onScale ? massSample.name : "Khay rỗng",
        tool: "Cân điện tử (ĐCNN 0,1 g)",
        result: `${displayedMass} ${massUnit}`,
        note: isTared ? "Đã trừ bì về 0" : "Chưa trừ bì (+15 g)",
      };
    } else if (activityId === "do-thoi-gian") {
      row = {
        id: Date.now(),
        type: "Thời gian",
        target: `Bi lăn dốc ${slopeDeg}°`,
        tool: "Đồng hồ bấm giây (0,01 s)",
        result: `${swElapsed.toFixed(2)} s`,
        note: `Thời gian thực: ${expectedRollTime.toFixed(2)} s`,
      };
    } else {
      row = {
        id: Date.now(),
        type: "Nhiệt độ",
        target: waterSample.name,
        tool:
          thermometerType === "lab"
            ? "Nhiệt kế rượu (-10..110 °C)"
            : "Nhiệt kế y tế (35..42 °C)",
        result:
          measuredTempC === null
            ? "Vỡ bầu (> 42 °C)"
            : `${measuredTempC.toFixed(1)} °C (${(measuredTempC + 273.15).toFixed(1)} K)`,
        note: isMedicalOverheat
          ? "Nguy hiểm: Quá GHĐ!"
          : isMedicalUnderRange
            ? "Ngoài thang đo dưới"
            : touchesBottom
              ? "Chạm đáy cốc (+3 °C)"
              : "Đúng quy tắc",
      };
    }
    setRecords((prev) => [row, ...prev]);
  };

  const camPreset =
    activityId === "do-chieu-dai"
      ? { pos: [0, 2.55, 3.45], target: [0, 0.35, 0] }
      : activityId === "do-khoi-luong"
        ? { pos: [0.35, 1.85, 3.6], target: [0, 0.55, 0] }
        : activityId === "do-thoi-gian"
          ? { pos: [0, 2.1, 4.4], target: [0, 0.85, 0] }
          : { pos: [0.4, 2.0, 3.7], target: [0, 1.15, 0] };

  return (
    <SimulationShell
      title={experiment.title}
      subtitle="Phòng thực hành đo lường 3D: xoay góc nhìn 360° kiểm tra đặt thước, trừ bì cân điện tử, bấm giờ bi lăn và chọn nhiệt kế an toàn."
      badge="KHTN 6 • Phép đo 3D"
      activities={experiment.activities}
      activeActivityId={activityId}
      onActivityChange={setActivityId}
      onRecord={handleRecord}
      onReset={handleReset}
      safetyNote={experiment.safetyNote}
      controls={
        activityId === "do-chieu-dai" ? (
          <>
            <div>
              <label className="block text-xs font-bold text-text-primary">
                Chọn vật cần đo chiều dài
              </label>
              <select
                value={lengthSampleId}
                onChange={(e) => setLengthSampleId(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-border bg-background px-3 py-2 text-xs font-medium text-text-primary outline-none focus:border-primary"
              >
                {LENGTH_SAMPLES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <ParamSlider
              label="Dịch chuyển vạch 0 của thước"
              symbol="Δx"
              value={rulerOffsetCm}
              min={-2}
              max={2}
              step={0.1}
              unit="cm"
              onChange={setRulerOffsetCm}
              hint="Đưa Δx về 0.0 cm để vạch số 0 trùng khít đầu bên trái của vật."
            />

            <div>
              <label className="block text-xs font-bold text-text-primary">
                Hướng đặt mắt đọc kết quả
              </label>
              <div className="mt-1.5 grid grid-cols-1 gap-1.5">
                {EYE_ANGLES.map((e) => (
                  <button
                    key={e.id}
                    type="button"
                    onClick={() => setEyeMode(e.id)}
                    className={`cursor-pointer rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                      eyeMode === e.id
                        ? "border-primary bg-secondary-light text-primary-dark"
                        : "border-border bg-background text-text-secondary hover:border-primary/40"
                    }`}
                  >
                    👁 {e.label}
                  </button>
                ))}
              </div>
            </div>
          </>
        ) : activityId === "do-khoi-luong" ? (
          <>
            <div>
              <label className="block text-xs font-bold text-text-primary">
                Chọn vật mẫu đặt lên cân
              </label>
              <select
                value={massSampleId}
                onChange={(e) => setMassSampleId(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-border bg-background px-3 py-2 text-xs font-medium text-text-primary outline-none focus:border-primary"
              >
                {MASS_SAMPLES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setIsTared((v) => !v)}
                className={`cursor-pointer rounded-xl border px-3 py-2 text-xs font-bold transition-colors ${
                  isTared
                    ? "border-primary bg-primary text-white"
                    : "border-amber-300 bg-amber-50 text-amber-900"
                }`}
              >
                {isTared ? "✓ Đã trừ bì (0.0)" : "Hiệu chỉnh / Trừ bì"}
              </button>

              <button
                type="button"
                onClick={() => setOnScale((v) => !v)}
                className="cursor-pointer rounded-xl border border-border bg-background px-3 py-2 text-xs font-bold text-text-primary hover:border-primary/40"
              >
                {onScale ? "Nhấc vật ra" : "Đặt vật lên cân"}
              </button>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-border bg-background px-3 py-2 text-xs">
              <span className="font-semibold text-text-secondary">
                Đơn vị hiển thị:
              </span>
              <div className="flex gap-1.5">
                {["g", "kg"].map((u) => (
                  <button
                    key={u}
                    type="button"
                    onClick={() => setMassUnit(u)}
                    className={`cursor-pointer rounded-lg px-2.5 py-1 font-mono font-bold ${
                      massUnit === u
                        ? "bg-primary text-white"
                        : "bg-surface text-text-secondary"
                    }`}
                  >
                    {u}
                  </button>
                ))}
              </div>
            </div>
          </>
        ) : activityId === "do-thoi-gian" ? (
          <>
            <ParamSlider
              label="Góc nghiêng máng lăn 3D"
              symbol="α"
              value={slopeDeg}
              min={10}
              max={35}
              step={5}
              unit="°"
              disabled={swRunning}
              onChange={(val) => {
                setSlopeDeg(val);
                setSwElapsed(0);
                setBallFinishedAt(null);
              }}
            />

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  if (!swRunning && swElapsed >= expectedRollTime) {
                    setSwElapsed(0);
                    setBallFinishedAt(null);
                  }
                  setSwRunning((r) => !r);
                }}
                className={`cursor-pointer rounded-xl px-3 py-2.5 text-xs font-bold text-white shadow-xs ${
                  swRunning
                    ? "bg-rose-600 hover:bg-rose-700"
                    : "bg-primary hover:bg-primary-hover"
                }`}
              >
                {swRunning ? "⏹ Dừng bấm giờ" : "▶ Thả bi & Bắt đầu"}
              </button>

              <button
                type="button"
                onClick={() => {
                  setSwRunning(false);
                  setSwElapsed(0);
                  setBallFinishedAt(null);
                }}
                className="cursor-pointer rounded-xl border border-border bg-background px-3 py-2.5 text-xs font-bold text-text-secondary hover:bg-surface"
              >
                Về 00.00 s
              </button>
            </div>
          </>
        ) : (
          <>
            <div>
              <label className="block text-xs font-bold text-text-primary">
                Chọn loại nhiệt kế
              </label>
              <div className="mt-1.5 grid grid-cols-1 gap-1.5">
                <button
                  type="button"
                  onClick={() => setThermometerType("lab")}
                  className={`cursor-pointer rounded-xl border px-3 py-2 text-left text-xs font-semibold ${
                    thermometerType === "lab"
                      ? "border-primary bg-secondary-light text-primary-dark"
                      : "border-border bg-background text-text-secondary"
                  }`}
                >
                  🌡 Nhiệt kế rượu PTN (-10 °C → 110 °C, ĐCNN 1 °C)
                </button>
                <button
                  type="button"
                  onClick={() => setThermometerType("medical")}
                  className={`cursor-pointer rounded-xl border px-3 py-2 text-left text-xs font-semibold ${
                    thermometerType === "medical"
                      ? "border-amber-400 bg-amber-50 text-amber-900"
                      : "border-border bg-background text-text-secondary"
                  }`}
                >
                  🩺 Nhiệt kế y tế (35 °C → 42 °C, ĐCNN 0,1 °C)
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-text-primary">
                Chọn cốc nước cần đo
              </label>
              <select
                value={waterId}
                onChange={(e) => setWaterId(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-border bg-background px-3 py-2 text-xs font-medium text-text-primary outline-none focus:border-primary"
              >
                {WATER_SAMPLES.map((w) => (
                  <option key={w.id} value={w.id}>
                    {w.name}
                  </option>
                ))}
              </select>
            </div>

            <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-border bg-background px-3 py-2 text-xs font-medium text-text-secondary">
              <input
                type="checkbox"
                checked={touchesBottom}
                onChange={(e) => setTouchesBottom(e.target.checked)}
                className="accent-primary"
              />
              Để bầu nhiệt kế chạm sát đáy cốc (thao tác sai)
            </label>
          </>
        )
      }
      metrics={
        activityId === "do-chieu-dai" ? (
          <MetricGrid columns={3}>
            <MetricCard
              label="GHĐ / ĐCNN của thước"
              value="20 cm / 1 mm"
              tone="sky"
            />
            <MetricCard
              label="Giá trị mắt đọc được"
              symbol="l"
              value={readLengthCm.toFixed(1)}
              unit="cm"
              subtext={`= ${(readLengthCm * 10).toFixed(0)} mm = ${(readLengthCm / 100).toFixed(3)} m`}
              tone={
                rulerOffsetCm === 0 && eyeMode === "straight"
                  ? "primary"
                  : "orange"
              }
            />
            <MetricCard
              label="Đánh giá thao tác"
              value={
                rulerOffsetCm === 0 && eyeMode === "straight"
                  ? "Chuẩn xác"
                  : "Có sai số"
              }
              subtext={
                rulerOffsetCm !== 0
                  ? "Chưa đặt đầu vật trùng vạch 0"
                  : eyeMode !== "straight"
                    ? "Mắt chưa nhìn vuông góc"
                    : "Đặt thước & mắt đúng quy tắc"
              }
              tone={
                rulerOffsetCm === 0 && eyeMode === "straight"
                  ? "primary"
                  : "rose"
              }
            />
          </MetricGrid>
        ) : activityId === "do-khoi-luong" ? (
          <MetricGrid columns={3}>
            <MetricCard
              label="GHĐ / ĐCNN của cân"
              value="500 g / 0,1 g"
              tone="sky"
            />
            <MetricCard
              label="Số chỉ trên màn hình cân"
              symbol="m"
              value={displayedMass}
              unit={massUnit}
              tone={isTared ? "primary" : "orange"}
            />
            <MetricCard
              label="Trạng thái hiệu chỉnh"
              value={isTared ? "Đã trừ bì (0,0 g)" : "Lệch +15,0 g bì"}
              subtext="Luôn chỉnh cân về 0 trước khi đo"
              tone={isTared ? "primary" : "rose"}
            />
          </MetricGrid>
        ) : activityId === "do-thoi-gian" ? (
          <MetricGrid columns={3}>
            <MetricCard
              label="Số chỉ đồng hồ bấm giây"
              symbol="t"
              value={swElapsed.toFixed(2)}
              unit="s"
              tone="primary"
            />
            <MetricCard
              label="Thời gian bi chạm đích"
              symbol="t_thực"
              value={ballFinishedAt !== null ? ballFinishedAt.toFixed(2) : "—"}
              unit={ballFinishedAt !== null ? "s" : ""}
              tone="sky"
            />
            <MetricCard
              label="Độ lệch thao tác bấm"
              symbol="Δt"
              value={
                !swRunning && ballFinishedAt !== null
                  ? Math.abs(swElapsed - ballFinishedAt).toFixed(2)
                  : "—"
              }
              unit={!swRunning && ballFinishedAt !== null ? "s" : ""}
              tone="orange"
            />
          </MetricGrid>
        ) : (
          <MetricGrid columns={3}>
            <MetricCard
              label="Nhiệt độ đo được"
              symbol="t"
              value={
                measuredTempC === null ? "Vỡ bầu" : measuredTempC.toFixed(1)
              }
              unit={measuredTempC === null ? "" : "°C"}
              subtext={
                measuredTempC !== null
                  ? `= ${(measuredTempC + 273.15).toFixed(1)} K (SI)`
                  : "Vượt quá GHĐ 42 °C"
              }
              tone={isMedicalOverheat ? "rose" : "primary"}
            />
            <MetricCard
              label="Loại nhiệt kế đang dùng"
              value={thermometerType === "lab" ? "PTN (-10..110 °C)" : "Y tế (35..42 °C)"}
              tone="sky"
            />
            <MetricCard
              label="Nhận xét thao tác"
              value={
                isMedicalOverheat
                  ? "Nguy hiểm!"
                  : isMedicalUnderRange
                    ? "Dưới GHĐ 35 °C"
                    : touchesBottom
                      ? "Chạm đáy (+3 °C)"
                      : "Đúng kỹ thuật"
              }
              tone={
                isMedicalOverheat || isMedicalUnderRange || touchesBottom
                  ? "rose"
                  : "primary"
              }
            />
          </MetricGrid>
        )
      }
      bottomPanel={
        <MeasurementTable
          columns={[
            { key: "type", label: "Phép đo" },
            { key: "target", label: "Đối tượng" },
            { key: "tool", label: "Dụng cụ" },
            { key: "result", label: "Kết quả", align: "right" },
            { key: "note", label: "Đánh giá" },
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
        {activityId === "do-nhiet-do" && isMedicalOverheat && (
          <SafetyBanner
            variant="danger"
            title="Cảnh báo nguy hiểm: Vỡ bầu nhiệt kế y tế!"
            message="Nhiệt kế y tế chỉ có giới hạn đo 35 °C – 42 °C để đo thân nhiệt. Nhúng vào nước nóng 76 °C làm chất lỏng giãn nở quá mức gây vỡ bầu thủy tinh. Hãy chuyển sang nhiệt kế rượu phòng thí nghiệm."
          />
        )}

        <ThreeStage
          sceneKey={activityId}
          height={335}
          cameraPosition={camPreset.pos}
          cameraTarget={camPreset.target}
          onSetup={setupThreeScene}
        />
      </div>
    </SimulationShell>
  );
}
