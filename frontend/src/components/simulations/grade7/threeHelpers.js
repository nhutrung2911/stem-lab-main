import {
  createBeakerScaleTexture,
  createLabelSprite,
} from "@/components/simulations/common";

/**
 * Bộ dựng hình 3D chuẩn PBR phòng thí nghiệm dùng chung cho Lớp 7.
 * Tương thích hoàn toàn với RoomEnvironment trong ThreeStage.
 */
export function createKit(THREE) {
  const vec = (p) => new THREE.Vector3(...p);

  const material = (color, opacity = 1) => {
    if (opacity < 1) {
      return new THREE.MeshPhysicalMaterial({
        color,
        transparent: true,
        opacity,
        roughness: 0.08,
        metalness: 0.04,
        clearcoat: 0.9,
        clearcoatRoughness: 0.08,
        side: THREE.DoubleSide,
      });
    }
    return new THREE.MeshStandardMaterial({
      color,
      roughness: 0.36,
      metalness: 0.16,
      side: THREE.DoubleSide,
    });
  };

  const mesh = (geometry, color, position = [0, 0, 0], opacity = 1) => {
    const m = new THREE.Mesh(geometry, material(color, opacity));
    m.position.set(...position);
    if (opacity >= 0.85) {
      m.castShadow = true;
      m.receiveShadow = true;
    }
    return m;
  };

  const glass = (
    geometry,
    color = "#e0f2fe",
    position = [0, 0, 0],
    opacity = 0.32
  ) => {
    const m = new THREE.Mesh(
      geometry,
      new THREE.MeshPhysicalMaterial({
        color,
        transparent: true,
        opacity,
        roughness: 0.04,
        metalness: 0.03,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    m.position.set(...position);
    return m;
  };

  const metal = (
    geometry,
    color = "#cbd5e1",
    position = [0, 0, 0],
    roughness = 0.2
  ) => {
    const m = new THREE.Mesh(
      geometry,
      new THREE.MeshStandardMaterial({
        color,
        metalness: 0.88,
        roughness,
        side: THREE.DoubleSide,
      })
    );
    m.position.set(...position);
    m.castShadow = true;
    m.receiveShadow = true;
    return m;
  };

  const wood = (geometry, color = "#b45309", position = [0, 0, 0]) => {
    const m = new THREE.Mesh(
      geometry,
      new THREE.MeshStandardMaterial({
        color,
        roughness: 0.68,
        metalness: 0.04,
      })
    );
    m.position.set(...position);
    m.castShadow = true;
    m.receiveShadow = true;
    return m;
  };

  // Mặt bàn thí nghiệm chuẩn lab đặt dưới thiết bị (tránh cảm giác lơ lửng)
  const labTable = (
    width = 12,
    depth = 5.5,
    y = 0,
    color = "#e2e8f0",
    edgeColor = "#94a3b8"
  ) => {
    const g = new THREE.Group();
    const top = new THREE.Mesh(
      new THREE.BoxGeometry(width, 0.22, depth),
      new THREE.MeshStandardMaterial({
        color,
        roughness: 0.55,
        metalness: 0.06,
      })
    );
    top.position.set(0, y - 0.11, 0);
    top.receiveShadow = true;
    g.add(top);

    const trim = new THREE.Mesh(
      new THREE.BoxGeometry(width + 0.08, 0.08, depth + 0.08),
      new THREE.MeshStandardMaterial({
        color: edgeColor,
        roughness: 0.4,
        metalness: 0.3,
      })
    );
    trim.position.set(0, y - 0.22, 0);
    g.add(trim);
    return g;
  };

  // Cốc thủy tinh phòng thí nghiệm (LatheGeometry có vành rót + vạch chia mL + mực chất lỏng)
  const beaker = ({
    radius = 1.15,
    height = 2.4,
    liquidRatio = 0.68,
    liquidColor = "#7dd3fc",
    liquidOpacity = 0.48,
    position = [0, 0, 0],
    withScale = true,
  } = {}) => {
    const g = new THREE.Group();
    g.position.set(...position);

    const pts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(radius * 0.94, 0.0),
      new THREE.Vector2(radius * 0.96, 0.06),
      new THREE.Vector2(radius, height - 0.06),
      new THREE.Vector2(radius * 1.07, height),
    ];
    g.add(glass(new THREE.LatheGeometry(pts, 44), "#f0f9ff", [0, 0, 0], 0.3));

    const rim = glass(
      new THREE.TorusGeometry(radius * 1.04, 0.025, 10, 44),
      "#e0f2fe",
      [0, height, 0],
      0.72
    );
    rim.rotation.x = Math.PI / 2;
    g.add(rim);

    if (withScale) {
      const scaleMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(
          radius * 1.01,
          radius * 0.98,
          height * 0.72,
          40,
          1,
          true
        ),
        new THREE.MeshBasicMaterial({
          map: createBeakerScaleTexture(THREE),
          transparent: true,
          opacity: 0.78,
          depthWrite: false,
          side: THREE.DoubleSide,
        })
      );
      scaleMesh.position.y = height * 0.48;
      g.add(scaleMesh);
    }

    if (liquidRatio > 0) {
      const lh = Math.max(0.08, height * liquidRatio);
      const liq = new THREE.Mesh(
        new THREE.CylinderGeometry(
          radius * 0.94,
          radius * 0.92,
          lh,
          36
        ),
        new THREE.MeshPhysicalMaterial({
          color: liquidColor,
          transparent: true,
          opacity: liquidOpacity,
          roughness: 0.08,
          clearcoat: 0.9,
        })
      );
      liq.position.y = lh / 2 + 0.05;
      g.add(liq);
    }

    return g;
  };

  // Bình tam giác Erlenmeyer thủy tinh borosilicate (LatheGeometry)
  const flask = ({
    radius = 1.25,
    height = 2.6,
    liquidRatio = 0.4,
    liquidColor = "#7dd3fc",
    liquidOpacity = 0.45,
    position = [0, 0, 0],
  } = {}) => {
    const g = new THREE.Group();
    g.position.set(...position);

    const neckR = radius * 0.34;
    const pts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(radius * 0.92, 0.0),
      new THREE.Vector2(radius, height * 0.14),
      new THREE.Vector2(neckR, height * 0.72),
      new THREE.Vector2(neckR, height * 0.96),
      new THREE.Vector2(neckR * 1.18, height),
    ];
    g.add(glass(new THREE.LatheGeometry(pts, 44), "#f0f9ff", [0, 0, 0], 0.32));

    if (liquidRatio > 0) {
      const lh = height * Math.min(0.65, liquidRatio);
      const topR = radius - (radius - neckR) * (lh / (height * 0.72));
      const liq = new THREE.Mesh(
        new THREE.CylinderGeometry(topR * 0.94, radius * 0.92, lh, 36),
        new THREE.MeshPhysicalMaterial({
          color: liquidColor,
          transparent: true,
          opacity: liquidOpacity,
          roughness: 0.1,
          clearcoat: 0.85,
        })
      );
      liq.position.y = lh / 2 + 0.04;
      g.add(liq);
    }

    return g;
  };

  // Ngọn lửa 3 lớp kèm nguồn sáng PointLight thực tế
  const flame = (position = [0, 0, 0], scale = 1, withLight = true) => {
    const g = new THREE.Group();
    g.position.set(...position);
    g.scale.setScalar(scale);

    const outer = new THREE.Mesh(
      new THREE.ConeGeometry(0.18, 0.62, 18),
      new THREE.MeshBasicMaterial({
        color: "#f97316",
        transparent: true,
        opacity: 0.84,
      })
    );
    outer.position.y = 0.31;
    g.add(outer);

    const mid = new THREE.Mesh(
      new THREE.ConeGeometry(0.1, 0.38, 16),
      new THREE.MeshBasicMaterial({
        color: "#fef08a",
        transparent: true,
        opacity: 0.95,
      })
    );
    mid.position.y = 0.2;
    g.add(mid);

    const core = new THREE.Mesh(
      new THREE.SphereGeometry(0.065, 14, 12),
      new THREE.MeshBasicMaterial({
        color: "#38bdf8",
        transparent: true,
        opacity: 0.88,
      })
    );
    core.position.y = 0.065;
    g.add(core);

    if (withLight) {
      const light = new THREE.PointLight("#fb923c", 2.2, 6.5, 1.6);
      light.position.y = 0.35;
      g.add(light);
    }
    return g;
  };

  // Nhiệt kế thủy tinh phòng thí nghiệm có bầu đỏ + tấm chia vạch trắng + cột rượu
  const thermometer = ({
    bottomY = 0.8,
    topY = 4.6,
    ratio = 0.5,
    x = 0,
    z = 0,
  } = {}) => {
    const g = new THREE.Group();
    const len = topY - bottomY;
    const midY = (bottomY + topY) / 2;

    g.add(
      glass(new THREE.CylinderGeometry(0.13, 0.13, len, 20), "#f8fafc", [x, midY, z], 0.45)
    );
    // Tấm nền chia vạch trắng bên trong ống
    const back = mesh(
      new THREE.BoxGeometry(0.14, len * 0.84, 0.025),
      "#f8fafc",
      [x, midY + 0.1, z - 0.05]
    );
    g.add(back);
    // Bầu nhiệt kế đỏ
    g.add(
      mesh(new THREE.SphereGeometry(0.19, 18, 16), "#dc2626", [x, bottomY, z])
    );
    // Cột chất lỏng dâng theo tỉ lệ ratio (0..1)
    const colH = Math.max(0.15, (len * 0.78) * Math.max(0, Math.min(1, ratio)));
    g.add(
      new THREE.Mesh(
        new THREE.CylinderGeometry(0.048, 0.048, colH, 12),
        new THREE.MeshBasicMaterial({ color: "#dc2626" })
      ).translateX(x).translateY(bottomY + 0.12 + colH / 2).translateZ(z + 0.02)
    );
    return g;
  };

  // Đoạn thẳng có bề dày (ống trụ PBR) nối hai điểm
  const rod = (from, to, color, radius = 0.04, opacity = 1) => {
    const direction = vec(to).sub(vec(from));
    const len = direction.length();
    if (len < 1e-5) {
      return new THREE.Group();
    }
    const m = mesh(
      new THREE.CylinderGeometry(radius, radius, len, 12),
      color,
      [0, 0, 0],
      opacity
    );
    m.position.copy(vec(from).addScaledVector(direction, 0.5));
    m.quaternion.setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      direction.normalize()
    );
    return m;
  };

  const dashed = (from, to, color) => {
    const line = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([vec(from), vec(to)]),
      new THREE.LineDashedMaterial({ color, dashSize: 0.2, gapSize: 0.14 })
    );
    line.computeLineDistances();
    return line;
  };

  const arrow = (from, to, color) => {
    const direction = vec(to).sub(vec(from));
    const m = mesh(new THREE.ConeGeometry(0.14, 0.38, 16), color);
    m.position.copy(vec(from).addScaledVector(direction, 0.5));
    m.quaternion.setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      direction.normalize()
    );
    return m;
  };

  const label = (
    text,
    position,
    color = "rgba(15, 23, 42, 0.9)",
    size = 0.55
  ) => {
    const sprite = createLabelSprite(text, { bg: color, scale: size * 1.4 });
    sprite.position.set(...position);
    return sprite;
  };

  return {
    mesh,
    glass,
    metal,
    wood,
    labTable,
    beaker,
    flask,
    flame,
    thermometer,
    rod,
    dashed,
    arrow,
    label,
  };
}
