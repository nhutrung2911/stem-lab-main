"use client";

import { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import { ThreeStage, disposeObject3D } from "@/components/simulations/common";
import { createKit } from "./threeHelpers";

/**
 * Lớp nối giữa bài mô phỏng Lớp 7 và ThreeStage (PBR RoomEnvironment) dùng chung của nhóm.
 * - build(THREE, kit) dựng mô hình; dựng lại khi hàm thay đổi (bọc useCallback).
 * - update(root, frame) chỉ di chuyển vật khi hoạt hình.
 * - view: { target, direction, size: [rộng, cao] } hoặc { auto: true, direction }.
 * - drag: { name, onDrag(point) } kéo vật có tên trên mặt phẳng z = 0.
 */
export default function Scene3D({
  build,
  update,
  frame,
  view,
  drag,
  label,
  height = 350,
}) {
  const snapshot = { build, update, frame, view, drag };
  const latest = useRef(snapshot);
  const wrapperRef = useRef(null);
  const engineRef = useRef(null);

  useLayoutEffect(() => {
    latest.current = snapshot;
  });

  const setup = useCallback(({ THREE, scene, rootScene, camera, controls }) => {
    rootScene.fog = null; // mô hình đặt xa camera không bị mờ
    engineRef.current = { THREE, scene, camera, controls };
    const kit = createKit(THREE);
    let root = null;
    let built, moved, updater, fitted, aspect;

    const fit = (current) => {
      if (!current || !root) return;
      const half = Math.tan((camera.fov * Math.PI) / 360);
      let target, direction, far;
      if (current.auto) {
        const sphere = new THREE.Box3()
          .setFromObject(root)
          .getBoundingSphere(new THREE.Sphere());
        target = sphere.center;
        direction = fitted
          ? camera.position.clone().sub(controls.target)
          : new THREE.Vector3(...current.direction);
        far =
          sphere.radius /
          Math.sin(Math.atan(half)) /
          Math.min(1, camera.aspect);
      } else {
        target = new THREE.Vector3(...current.target);
        direction = new THREE.Vector3(...current.direction);
        far = Math.max(
          current.size[1] / 2 / half,
          current.size[0] / 2 / half / camera.aspect
        );
      }
      controls.target.copy(target);
      camera.position
        .copy(target)
        .addScaledVector(direction.normalize(), far);
    };

    return {
      update() {
        const now = latest.current;
        if (!now?.build) return;
        let rebuilt = false;
        if (now.build !== built) {
          built = now.build;
          if (root) {
            scene.remove(root);
            disposeObject3D(root);
          }
          root = built(THREE, kit);
          scene.add(root);
          rebuilt = true;
        }
        if (
          now.update &&
          (rebuilt || now.frame !== moved || now.update !== updater)
        ) {
          moved = now.frame;
          updater = now.update;
          updater(root, moved);
        }
        if (
          now.view &&
          (now.view !== fitted ||
            camera.aspect !== aspect ||
            (now.view.auto && rebuilt))
        ) {
          fit(now.view);
          fitted = now.view;
          aspect = camera.aspect;
        }
      },
    };
  }, []);

  useEffect(() => {
    const element = wrapperRef.current;
    if (!element) return undefined;
    let dragging = false;

    const ray = (event) => {
      const { THREE, camera } = engineRef.current;
      const box = event.target.getBoundingClientRect();
      const raycaster = new THREE.Raycaster();
      raycaster.setFromCamera(
        new THREE.Vector2(
          ((event.clientX - box.left) / box.width) * 2 - 1,
          -((event.clientY - box.top) / box.height) * 2 + 1
        ),
        camera
      );
      return raycaster.ray;
    };
    const down = (event) => {
      const config = latest.current.drag;
      if (!config || !engineRef.current || event.target.tagName !== "CANVAS") {
        return;
      }
      const { scene } = engineRef.current;
      const hit = ray(event);
      const name = [config.name].flat().find((n) => {
        const object = scene.getObjectByName(n);
        return object && hit.distanceToPoint(object.position) <= 0.6;
      });
      if (!name) return;
      dragging = name;
      engineRef.current.controls.enabled = false;
      event.target.setPointerCapture(event.pointerId);
    };
    const move = (event) => {
      if (!dragging || !engineRef.current) return;
      const { THREE } = engineRef.current;
      const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
      const point = ray(event).intersectPlane(plane, new THREE.Vector3());
      if (point) latest.current.drag?.onDrag(point, dragging);
    };
    const up = () => {
      if (!dragging) return;
      dragging = false;
      if (engineRef.current) {
        engineRef.current.controls.enabled = true;
      }
    };

    // Bắt ở pha capture để chạy trước OrbitControls
    element.addEventListener("pointerdown", down, true);
    element.addEventListener("pointermove", move);
    element.addEventListener("pointerup", up);
    element.addEventListener("pointercancel", up);
    return () => {
      element.removeEventListener("pointerdown", down, true);
      element.removeEventListener("pointermove", move);
      element.removeEventListener("pointerup", up);
      element.removeEventListener("pointercancel", up);
    };
  }, []);

  return (
    <div ref={wrapperRef} role="img" aria-label={label} className="touch-none">
      <ThreeStage
        height={height}
        showFloor={false}
        maxDistance={60}
        onSetup={setup}
      />
    </div>
  );
}
