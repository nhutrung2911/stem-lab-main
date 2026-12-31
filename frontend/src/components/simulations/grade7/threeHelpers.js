import { createLabelSprite } from "@/components/simulations/common";

/** Các khối dựng hình 3D chuẩn PBR (tương thích RoomEnvironment) dùng chung cho Lớp 7. */
export function createKit(THREE) {
  const vec = (p) => new THREE.Vector3(...p);

  const material = (color, opacity = 1) => {
    if (opacity < 1) {
      return new THREE.MeshPhysicalMaterial({
        color,
        transparent: true,
        opacity,
        roughness: 0.1,
        metalness: 0.04,
        clearcoat: 0.85,
        clearcoatRoughness: 0.1,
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

  // Mũi tên chỉ chiều truyền sáng / vector đặt giữa đoạn thẳng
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

  const label = (text, position, color = "rgba(15, 23, 42, 0.9)", size = 0.55) => {
    const sprite = createLabelSprite(text, { bg: color, scale: size * 1.4 });
    sprite.position.set(...position);
    return sprite;
  };

  return { mesh, rod, dashed, arrow, label };
}
