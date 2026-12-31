"use client";

import { useCallback, useMemo, useState } from "react";
import {
  MeasurementTable,
  MetricCard,
  MetricGrid,
  ParamSlider,
  SafetyBanner,
  SimulationShell,
} from "@/components/simulations/common";
import Scene3D from "./Scene3D";

const SHAPES = [
  {
    id: "hop",
    title: "Hình hộp chữ nhật",
    description: "6 mặt đều là hình chữ nhật, 8 đỉnh, 12 cạnh.",
    params: { a: "Chiều dài", b: "Chiều rộng", h: "Chiều cao" },
  },
  {
    id: "lap-phuong",
    title: "Hình lập phương",
    description: "6 mặt là các hình vuông bằng nhau, 8 đỉnh, 12 cạnh.",
    params: { a: "Độ dài cạnh" },
  },
  {
    id: "tam-giac",
    title: "Lăng trụ đứng tam giác",
    description: "2 đáy tam giác, 3 mặt bên chữ nhật, 6 đỉnh, 9 cạnh.",
    params: {
      a: "Cạnh đáy a",
      b: "Cạnh đáy b",
      c: "Cạnh đáy c",
      h: "Chiều cao",
    },
  },
  {
    id: "tu-giac",
    title: "Lăng trụ đứng tứ giác",
    description: "Đáy là hình thang cân, 4 mặt bên chữ nhật, 8 đỉnh, 12 cạnh.",
    params: {
      a: "Đáy lớn",
      b: "Đáy nhỏ",
      c: "Cạnh bên đáy",
      h: "Chiều cao",
    },
  },
];

const DEFAULTS = {
  hop: { a: 6, b: 4, h: 3 },
  "lap-phuong": { a: 4 },
  "tam-giac": { a: 5, b: 4, c: 3, h: 6 },
  "tu-giac": { a: 6, b: 3, c: 3, h: 5 },
};

function basePolygon(shape, { a, b, c }) {
  if (shape === "hop") {
    return [
      [0, 0],
      [a, 0],
      [a, b],
      [0, b],
    ];
  }
  if (shape === "lap-phuong") {
    return [
      [0, 0],
      [a, 0],
      [a, a],
      [0, a],
    ];
  }
  if (shape === "tam-giac") {
    if (a + b <= c || a + c <= b || b + c <= a) return null;
    const x = (a * a + c * c - b * b) / (2 * a);
    return [
      [0, 0],
      [a, 0],
      [x, Math.sqrt(c * c - x * x)],
    ];
  }
  const d = (a - b) / 2;
  if (c <= Math.abs(d)) return null;
  const k = Math.sqrt(c * c - d * d);
  return [
    [0, 0],
    [a, 0],
    [a - d, k],
    [d, k],
  ];
}

function measure(points, h) {
  let perimeter = 0;
  let twice = 0;
  points.forEach(([x, z], i) => {
    const [x2, z2] = points[(i + 1) % points.length];
    perimeter += Math.hypot(x2 - x, z2 - z);
    twice += x * z2 - x2 * z;
  });
  const base = Math.abs(twice) / 2;
  const side = perimeter * h;
  return { perimeter, base, side, total: side + 2 * base, volume: base * h };
}

function buildPrism(THREE, points, h) {
  const root = new THREE.Group();
  const hinges = [];
  const n = points.length;
  const cx = points.reduce((s, p) => s + p[0], 0) / n;
  const cz = points.reduce((s, p) => s + p[1], 0) / n;
  const pts = points.map(([x, z]) => [x - cx, z - cz]);

  const face = (vertices, color) => {
    const geometry = new THREE.BufferGeometry().setFromPoints(
      vertices.map((v) => new THREE.Vector3(...v))
    );
    geometry.setIndex(vertices.slice(2).flatMap((_, i) => [0, i + 1, i + 2]));
    geometry.computeVertexNormals();
    const mesh = new THREE.Mesh(
      geometry,
      new THREE.MeshPhysicalMaterial({
        color,
        roughness: 0.2,
        metalness: 0.06,
        clearcoat: 0.72,
        clearcoatRoughness: 0.14,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.88,
      })
    );
    mesh.add(
      new THREE.LineLoop(
        new THREE.BufferGeometry().setFromPoints(
          vertices.map((v) => new THREE.Vector3(...v))
        ),
        new THREE.LineBasicMaterial({ color: 0x1e293b })
      )
    );
    return mesh;
  };

  root.add(face(pts.map(([x, z]) => [x, 0, z]), 0xfb923c));

  pts.forEach(([x1, z1], i) => {
    const [x2, z2] = pts[(i + 1) % n];
    const mx = (x1 + x2) / 2;
    const mz = (z1 + z2) / 2;
    const len = Math.hypot(x2 - x1, z2 - z1);
    let nx = (z2 - z1) / len;
    let nz = -(x2 - x1) / len;
    if (nx * mx + nz * mz < 0) [nx, nz] = [-nx, -nz];

    const turn = new THREE.Group();
    turn.position.set(mx, 0, mz);
    turn.rotation.y = Math.atan2(nx, nz);
    const hinge = new THREE.Group();
    hinge.add(
      face(
        [
          [-len / 2, 0, 0],
          [len / 2, 0, 0],
          [len / 2, h, 0],
          [-len / 2, h, 0],
        ],
        0x34d399
      )
    );
    turn.add(hinge);
    root.add(turn);
    hinges.push(hinge);

    if (i === 0) {
      const lid = new THREE.Group();
      lid.position.y = h;
      lid.add(
        face(
          pts.map(([x, z]) => [
            (x - mx) * nz - (z - mz) * nx,
            0,
            (x - mx) * nx + (z - mz) * nz,
          ]),
          0xfb923c
        )
      );
      hinge.add(lid);
      hinges.push(lid);
    }
  });

  const unfold = (t) =>
    hinges.forEach((g) => {
      g.rotation.x = (t * Math.PI) / 2;
    });
  return { root, unfold };
}

const VIEW = { auto: true, direction: [0.8, 1.3, 1.2] };

function Stage({ points, h, t, label }) {
  const build = useCallback(
    (THREE) => {
      if (!points) return new THREE.Group();
      const { root, unfold } = buildPrism(THREE, points, h);
      unfold(t);
      return root;
    },
    [points, h, t]
  );
  return <Scene3D build={build} view={VIEW} label={label} />;
}

const fmt = (v) => v.toLocaleString("vi-VN", { maximumFractionDigits: 2 });

export default function Toan7HinhKhoiSim({ experiment, backHref }) {
  const [shape, setShape] = useState("hop");
  const [sizes, setSizes] = useState(DEFAULTS);
  const [open, setOpen] = useState(0);
  const [rows, setRows] = useState([]);

  const config = SHAPES.find((s) => s.id === shape);
  const size = sizes[shape];
  const h = shape === "lap-phuong" ? size.a : size.h;
  const points = useMemo(() => basePolygon(shape, size), [shape, size]);
  const result = points ? measure(points, h) : null;

  const handleRecord = () => {
    if (!result) return;
    setRows((prev) => [
      {
        id: Date.now(),
        shape: config.title,
        sxq: `${fmt(result.side)} cm²`,
        stp: `${fmt(result.total)} cm²`,
        vol: `${fmt(result.volume)} cm³`,
      },
      ...prev,
    ]);
  };

  const card = (label, symbol, value, unit, subtext, tone) => (
    <MetricCard
      label={label}
      symbol={symbol}
      value={result ? fmt(value) : "—"}
      unit={unit}
      subtext={subtext}
      tone={tone}
    />
  );

  return (
    <SimulationShell
      title={experiment.title}
      subtitle="Phòng thí nghiệm Hình khối 3D: xoay 360° và kéo thanh mở phẳng hình khai triển 2D để kiểm chứng diện tích xung quanh S_xq, diện tích toàn phần S_tp và thể tích V."
      badge="Toán 7 • Hình khối 3D"
      backHref={backHref}
      activities={SHAPES}
      activeActivityId={shape}
      onActivityChange={(id) => {
        setShape(id);
        setOpen(0);
      }}
      onRecord={handleRecord}
      onReset={() => {
        setSizes(DEFAULTS);
        setOpen(0);
      }}
      metrics={
        <MetricGrid columns={3}>
          {card(
            "Diện tích xung quanh",
            "S_xq",
            result?.side,
            "cm²",
            result && `C_đáy × h = ${fmt(result.perimeter)} × ${fmt(h)}`,
            "primary"
          )}
          {card(
            "Diện tích toàn phần",
            "S_tp",
            result?.total,
            "cm²",
            result && `S_xq + 2 × ${fmt(result.base)}`,
            "orange"
          )}
          {card(
            "Thể tích",
            "V",
            result?.volume,
            "cm³",
            result && `S_đáy × h = ${fmt(result.base)} × ${fmt(h)}`,
            "sky"
          )}
        </MetricGrid>
      }
      controls={
        <>
          <ParamSlider
            label="Mở phẳng hình khai triển 2D"
            value={open}
            min={0}
            max={100}
            step={5}
            unit="%"
            onChange={setOpen}
          />
          {Object.entries(config.params).map(([key, label]) => (
            <ParamSlider
              key={`${shape}-${key}`}
              label={label}
              symbol={key}
              value={size[key]}
              min={1}
              max={8}
              step={0.5}
              unit="cm"
              onChange={(v) =>
                setSizes((all) => ({
                  ...all,
                  [shape]: { ...all[shape], [key]: v },
                }))
              }
            />
          ))}
        </>
      }
      bottomPanel={
        <div className="space-y-4">
          {points ? (
            <SafetyBanner variant="info" title="Phân biệt mặt bên và mặt đáy">
              Các mặt bên tô màu xanh lá, hai mặt đáy tô màu cam. Diện tích xung
              quanh S_xq chỉ cộng diện tích các mặt bên màu xanh (không gồm hai
              mặt đáy).
            </SafetyBanner>
          ) : (
            <SafetyBanner variant="warning" title="Không dựng được đa giác đáy">
              {shape === "tam-giac"
                ? "Mỗi cạnh của tam giác phải nhỏ hơn tổng hai cạnh còn lại."
                : "Cạnh bên hình thang cân phải lớn hơn một nửa hiệu hai đáy."}
            </SafetyBanner>
          )}
          <MeasurementTable
            columns={[
              { key: "shape", label: "Hình khối" },
              { key: "sxq", label: "S_xq", align: "right" },
              { key: "stp", label: "S_tp", align: "right" },
              { key: "vol", label: "Thể tích V", align: "right" },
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
      <Stage
        points={points}
        h={h}
        t={open / 100}
        label={`Mô hình 3D: ${config.title}`}
      />
    </SimulationShell>
  );
}
